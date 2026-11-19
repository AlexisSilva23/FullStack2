package com.example.pedidos.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.pedidos.models.entities.Pedidos;
import com.example.pedidos.models.request.ActualizarPedido;
import com.example.pedidos.models.request.AgregarPedido;
import com.example.pedidos.services.PedidosService;

@RequestMapping("/pedidos")
@RestController
public class PedidosController {

    @Autowired
    private PedidosService pedidosService;

    @GetMapping("")
    public List<Pedidos> obtenerTodosLosPedidos() {
        return pedidosService.obtenerTodosLosPedidos();
    }

    @GetMapping("/{idPedido}")
    public Pedidos obtenerPedidoPorId(@PathVariable int idPedido) {
        return pedidosService.obtenerPedidoPorId(idPedido);
    }

    @PostMapping("")
    public Pedidos agregarPedidos(@RequestBody AgregarPedido nuevoPedido) {
        return pedidosService.agregarPedido(nuevoPedido);
    }

    @PutMapping("")
    public Pedidos actualizarPedidos(@RequestBody ActualizarPedido nuevoPedido) {
        return pedidosService.actualizarPedido(nuevoPedido);
    }

    @DeleteMapping("/{idPedido}")
    public void eliminarPedido(@PathVariable int idPedido) {
        pedidosService.eliminarPedido(idPedido);
    }

}
