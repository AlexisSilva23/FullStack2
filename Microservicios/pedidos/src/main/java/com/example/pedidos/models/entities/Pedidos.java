package com.example.pedidos.models.entities;

import java.time.LocalDate;
import java.util.List;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "pedidos")
public class Pedidos {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idPedido;

    @Column(nullable = false)
    private int idUsuario;

    @Column(nullable = false)
    private LocalDate fecha;

    @Column(nullable = false)
    private String estado; // Ej: "PENDIENTE", "PAGADO", "ENVIADO"

    @Column(nullable = false)
    private int total;

    // Relación uno a muchos con el detalle (los productos del pedido)
    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @JoinColumn(name = "id_pedido")
    private List<DetallePedido> detalles;
}