package com.duoc.productos.models.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ActualizarProducto {
    @NotBlank
    private int idProducto;
    @NotBlank
    private String nombre;
    @Min(1)
    private int precio;
    @NotBlank
    private String descripcion;
    @Min(0)
    private int stock;
}