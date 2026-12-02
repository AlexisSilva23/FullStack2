package com.duoc.pagos.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.duoc.pagos.models.entities.Pago;

@Repository
public interface PagoRepository extends JpaRepository<Pago, Integer> {
    // Opcional: buscar pagos por pedido
    Pago findByIdPedido(int idPedido);
}