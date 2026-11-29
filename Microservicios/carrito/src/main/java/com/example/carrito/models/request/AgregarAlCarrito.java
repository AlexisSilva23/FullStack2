package com.example.carrito.models.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AgregarAlCarrito {
    @NotNull
    private int idProducto;

    @Min(1)
    private int cantidad;
}