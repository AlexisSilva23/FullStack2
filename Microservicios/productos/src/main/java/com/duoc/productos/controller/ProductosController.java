package com.duoc.productos.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.duoc.productos.models.entities.Productos;
import com.duoc.productos.models.request.ActualizarProducto;
import com.duoc.productos.models.request.AgregarProducto;
import com.duoc.productos.services.ProductosService;

@CrossOrigin(origins = "*")
@RequestMapping("/productos")
@RestController
public class ProductosController {

    @Autowired
    private ProductosService productosService;

    @GetMapping("")
    public ResponseEntity<List<Productos>> obtenerTodosLosProductos() {
        List<Productos> productos = productosService.obtenerTodosLosProductos();
        return ResponseEntity.ok(productos);
    }

    @GetMapping("/{idProducto}")
    public ResponseEntity<Productos> obtenerProductoPorId(@PathVariable int idProducto) {
        Productos producto = productosService.obtenerProductoPorId(idProducto);
        return ResponseEntity.ok(producto);
    }

    @PostMapping("")
    public ResponseEntity<Productos> agregarProducto(@RequestBody AgregarProducto nuevoProducto) {
        Productos productoGuardado = productosService.agregarProducto(nuevoProducto);
        return ResponseEntity.status(HttpStatus.CREATED).body(productoGuardado);
    }

    @PutMapping("")
    public ResponseEntity<Productos> actualizarProducto(@RequestBody ActualizarProducto nuevoProducto) {
        Productos productoActualizado = productosService.actualizarProducto(nuevoProducto);
        return ResponseEntity.ok(productoActualizado);
    }

    @DeleteMapping("/{idProducto}")
    public ResponseEntity<Void> eliminarProducto(@PathVariable int idProducto) {
        productosService.eliminarProducto(idProducto);
        return ResponseEntity.noContent().build();
    }
}