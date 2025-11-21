import { useState } from "react";
import { crearExpediente } from '../../services/apiServices';
import { useNavigate } from "react-router-dom";

const FormularioExpediente = () => {
  const [numeroExpediente, setNumeroExpediente] = useState("");
  const navigate = useNavigate();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Número de Expediente:", numeroExpediente);
    try {
      const res = await crearExpediente(
        numeroExpediente,     // numeroExpediente
      );
      console.log(res)
      console.log("Expediente creado:", res.data.expedienteId);
      alert("Expediente ID: " + res.data.expedienteId);
      navigate(`/expediente/${res.data.expedienteId}/indicios`);
    } catch (err) {
      console.error(err);
      alert("Error creando expediente");
    }
  };

  return (
    <div className="container-fluid h-100 center-center">
      <form className="p-4 border rounded shadow-sm bg-light w-100" onSubmit={handleSubmit}>
        <h4 className="mb-3">Ingresar Número de Expediente</h4>

        <div className="mb-3">
          <label htmlFor="numeroExpediente" className="form-label">
            Número de Expediente
          </label>

          <input
            type="text"
            className="form-control"
            id="numeroExpediente"
            placeholder="Ejemplo: DICRI-2025-00123"
            value={numeroExpediente}
            onChange={(e) => setNumeroExpediente(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Guardar
        </button>
      </form>
    </div>
  );
};

export default FormularioExpediente;
