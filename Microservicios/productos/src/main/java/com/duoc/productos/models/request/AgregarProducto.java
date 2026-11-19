package com.duoc.productos.models.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AgregarProducto {

    @NotBlank
    private String nombreProducto;
}
