package com.duoc.productos.controller;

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

import com.duoc.productos.models.entities.Productos;
import com.duoc.productos.models.request.ActualizarProducto;
import com.duoc.productos.models.request.AgregarProducto;
import com.duoc.productos.services.ProductosService;

@RequestMapping("/productos")
@RestController
public class ProductosController {

    @Autowired
    private ProductosService productosService;

    @GetMapping("")
    public List<Productos> obtenerTodosLosProductos() {
        return productosService.obtenerTodosLosProductos();
    }

    @GetMapping("/{idProducto}")
    public Productos obtenerProductoPorId(@PathVariable int idProducto) {
        return productosService.obtenerProductoPorId(idProducto);
    }

    @PostMapping("")
    public Productos agregarProducto(@RequestBody AgregarProducto nuevoProducto) {
        return productosService.agregarProducto(nuevoProducto);
    }

    @PutMapping("")
    public Productos actualizarProducto(@RequestBody ActualizarProducto nuevoProducto) {
        return productosService.actualizarProducto(nuevoProducto);
    }

    @DeleteMapping("/{idProducto}")
    public void eliminarProducto(@PathVariable int idProducto) {
        productosService.eliminarProducto(idProducto);
    }
}
