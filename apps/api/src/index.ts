// apps/api/src/index.ts
import express from 'express';
import { execSP, sql } from './db';
import { verifyToken } from './auth';
import dotenv from 'dotenv';
import cors from "cors";
import jwt from "jsonwebtoken";
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({
  origin: function (origin: any, callback: any) {
    const allowedOrigins = [
      "http://localhost:5173",   // desarrollo
      "http://localhost",        // docker (nginx default)
      "http://localhost:80",     // docker (puerto expuesto)
      "http://frontend",         // dentro de docker
      "http://frontend:80",
      "http://frontend:5173",
      "http://host.docker.internal",
      "http://host.docker.internal:5173"
    ];

    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.log("CORS bloqueado:", origin);
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));

const PORT = process.env.PORT || 3000;

// Crear expediente
app.post('/api/expedientes',verifyToken, async (req, res) => {
  try {
    const {
      numeroExpediente,
      tecnicoId,
      estadoId,
      coordinadorActualId
    } = req.body;

    const result = await execSP('sp_Expediente_Insert', {
      NumeroExpediente: { type: sql.NVarChar(30), value: numeroExpediente },
      TecnicoId: { type: sql.Int, value: tecnicoId },
      EstadoId: { type: sql.TinyInt, value: estadoId },
      CoordinadorId: {
        type: sql.Int,
        value: coordinadorActualId ?? null
      },
      NuevoExpedienteId: {
        type: sql.BigInt,
        value: null,
        output: true
      }
    });

    const nuevoId = result.output.NuevoExpedienteId;
    res.status(201).json({ expedienteId: nuevoId });
  } catch (err: any) {
    console.error('Error creando expediente', err);
    res.status(500).json({ error: err.message });
  }
});

// Obtener expediente por ID
app.get('/api/expedientes/:id',verifyToken, async (req, res) => {
  try {
    const expedienteId = parseInt(req.params.id, 10);
    const result = await execSP('sp_Expediente_GetById', {
      ExpedienteId: { type: sql.BigInt, value: expedienteId }
    });

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'No encontrado' });
    }

    res.json(result.recordset[0]);
  } catch (err: any) {
    console.error('Error obteniendo expediente', err);
    res.status(500).json({ error: err.message });
  }
});

// agragar despues de la ruta el verifyToken que es el handler
app.get('/api/get/rol', async (req, res) => {
  try {
    const result = await execSP('sp_get_allRol', {});

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'No encontrado' });
    }

    res.json(result);
  } catch (err: any) {
    console.error('Error obteniendo roles', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { username, password, rol } = req.body;
    console.log(req.body)
    const result = await execSP('loginWebPage', {
      Email: {type: sql.NVarChar(100), value:username},
      RolId: {type: sql.Int, value:rol},
      PasswordHash: {type: sql.NVarChar(100), value:password}
    });
    
    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'No encontrado' });
    }

    if (result.recordset.length === 0) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    const user = result.recordset[0];

    const token = jwt.sign(
      {
        userId: user.UsuarioId,
        username: user.Username,
        rol: user.Rol
      },
      process.env.JWT_SECRET ?? '',
      { expiresIn: "8h" }
    );

    res.json({
      success: true,
      token,
      user: {
        usuarioId: user.UsuarioId,
        nombre: user.Username,
        rol: user.Nombre
      }
    });
  } catch (err:any) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/indicios/:indicioId', verifyToken, async (req, res) => {
  try {
    const { indicioId } = req.params;

    const result = await execSP('sp_indicio_delete', {
      IndicioId: { type: sql.BigInt, value: Number(indicioId) }
    });

    res.json({
      message: 'Indicio eliminado correctamente',
      indicioId: Number(indicioId)
    });

  } catch (err:any) {
    console.error('Error eliminando indicio', err);
    res.status(500).json({ error: err.message });
  }
});

