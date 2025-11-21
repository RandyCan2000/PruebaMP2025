import api from "./axiosConfig";

export async function getRoles() {
  const res = await api.get(`/get/rol`);
  return res;
}

export async function postLogin(username:string, password: string, rol: string){
  const res = await api.post(`/login`,{
    username,
    password,
    rol
  });
  return res;
}

export async function crearExpediente(
  numeroExpediente: string
) {
  const userString = localStorage.getItem('user');
  const user = JSON.parse(userString ?? '');

  const res = await api.post(`/expedientes`, {
    numeroExpediente,
    tecnicoId: user.usuarioId,
    estadoId:1,
    coordinadorActualId: null
  });

  return res;
}

export async function eliminarIndicio(indicioId: number) {
  const res = await api.delete(`/indicios/${indicioId}`);
  return res;
}

export async function upsertIndicios(expedienteId: number, indicios: any[]) {
  const userString = localStorage.getItem('user');
  const user = JSON.parse(userString ?? '');
  return await api.post("/indicios", { tecnicoId: user.usuarioId, expedienteId, indicios });
}

export async function obtenerIndiciosPorExpediente(expedienteId: number) {
  const res = await api.get(`/indicios/expediente/${expedienteId}`);
  return res.data; 
}

export async function cambiarEstadoExpediente(
  expedienteId: number,
  nuevoEstadoId: number,
  observacion: string | null,
  coordinadorId: string | null
) {
  const userString = localStorage.getItem('user');
  const user = JSON.parse(userString ?? '');
  
  return await api.post(`/expedientes/${expedienteId}/cambiar-estado`, {
    nuevoEstadoId,
    usuarioId: user.usuarioId,
    observacion,
    coordinadorId
  });
}

export async function obtenerExpedientes(estadoId?: string) {
  const res = await api.get("/expedientes", {
    params: { estadoId }
  });
  return res.data.expedientes;
}

export async function obtenerDetalleExpediente(expedienteId: number) {
  const res = await api.get(`/expedientes/${expedienteId}/detalle`);
  return res.data;
}

export async function obtenerReportePie(fechaInicio: string, fechaFin: string) {
  const res = await api.get("/reportes/expedientes/pie", {
    params: { fechaInicio, fechaFin }
  });
  return res.data;
}
