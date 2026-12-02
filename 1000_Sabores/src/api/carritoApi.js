import { request } from "./client";

export const obtenerCarrito = (idUsuario) => {
  return request(`/carrito/${idUsuario}`, "GET", null, null);
};

export const agregarAlCarrito = (idUsuario, idProducto, cantidad) => {
  return request(`/carrito/${idUsuario}`, "POST", { idProducto, cantidad }, null);
};

export const eliminarDelCarrito = (idUsuario, idCarrito) => {
  return request(`/carrito/${idUsuario}/item/${idCarrito}`, "DELETE", null, null);
};