package com.duoc.productos.models.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AgregarProducto {
    @NotBlank
    private String nombre;

    @Min(1) // Lógica de negocio: el precio no puede ser negativo
    private int precio;

    @NotBlank
    private String descripcion;

    @Min(0) // Lógica de negocio: el stock no puede ser negativo
    private int stock;
}