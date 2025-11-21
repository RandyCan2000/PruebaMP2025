import { useEffect, useState } from "react";
import { obtenerExpedientes, cambiarEstadoExpediente } from "../../services/apiServices";
import { useNavigate } from "react-router-dom";

interface Expediente {
  ExpedienteId: number;
  NumeroExpediente: string;
  TecnicoId: number;
  EstadoId: number;
  NombreTecnico: string;
  FechaRegistro: string;
  FechaActualizacion: string;
  CoordinadorId: number | null;
  NombreCoordinador: string | null;
  JustificacionRechazoActual: string | null;
  EstadoNombre: string;
}

const ListadoExpedientes = () => {
  const [expedientes, setExpedientes] = useState<Expediente[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [estadoId] = useState<string|undefined>(()=>{
    const userString = localStorage.getItem('user');
    const user = JSON.parse(userString ?? '');
    return user.rol == 'TECNICO' ? '1,4' : undefined;
  });
  const navigate = useNavigate();


  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    cargarExpedientes();
  }, []);

  const cargarExpedientes = async () => {
    try {
      const data = await obtenerExpedientes(estadoId);
      setExpedientes(data);
    } catch (err) {
      console.error("Error cargando expedientes", err);
    }
  };

  const irAutorizacion = async (expedienteId: number, estadoId: number) => {
    const userString = localStorage.getItem('user');
    const user = JSON.parse(userString ?? '');
    let result = null;
    if(estadoId == 3){
      result = await cambiarEstadoExpediente(expedienteId,3,null,user.usuarioId).then();
    }
    if( result?.status == 200 || result == null){
      navigate(`/coordinador/autorizacion/${expedienteId}`);
    }
    
  };

  const irIndicios = (expedienteId: number) => {
    navigate(`/expediente/${expedienteId}/indicios`);
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Listado de Expedientes</h3>

      <table className="table table-striped table-bordered align-middle">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Número</th>
            <th>Técnico</th>
            <th>Coordinador</th>
            <th>Estado</th>
            <th>Justificación</th>
            <th>Fecha Registro</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {expedientes.map((exp) => (
            <tr key={exp.ExpedienteId}>
              <td>{exp.ExpedienteId}</td>
              <td>{exp.NumeroExpediente}</td>
              <td>{exp.NombreTecnico}</td>
              <td>{exp.NombreCoordinador}</td>
              <td>{exp.EstadoNombre}</td>
              <td>{exp.JustificacionRechazoActual}</td>
              <td>{new Date(exp.FechaRegistro).toLocaleDateString()}</td>

              <td className="d-flex gap-2">

                {/* Botón del Coordinador (habilitado solo si EstadoId = 3) */}
                <button
                  className="btn btn-warning btn-sm"
                  disabled={exp.EstadoId !== 3 && exp.EstadoId !== 4 && exp.EstadoId !== 5}
                  onClick={() => irAutorizacion(exp.ExpedienteId, exp.EstadoId)}
                >
                  Autorizar
                </button>

                {/* Botón del Técnico (EstadoId = 1) */}
                <button
                  className="btn btn-primary btn-sm"
                  disabled={exp.EstadoId !== 1 && exp.EstadoId !== 4}
                  onClick={() => irIndicios(exp.ExpedienteId)}
                >
                  Editar Indicios
                </button>

              </td>
            </tr>
          ))}

          {expedientes.length === 0 && (
            <tr>
              <td colSpan={6} className="text-center p-4">
                No hay expedientes registrados.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ListadoExpedientes;
