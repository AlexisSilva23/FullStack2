package com.example.pedidos.models.dto;

import lombok.Data;

@Data
public class CarritoItemDTO {
    private int idCarrito;
    private int idProducto;
    private int cantidad;
    private int precioUnitario;
    private int subtotal;
}