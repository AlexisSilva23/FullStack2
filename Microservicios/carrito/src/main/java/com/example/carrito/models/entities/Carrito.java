package com.example.carrito.models.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "carrito")
public class Carrito {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idCarrito;

    @Column(nullable = false)
    private int idUsuario; // ID del usuario dueño del carrito

    @Column(nullable = false)
    private int idProducto;

    @Column(nullable = false)
    private int cantidad;

    @Column(nullable = false)
    private int precioUnitario; // Guardamos el precio al momento de agregar
}