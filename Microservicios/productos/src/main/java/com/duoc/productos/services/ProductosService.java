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

    public List<Productos> obtenerTodosLosProductos() {
        return productosRepository.findAll();
    }

    public Productos obtenerProductoPorId(int idProducto) {
        return productosRepository.findById(idProducto)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado"));
    }

    public Productos agregarProducto(AgregarProducto nuevoProducto) {
        Productos producto = new Productos();
        producto.setNombre(nuevoProducto.getNombre());
        producto.setPrecio(nuevoProducto.getPrecio());
        producto.setDescripcion(nuevoProducto.getDescripcion());
        producto.setStock(nuevoProducto.getStock());
        return productosRepository.save(producto);
    }

    public Productos actualizarProducto(ActualizarProducto nuevoProducto) {
        Productos productoExistente = productosRepository.findById(nuevoProducto.getIdProducto())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado"));

        productoExistente.setNombre(nuevoProducto.getNombre());
        productoExistente.setPrecio(nuevoProducto.getPrecio());
        productoExistente.setDescripcion(nuevoProducto.getDescripcion());
        productoExistente.setStock(nuevoProducto.getStock());

        return productosRepository.save(productoExistente);
    }

    public void eliminarProducto(int idProducto) {
        if (!productosRepository.existsById(idProducto)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado");
        }
        productosRepository.deleteById(idProducto);
    }

    // NUEVO MÉTODO: Lógica de negocio extra para el Carrito y Pedidos
    public boolean verificarStock(int idProducto, int cantidadRequerida) {
        Productos producto = obtenerProductoPorId(idProducto);
        return producto.getStock() >= cantidadRequerida;
    }
}