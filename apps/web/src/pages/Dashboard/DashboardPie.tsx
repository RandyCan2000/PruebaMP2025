import { useState } from "react";
import { obtenerReportePie } from "../../services/apiServices";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const DashboardPie = () => {
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [dataPie, setDataPie] = useState<any>(null);

  const cargarDatos = async () => {
    const resp = await obtenerReportePie(fechaInicio, fechaFin);

    setDataPie({
      labels: ["Registros", "Aprobados", "Rechazados"],
      datasets: [
        {
          data: [
            resp.TotalRegistros,
            resp.TotalAprobados,
            resp.TotalRechazados,
          ],
          backgroundColor: ["#4287f5", "#28a745", "#dc3545"],
        },
      ],
    });
  };

  return (
    <div className="container mt-4">
      <h3>Dashboard</h3>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <label>Fecha Inicio</label>
          <input
            type="date"
            className="form-control"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <label>Fecha Fin</label>
          <input
            type="date"
            className="form-control"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
          />
        </div>

        <div className="col-md-4 d-flex align-items-end">
          <button className="btn btn-primary w-100" onClick={cargarDatos}>
            Generar gráfica
          </button>
        </div>
      </div>

      <div className="container w-50">
        <div className="card shadow-sm p-3">
          {dataPie ? (
            <Pie data={dataPie} />
          ) : (
            <p className="text-center">Seleccione un rango de fechas.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPie;
