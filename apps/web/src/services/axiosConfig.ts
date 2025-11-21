import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://host.docker.internal:3000",
});

// INTERCEPTOR para incluir token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;