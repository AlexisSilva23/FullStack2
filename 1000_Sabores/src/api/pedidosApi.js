import { request } from "./client";

export const crearPedido = (idUsuario) => {
  return request("/pedidos", "POST", { idUsuario }, null);
};

export const obtenerPedidosPorUsuario = (idUsuario) => {
  return request(`/pedidos/usuario/${idUsuario}`, "GET", null, null);
};