package com.example.pedidos.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.pedidos.models.entities.Pedidos;
import com.example.pedidos.models.request.ActualizarPedido;
import com.example.pedidos.models.request.AgregarPedido;
import com.example.pedidos.services.PedidosService;

@CrossOrigin(origins = "*")
@RequestMapping("/pedidos")
@RestController
public class PedidosController {

    @Autowired
    private PedidosService pedidosService;

    @GetMapping("")
    public ResponseEntity<List<Pedidos>> obtenerTodosLosPedidos() {
        return ResponseEntity.ok(pedidosService.obtenerTodosLosPedidos());
    }

    // Endpoint para que un usuario vea sus propios pedidos
    @GetMapping("/usuario/{idUsuario}")
    public ResponseEntity<List<Pedidos>> obtenerPedidosPorUsuario(@PathVariable int idUsuario) {
        return ResponseEntity.ok(pedidosService.obtenerPedidosPorUsuario(idUsuario));
    }

    @GetMapping("/{idPedido}")
    public ResponseEntity<Pedidos> obtenerPedidoPorId(@PathVariable int idPedido) {
        return ResponseEntity.ok(pedidosService.obtenerPedidoPorId(idPedido));
    }

    @PostMapping("")
    public ResponseEntity<Pedidos> crearPedido(
            @RequestBody AgregarPedido nuevoPedido,
            @RequestHeader("Authorization") String token) { // <--- Extraemos el token

        Pedidos pedidoCreado = pedidosService.crearPedidoDesdeCarrito(nuevoPedido, token);
        return ResponseEntity.status(HttpStatus.CREATED).body(pedidoCreado);
    }

    @PutMapping("")
    public ResponseEntity<Pedidos> actualizarPedido(@RequestBody ActualizarPedido nuevoPedido) {
        return ResponseEntity.ok(pedidosService.actualizarPedido(nuevoPedido));
    }

    @DeleteMapping("/{idPedido}")
    public ResponseEntity<Void> eliminarPedido(@PathVariable int idPedido) {
        pedidosService.eliminarPedido(idPedido);
        return ResponseEntity.noContent().build();
    }
}