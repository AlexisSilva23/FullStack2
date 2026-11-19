package com.example.pedidos.models.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ActualizarPedido {

    @NotBlank
    private int idPedido;

    @NotBlank
    private String estadoPedido;
}
