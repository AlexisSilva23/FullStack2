package com.example.pedidos.models.request;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AgregarPedido {
    // Solo necesitamos el ID del usuario para buscar su carrito
    @NotNull
    private int idUsuario;
}