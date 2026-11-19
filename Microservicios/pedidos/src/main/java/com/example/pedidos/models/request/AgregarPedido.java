package com.example.pedidos.models.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AgregarPedido {

    @NotBlank
    private String estadoPedido;
}
