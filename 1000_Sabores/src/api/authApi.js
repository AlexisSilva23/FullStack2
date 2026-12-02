import { request } from "./client";

export const login = (correo, contrasena) => {
  return request("/auth/login", "POST", { correo, contrasena }, null);
};

export const registro = (datos) => {
  return request("/auth/registro", "POST", datos, null);
};