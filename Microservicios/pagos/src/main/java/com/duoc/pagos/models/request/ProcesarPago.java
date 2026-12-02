package com.duoc.pagos.models.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ProcesarPago {
    @NotNull
    private int idPedido;

    @Min(1)
    private int monto;

    @NotBlank
    private String metodoPago;
}