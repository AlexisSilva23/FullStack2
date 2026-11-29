package com.example.pedidos.repositories;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.pedidos.models.entities.Pedidos;

@Repository
public interface PedidosRepository extends JpaRepository<Pedidos, Integer> {
    // Para que un usuario vea solo sus pedidos
    List<Pedidos> findByIdUsuario(int idUsuario);
}