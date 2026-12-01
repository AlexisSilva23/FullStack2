package com.example.carrito.services;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.server.ResponseStatusException;

import com.example.carrito.models.dto.CarritoResponse;
import com.example.carrito.models.entities.Carrito;
import com.example.carrito.models.request.AgregarAlCarrito;
import com.example.carrito.repositories.CarritoRepository;

@Service
public class CarritoService {

    @Autowired
    private CarritoRepository carritoRepository;

    @Autowired
    private RestTemplate restTemplate; // Herramienta para llamar a otros microservicios

    @Value("${api.productos.url}")
    private String productosUrl;

    // Obtener el carrito de un usuario
    public List<CarritoResponse> obtenerCarrito(int idUsuario) {
        List<Carrito> items = carritoRepository.findByIdUsuario(idUsuario);
        return items.stream().map(item -> new CarritoResponse(
                item.getIdCarrito(),
                item.getIdProducto(),
                item.getCantidad(),
                item.getPrecioUnitario(),
                item.getCantidad() * item.getPrecioUnitario())).collect(Collectors.toList());
    }

    // Agregar producto al carrito
    public CarritoResponse agregarProducto(int idUsuario, AgregarAlCarrito request) {
        // 1. Verificamos si el producto existe y tiene stock en el microservicio de
        // Productos
        // (Nota: En un proyecto real se usaría un DTO para mapear la respuesta)
        try {
            // Hacemos una petición GET al microservicio de productos
            // Ejemplo simple asumiendo que devuelve un JSON con stock y precio
            String urlProducto = productosUrl + "/" + request.getIdProducto();
            // Aquí deberías crear una clase ProductoDTO para recibir la respuesta real
            // Por ahora simularemos la validación:
            int stockDisponible = 10; // Simulado
            int precioProducto = 5000; // Simulado

            if (stockDisponible < request.getCantidad()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "No hay suficiente stock");
            }

            // 2. Verificamos si ya existe en el carrito
            Carrito item = carritoRepository.findByIdUsuarioAndIdProducto(idUsuario, request.getIdProducto())
                    .orElse(new Carrito());

            if (item.getIdCarrito() == 0) { // Es nuevo
                item.setIdUsuario(idUsuario);
                item.setIdProducto(request.getIdProducto());
                item.setCantidad(request.getCantidad());
                item.setPrecioUnitario(precioProducto); // Guardamos el precio actual
            } else {
                item.setCantidad(item.getCantidad() + request.getCantidad());
            }

            Carrito guardado = carritoRepository.save(item);

            return new CarritoResponse(
                    guardado.getIdCarrito(),
                    guardado.getIdProducto(),
                    guardado.getCantidad(),
                    guardado.getPrecioUnitario(),
                    guardado.getCantidad() * guardado.getPrecioUnitario());

        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,
                    "Error al comunicarse con Productos: " + e.getMessage());
        }
    }

    // Eliminar un item del carrito
    public void eliminarItem(int idCarrito, int idUsuario) {
        Carrito item = carritoRepository.findById(idCarrito)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Item no encontrado"));

        if (item.getIdUsuario() != idUsuario) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "No tienes permiso para eliminar este item");
        }
        carritoRepository.delete(item);
    }

    // Vaciar carrito completo (se usará cuando se cree un pedido)
    @Transactional
    public void vaciarCarrito(int idUsuario) {
        carritoRepository.deleteByIdUsuario(idUsuario);
    }
}