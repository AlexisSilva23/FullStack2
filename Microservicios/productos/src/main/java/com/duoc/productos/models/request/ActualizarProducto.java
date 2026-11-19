package com.duoc.productos.models.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ActualizarProducto {

    @NotBlank
    private int idProducto;

    @NotBlank
    private String nombreProducto;
}
