package com.example.carrito.models.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class CarritoResponse {
    private int idCarrito;
    private int idProducto;
    private int cantidad;
    private int precioUnitario;
    private int subtotal;
}