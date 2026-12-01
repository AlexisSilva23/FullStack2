package com.example.carrito.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.carrito.models.dto.CarritoResponse;
import com.example.carrito.models.request.AgregarAlCarrito;
import com.example.carrito.services.CarritoService;

import jakarta.servlet.http.HttpServletRequest;

@CrossOrigin(origins = "*")
@RequestMapping("/carrito")
@RestController
public class CarritoController {

    @Autowired
    private CarritoService carritoService;

    // NOTA: Para obtener el ID del usuario, idealmente lo sacaríamos del token JWT.
    // Para simplificar, lo recibiremos como parámetro en la URL.

    @GetMapping("/{idUsuario}")
    public ResponseEntity<List<CarritoResponse>> obtenerCarrito(@PathVariable int idUsuario) {
        return ResponseEntity.ok(carritoService.obtenerCarrito(idUsuario));
    }

    @PostMapping("/{idUsuario}")
    public ResponseEntity<CarritoResponse> agregarAlCarrito(
            @PathVariable int idUsuario,
            @RequestBody AgregarAlCarrito request) {
        CarritoResponse response = carritoService.agregarProducto(idUsuario, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @DeleteMapping("/{idUsuario}/item/{idCarrito}")
    public ResponseEntity<Void> eliminarItem(@PathVariable int idUsuario, @PathVariable int idCarrito) {
        carritoService.eliminarItem(idCarrito, idUsuario);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/vaciar/{idUsuario}")
    public ResponseEntity<Void> vaciarCarrito(@PathVariable int idUsuario) {
        carritoService.vaciarCarrito(idUsuario);
        return ResponseEntity.noContent().build();
    }
}