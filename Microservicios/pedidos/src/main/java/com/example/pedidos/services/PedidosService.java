package com.example.pedidos.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.example.pedidos.models.entities.Pedidos;
import com.example.pedidos.models.request.ActualizarPedido;
import com.example.pedidos.models.request.AgregarPedido;
import com.example.pedidos.repositories.PedidosRepository;

@Service
public class PedidosService {

    @Autowired
    private PedidosRepository pedidosRepository;

    // Obtener todos los pedidos
    public List<Pedidos> obtenerTodosLosPedidos() {
        return pedidosRepository.findAll();
    }

    // Obtener pedido por ID
    public Pedidos obtenerPedidoPorId(int idPedido) {
        Pedidos pedido = pedidosRepository.findById(idPedido).orElse(null);
        if (pedido == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Pedido no encontrado");
        }
        return pedido;
    }

    // Agregar pedido
    public Pedidos agregarPedido(AgregarPedido nuevoPedido) {
        Pedidos pedido = new Pedidos();
        pedido.setEstado(nuevoPedido.getEstadoPedido());
        return pedidosRepository.save(pedido);
    }

    // Actualizar pedido
    public Pedidos actualizarPedido(ActualizarPedido nuevoPedido) {
        Pedidos pedidoExistente = pedidosRepository.findById(nuevoPedido.getIdPedido()).orElse(null);
        if (pedidoExistente == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Pedido no encontrado");
        }
        pedidoExistente.setEstado(nuevoPedido.getEstadoPedido());
        return pedidosRepository.save(pedidoExistente);
    }

    // Eliminar pedido
    public String eliminarPedido(int idPedido) {
        if (pedidosRepository.existsById(idPedido)) {
            pedidosRepository.deleteById(idPedido);
            return "Pedido eliminado correctamente";
        } else {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Pedido no encontrado");
        }
    }
}