package com.example.pedidos.models.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ActualizarPedido {
    @NotNull
    private int idPedido;

    @NotBlank
    private String estadoPedido; // "PAGADO", "CANCELADO", etc.
}