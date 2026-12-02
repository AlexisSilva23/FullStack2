import { request } from "./client";

export const obtenerProductos = () => {
  return request("/productos", "GET", null, null);
};

export const obtenerProductoPorId = (id) => {
  return request(`/productos/${id}`, "GET", null, null);
};

export const crearProducto = (producto) => {
  return request("/productos", "POST", producto, null);
};

export const actualizarProducto = (producto) => {
  return request("/productos", "PUT", producto, null);
};

export const eliminarProducto = (id) => {
  return request(`/productos/${id}`, "DELETE", null, null);
};