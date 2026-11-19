package com.duoc.productos.services;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import com.duoc.productos.models.entities.Productos;
import com.duoc.productos.models.request.ActualizarProducto;
import com.duoc.productos.models.request.AgregarProducto;
import com.duoc.productos.repositories.ProductosRepository;

@Service
public class ProductosService {

    @Autowired
    private ProductosRepository productosRepository;

    // Obtener todos los productos
    public List<Productos> obtenerTodosLosProductos() {
        return productosRepository.findAll();
    }

    // Obtener producto por ID
    public Productos obtenerProductoPorId(int idProducto) {
        Productos producto = productosRepository.findById(idProducto).orElse(null);
        if (producto == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado");
        }
        return producto;
    }

    // Agregar producto
    public Productos agregarProducto(AgregarProducto nuevoProducto) {
        Productos producto = new Productos();
        producto.setNombre(nuevoProducto.getNombreProducto());
        return productosRepository.save(producto);
    }

    // Actualizar producto
    public Productos actualizarProducto(ActualizarProducto nuevoProducto) {
        Productos productoExistente = productosRepository.findById(nuevoProducto.getIdProducto()).orElse(null);
        if (productoExistente == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado");
        }
        productoExistente.setNombre(nuevoProducto.getNombreProducto());
        return productosRepository.save(productoExistente);
    }

    // Eliminar producto
    public String eliminarProducto(int idProducto) {
        if (productosRepository.existsById(idProducto)) {
            productosRepository.deleteById(idProducto);
            return "Producto eliminado correctamente";
        } else {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado");
        }
    }
}