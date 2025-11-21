import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "../pages/login/LoginPage";
import PrivateRoute from "./PrivateRoute";
import Sidebar from "../pages/components/SideBarComponent";
import FormularioExpediente from "../pages/expediente/Expediente";
import FormularioIndicio from "../pages/formularioIndicio/FormularioIndicio";
import ListadoExpedientes from "../pages/ListadoExpedientes/ListadoExpedientes";
import ExpedienteDetalle from "../pages/ExpedienteDetalle/ExpedienteDetalle";
import DashboardPie from "../pages/Dashboard/DashboardPie";
import { Navigate } from "react-router-dom";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Sidebar>
                <DashboardPie/>
              </Sidebar>
            </PrivateRoute>
          }
        />

        <Route
          path="/crear-expediente"
          element={
            <PrivateRoute>
              <Sidebar>
                <FormularioExpediente></FormularioExpediente>
              </Sidebar>
            </PrivateRoute>
          }
        />

        <Route
          path="/expediente/:expedienteId/indicios"
          element={
            <PrivateRoute>
              <Sidebar>
                <FormularioIndicio />
              </Sidebar>
            </PrivateRoute>
          }
        />

        <Route
          path="/expedientes"
          element={
            <PrivateRoute>
              <Sidebar>
                <ListadoExpedientes/>
              </Sidebar>
            </PrivateRoute>
          }
        />

        <Route
          path="/coordinador/autorizacion/:id"
          element={
            <PrivateRoute>
              <Sidebar>
                <ExpedienteDetalle />
              </Sidebar>
            </PrivateRoute>
          }
        />


      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
