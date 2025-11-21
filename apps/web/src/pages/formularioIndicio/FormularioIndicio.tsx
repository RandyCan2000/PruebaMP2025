import { useState, useEffect } from "react";
import { eliminarIndicio, upsertIndicios, obtenerIndiciosPorExpediente, cambiarEstadoExpediente } from '../../services/apiServices';
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

interface Indicio {
  indicioId?: number | null; // generado en BD
  codigoIndicio: string;
  descripcion: string;
  color: string;
  tamano: string;
  peso: string;
  unidadPeso: string;
  ubicacion: string;
}

const FormularioIndiciosDinamico = () => {
  const { expedienteId } = useParams();
  const navigate = useNavigate();
  const [indicios, setIndicios] = useState<Indicio[]>([
    {
      indicioId: null,
      codigoIndicio: "",
      descripcion: "",
      color: "",
      tamano: "",
      peso: "",
      unidadPeso: "",
      ubicacion: "",
    },
  ]);

  useEffect(() => {
    obtenerIndiciosPorExpediente(Number(expedienteId))
      .then(data => {
        setIndicios(data.indicios);  // lista para tus cards
      });
  }, []);

  const agregarIndicio = () => {
    setIndicios([
      ...indicios,
      {
        indicioId: null,
        codigoIndicio: "",
        descripcion: "",
        color: "",
        tamano: "",
        peso: "",
        unidadPeso: "",
        ubicacion: "",
      },
    ]);
  };

  const eliminarIndiciof = async (index: number) => {
    if (indicios.length === 1) return; // evitar borrar el último
    let result = null;
    if(indicios[index].indicioId){
      result = await eliminarIndicio(indicios[index].indicioId).then();
    }
    if(result?.status == 200 || result == null){
      setIndicios(indicios.filter((_, i) => i !== index));
      return;
    }
    alert("Error eliminando indicio");
  };

  const actualizarCampo = (
    index: number,
    campo: keyof Indicio,
    valor: string
  ) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const copia : any[] = [...indicios];
    copia[index][campo] = valor;
    setIndicios(copia);
  };

  const guardarIndicios = async () => {
    try {
      const result = await upsertIndicios(Number(expedienteId), indicios).then();
      if(result.status == 200){
        navigate(0);
      }

    } catch (e) {
      alert("Error al guardar los indicios");
    }
  };

  const EnviarExpedienteARevision = async () => {
    try {
      const result = await cambiarEstadoExpediente(Number(expedienteId), 3, null, null).then();
      if(result.status == 200){
        navigate('/crear-expediente');
      }

    } catch (e) {
      alert("Error al guardar los indicios");
    }
  };

  return (
    <div className="container mt-4">

      <h3 className="mb-3">Indicios del Expediente</h3>

      {indicios.map((indicio, index) => (
        <div className="card mb-3 shadow-sm" key={index}>
          <div className="card-body">

            <div className="d-flex justify-content-between mb-3">
              <h5>Indicio #{index + 1}</h5>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => eliminarIndiciof(index)}
              >
                Eliminar
              </button>
            </div>

            <div className="row g-3">

              {/* IndicioID solo lectura */}
              <div className="col-md-4">
                <label className="form-label">Indicio ID</label>
                <input
                  type="text"
                  className="form-control"
                  value={indicio.indicioId ?? "Nuevo"}
                  disabled
                />
              </div>

              <div className="col-md-8">
                <label className="form-label">Código Indicio</label>
                <input
                  type="text"
                  className="form-control"
                  value={indicio.codigoIndicio}
                  onChange={(e) =>
                    actualizarCampo(index, "codigoIndicio", e.target.value)
                  }
                />
              </div>

              <div className="col-12">
                <label className="form-label">Descripción</label>
                <textarea
                  className="form-control"
                  rows={2}
                  value={indicio.descripcion}
                  onChange={(e) =>
                    actualizarCampo(index, "descripcion", e.target.value)
                  }
                ></textarea>
              </div>

              <div className="col-md-4">
                <label className="form-label">Color</label>
                <input
                  type="text"
                  className="form-control"
                  value={indicio.color}
                  onChange={(e) =>
                    actualizarCampo(index, "color", e.target.value)
                  }
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Tamaño</label>
                <input
                  type="text"
                  className="form-control"
                  value={indicio.tamano}
                  onChange={(e) =>
                    actualizarCampo(index, "tamano", e.target.value)
                  }
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Peso</label>
                <input
                  type="text"
                  className="form-control"
                  value={indicio.peso}
                  onChange={(e) =>
                    actualizarCampo(index, "peso", e.target.value)
                  }
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Unidad Peso</label>
                <input
                  type="text"
                  className="form-control"
                  value={indicio.unidadPeso}
                  onChange={(e) =>
                    actualizarCampo(index, "unidadPeso", e.target.value)
                  }
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Ubicación</label>
                <input
                  type="text"
                  className="form-control"
                  value={indicio.ubicacion}
                  onChange={(e) =>
                    actualizarCampo(index, "ubicacion", e.target.value)
                  }
                />
              </div>

            </div>
          </div>
        </div>
      ))}

      {/* Botón agregar */}
      <button className="btn btn-success me-2" onClick={agregarIndicio}>
        + Agregar Indicio
      </button>

      {/* Botón guardar */}
      <button className="btn btn-primary me-2" onClick={guardarIndicios}>
        Guardar todo
      </button>

      <button className="btn btn-secondary" onClick={EnviarExpedienteARevision}>
        Enviar a revisión
      </button>
    </div>
  );
};

export default FormularioIndiciosDinamico;