// Crear o actualizar múltiples indicios
app.post('/api/indicios', verifyToken, async (req, res) => {
  try {
    const { tecnicoId, expedienteId, indicios } = req.body;

    if (!expedienteId || !Array.isArray(indicios)) {
      return res.status(400).json({
        error: "Debe enviar 'expedienteId' y un array 'indicios'."
      });
    }

    const resultados = [];

    for (const indicio of indicios) {
      const {
        indicioId,          
        codigoIndicio,
        descripcion,
        color,
        tamano,
        peso,
        unidadPeso,
        ubicacion
      } = indicio;

      console.log('indicioID: ', indicioId);
      console.log(indicioId != null && !isNaN(Number(indicioId)) && Number(indicioId) > 0
            ? Number(indicioId)
            : null);

      const result = await execSP('sp_Indicio_Upsert', {
        IndicioIdEntrada: {
          type: sql.BigInt,
          value: indicioId != null && !isNaN(Number(indicioId)) && Number(indicioId) > 0
            ? Number(indicioId)
            : null,
        },
        IndicioIdSalida: {
          type: sql.BigInt,
          value: indicioId != null && !isNaN(Number(indicioId)) && Number(indicioId) > 0
            ? Number(indicioId)
            : null,
          output: true
        },
        ExpedienteId: { type: sql.BigInt, value: expedienteId },
        CodigoIndicio: { type: sql.NVarChar(500), value: codigoIndicio },
        Descripcion: { type: sql.NVarChar(sql.MAX), value: descripcion },
        Color: { type: sql.NVarChar(100), value: color },
        Tamano: { type: sql.NVarChar(100), value: String(tamano) },
        Peso: { type: sql.NVarChar(100), value: String(peso) },
        UnidadPeso: { type: sql.NVarChar(50), value: unidadPeso },
        Ubicacion: { type: sql.NVarChar(300), value: ubicacion },
        TecnicoId: { type: sql.Int, value: tecnicoId }
      });

      resultados.push({
        indicioId: result.output.IndicioId,
        operacion: indicioId ? "actualizado" : "creado"
      });
    }

    return res.status(200).json({
      message: "Indicios procesados correctamente",
      resultados
    });

  } catch (err:any) {
    console.error("Error procesando indicios", err);
    return res.status(500).json({ error: err.message });
  }
});

app.get('/api/indicios/expediente/:expedienteId', verifyToken, async (req, res) => {
  try {
    const { expedienteId } = req.params;

    const result = await execSP('sp_Indicio_GetByExpediente', {
      ExpedienteId: { type: sql.BigInt, value: Number(expedienteId) }
    });

    const indicios = result.recordset.map((row:any) => ({
      indicioId: row.IndicioId,
      codigoIndicio: row.CodigoIndicio,
      descripcion: row.Descripcion,
      color: row.Color,
      tamano: row.Tamano,
      peso: row.Peso,
      unidadPeso: row.UnidadPeso,
      ubicacion: row.Ubicacion
    }));

    res.json({
      indicios
    });

  } catch (err:any) {
    console.error('Error obteniendo indicios', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/expedientes/:id/cambiar-estado', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { nuevoEstadoId, usuarioId, observacion, coordinadorId } = req.body;

    const result = await execSP('sp_Expediente_cambiarEstado', {
      ExpedienteId: { type: sql.BigInt, value: Number(id) },
      NuevoEstadoId: { type: sql.TinyInt, value: nuevoEstadoId },
      UsuarioId: { type: sql.Int, value: usuarioId },
      Observacion: { type: sql.NVarChar(500), value: observacion ?? null },
      CoordinadorId: { type: sql.Int, value: coordinadorId?? null }
    });

    res.json(result.recordset[0]);

  } catch (err:any) {
    console.error('Error cambiando estado:', err);
    res.status(500).json({ error: err.message });
  }
});

// Listar expedientes (opcionalmente filtrados por EstadoId)
app.get('/api/expedientes', verifyToken, async (req, res) => {
  try {
    const { estadoId } = req.query;

    const result = await execSP('sp_Expediente_Listar', {
      EstadoId: {
        type: sql.NVarChar(50),
        value: estadoId || null
      }
    });

    res.status(200).json({
      expedientes: result.recordset
    });

  } catch (err:any) {
    console.error('Error obteniendo expedientes', err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/expedientes/:id/detalle', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;

    const result : any = await execSP("sp_Expediente_GetDetalle", {
      ExpedienteId: { type: sql.BigInt, value: Number(id) }
    });

    const expediente = result.recordsets[0][0];
    const indicios = result.recordsets[1];

    res.json({
      expediente,
      indicios
    });

  } catch (err:any) {
    console.error("Error obteniendo detalle del expediente", err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/reportes/expedientes/pie', verifyToken, async (req, res) => {
  try {
    const { fechaInicio, fechaFin } = req.query;

    const result = await execSP('sp_Reporte_ExpedientesPie', {
      FechaInicio: { type: sql.Date, value: fechaInicio },
      FechaFin: { type: sql.Date, value: fechaFin }
    });

    res.json(result.recordset[0]);
  } catch (err:any) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});


app.listen(PORT, () => {
  console.log(`API escuchando en puerto ${PORT}`);
});
