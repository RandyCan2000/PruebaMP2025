import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { obtenerDetalleExpediente, cambiarEstadoExpediente } from "../../services/apiServices";
import { useNavigate } from "react-router-dom";

interface Expediente {
  ExpedienteId: number;
  NumeroExpediente: string;
  TecnicoId: number;
  NombreTecnico: string;
  ApellidosTecnico: string;
  CoordinadorId: number | null;
  NombreCoordinador: string | null;
  ApellidosCoordinador: string | null;
  EstadoId: number;
  EstadoNombre: string;
  FechaRegistro: string;
  FechaActualizacion: string;
  Observaciones: string | null;
  JustificacionRechazoActual: string | null;
}

interface Indicio {
  IndicioId: number;
  CodigoIndicio: string;
  Descripcion: string;
  Color: string;
  Tamano: string;
  Peso: string;
  UnidadPeso: string;
  Ubicacion: string;
  CreateAt: string;
  UpdateAt: string;
}

const ExpedienteDetalle = () => {
  const { id } = useParams();
  const expedienteId = Number(id);
  const navigate = useNavigate();

  const [expediente, setExpediente] = useState<Expediente | null>(null);
  const [indicios, setIndicios] = useState<Indicio[]>([]);
  const [loading, setLoading] = useState(true);
  const [observacion, setObservacion] = useState("");

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await obtenerDetalleExpediente(expedienteId);
        setExpediente(data.expediente);
        setIndicios(data.indicios);
      } catch (err) {
        console.error("Error cargando detalle", err);
      } finally {
        setLoading(false);
      }
    };

    cargar();
  }, [expedienteId]);

  const finalizarExpediente = async () => {
    try {
      const userString = localStorage.getItem('user');
      const user = JSON.parse(userString ?? '');
      await cambiarEstadoExpediente(expedienteId, 5, observacion, user.usuarioId);
      alert("Expediente finalizado.");
      navigate('/expedientes')
    } catch (err) {
      console.error(err);
      alert("Error al finalizar expediente.");
    }
  };

  const rechazarExpediente = async () => {
    if (!observacion.trim()) {
      alert("Debe ingresar una justificación para rechazar el expediente.");
      return;
    }

    try {
      const userString = localStorage.getItem('user');
      const user = JSON.parse(userString ?? '');
      await cambiarEstadoExpediente(expedienteId, 4, observacion, user.usuarioId);
      alert("Expediente rechazado.");
      navigate('/expedientes')
    } catch (err) {
      console.error(err);
      alert("Error al rechazar expediente.");
    }
  };

  if (loading) return <p className="text-center mt-5">Cargando...</p>;
  if (!expediente) return <p className="text-center mt-5">Expediente no encontrado.</p>;

  return (
    <div className="container mt-4">
      <h3 className="mb-4">Detalle del Expediente #{expediente.ExpedienteId}</h3>

      <div className="card shadow-sm mb-4">
        <div className="card-header bg-primary text-white">
          Información del Expediente
        </div>
        <div className="card-body row g-3">
          <div className="col-md-4">
            <strong>Número de Expediente:</strong><br />
            {expediente.NumeroExpediente}
          </div>

          <div className="col-md-4">
            <strong>Estado:</strong><br />
            {expediente.EstadoNombre}
          </div>

          <div className="col-md-4">
            <strong>Fecha Registro:</strong><br />
            {new Date(expediente.FechaRegistro).toLocaleString()}
          </div>

          <div className="col-md-4">
            <strong>Técnico:</strong><br />
            {expediente.NombreTecnico} {expediente.ApellidosTecnico}
          </div>

          <div className="col-md-4">
            <strong>Coordinador:</strong><br />
            {expediente.NombreCoordinador
              ? `${expediente.NombreCoordinador} ${expediente.ApellidosCoordinador}`
              : "Sin asignar"}
          </div>

          {expediente.JustificacionRechazoActual && (
            <div className="col-md-12 text-danger">
              <strong>Justificación de rechazo:</strong><br />
              {expediente.JustificacionRechazoActual}
            </div>
          )}
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-header bg-secondary text-white">
          Indicios Registrados
        </div>

        <div className="card-body">
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Código</th>
                <th>Descripción</th>
                <th>Color</th>
                <th>Tamaño</th>
                <th>Peso</th>
                <th>Ubicación</th>
              </tr>
            </thead>
            <tbody>
              {indicios.length > 0 ? (
                indicios.map((i) => (
                  <tr key={i.IndicioId}>
                    <td>{i.IndicioId}</td>
                    <td>{i.CodigoIndicio}</td>
                    <td>{i.Descripcion}</td>
                    <td>{i.Color}</td>
                    <td>{i.Tamano}</td>
                    <td>{i.Peso} {i.UnidadPeso}</td>
                    <td>{i.Ubicacion}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-4">
                    No hay indicios registrados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card shadow-sm mb-5">
        <div className="card-header bg-dark text-white">
          Revisión del Coordinador
        </div>

        <div className="card-body">
          <label className="form-label">Observaciones / Comentarios</label>
          <textarea
            className="form-control mb-3"
            rows={4}
            value={observacion}
            onChange={(e) => setObservacion(e.target.value)}
          />

          <div className="d-flex gap-3">
            <button className="btn btn-success" disabled={expediente.EstadoId != 3} onClick={finalizarExpediente} >
              Finalizar Expediente
            </button>

            <button className="btn btn-danger" disabled={expediente.EstadoId != 3} onClick={rechazarExpediente} >
              Rechazar Expediente
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpedienteDetalle;
