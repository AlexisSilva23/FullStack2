package com.example.carrito.repositories;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.carrito.models.entities.Carrito;

@Repository
public interface CarritoRepository extends JpaRepository<Carrito, Integer> {
    // Para obtener todo el carrito de un usuario específico
    List<Carrito> findByIdUsuario(int idUsuario);

    // Para buscar si un producto ya está en el carrito del usuario
    Optional<Carrito> findByIdUsuarioAndIdProducto(int idUsuario, int idProducto);

    // Para vaciar el carrito cuando se hace un pedido
    void deleteByIdUsuario(int idUsuario);
}