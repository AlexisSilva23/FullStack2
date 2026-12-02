package com.duoc.pagos.models.entities;

import java.time.LocalDateTime;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "pagos")
public class Pago {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idPago;

    @Column(nullable = false)
    private int idPedido;

    @Column(nullable = false)
    private int monto;

    @Column(nullable = false)
    private String metodoPago; // TARJETA, EFECTIVO

    @Column(nullable = false)
    private String estado; // APROBADO, RECHAZADO

    @Column(nullable = false)
    private LocalDateTime fecha;
}