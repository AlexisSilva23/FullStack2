package com.example.pedidos.services;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.server.ResponseStatusException;

import com.example.pedidos.models.dto.CarritoItemDTO;
import com.example.pedidos.models.entities.DetallePedido;
import com.example.pedidos.models.entities.Pedidos;
import com.example.pedidos.models.request.ActualizarPedido;
import com.example.pedidos.models.request.AgregarPedido;
import com.example.pedidos.repositories.PedidosRepository;

@Service
public class PedidosService {

    @Autowired
    private PedidosRepository pedidosRepository;

    @Autowired
    private RestTemplate restTemplate;

    @Value("${api.carrito.url}")
    private String carritoUrl;

    // 1. Obtener pedidos (Todos para el admin, o por usuario)
    public List<Pedidos> obtenerTodosLosPedidos() {
        return pedidosRepository.findAll();
    }

    public List<Pedidos> obtenerPedidosPorUsuario(int idUsuario) {
        return pedidosRepository.findByIdUsuario(idUsuario);
    }

    public Pedidos obtenerPedidoPorId(int idPedido) {
        return pedidosRepository.findById(idPedido)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Pedido no encontrado"));
    }

    // 2. Crear un pedido desde el carrito
    // 2. Crear un pedido desde el carrito
    public Pedidos crearPedidoDesdeCarrito(AgregarPedido request, String token) {
        // A. Llamar al microservicio de Carrito para obtener los items
        String url = carritoUrl + "/" + request.getIdUsuario();

        // Configuramos los headers para enviar el token
        org.springframework.http.HttpHeaders headers = new org.springframework.http.HttpHeaders();
        headers.set("Authorization", token); // El token debe venir con "Bearer ..."

        org.springframework.http.HttpEntity<Void> entity = new org.springframework.http.HttpEntity<>(headers);

        CarritoItemDTO[] itemsCarrito = null;

        try {
            // Usamos exchange en lugar de getForObject para enviar los headers
            org.springframework.http.ResponseEntity<CarritoItemDTO[]> response = restTemplate.exchange(
                    url,
                    org.springframework.http.HttpMethod.GET,
                    entity,
                    CarritoItemDTO[].class);
            itemsCarrito = response.getBody();

        } catch (Exception e) {
            // Imprimimos el error real en consola para saber qué pasó
            System.out.println("ERROR LLAMANDO A CARRITO: " + e.getMessage());
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "No se pudo obtener el carrito del usuario: " + e.getMessage());
        }

        if (itemsCarrito == null || itemsCarrito.length == 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El carrito está vacío");
        }

        // B. Crear la entidad Pedido
        Pedidos nuevoPedido = new Pedidos();
        nuevoPedido.setIdUsuario(request.getIdUsuario());
        nuevoPedido.setFecha(LocalDate.now());
        nuevoPedido.setEstado("PENDIENTE");

        List<DetallePedido> detalles = new ArrayList<>();
        int totalPedido = 0;

        // C. Mapear items del carrito a detalles del pedido
        for (CarritoItemDTO item : itemsCarrito) {
            DetallePedido detalle = new DetallePedido();
            detalle.setIdProducto(item.getIdProducto());
            detalle.setCantidad(item.getCantidad());
            detalle.setPrecioUnitario(item.getPrecioUnitario());
            detalles.add(detalle);

            totalPedido += item.getSubtotal();
        }

        nuevoPedido.setDetalles(detalles);
        nuevoPedido.setTotal(totalPedido);

        // D. Guardar el pedido
        Pedidos pedidoGuardado = pedidosRepository.save(nuevoPedido);

        // E. Vaciar el carrito del usuario
        try {
            restTemplate.exchange(
                    carritoUrl + "/vaciar/" + request.getIdUsuario(),
                    org.springframework.http.HttpMethod.DELETE,
                    entity, // Reutilizamos la entidad con los headers
                    Void.class);
        } catch (Exception e) {
            System.out.println("No se pudo vaciar el carrito: " + e.getMessage());
        }

        return pedidoGuardado;
    }

    // 3. Actualizar estado (Ej: cuando se paga, pasa de PENDIENTE a PAGADO)
    public Pedidos actualizarPedido(ActualizarPedido nuevoPedido) {
        Pedidos pedidoExistente = pedidosRepository.findById(nuevoPedido.getIdPedido())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Pedido no encontrado"));

        pedidoExistente.setEstado(nuevoPedido.getEstadoPedido());
        return pedidosRepository.save(pedidoExistente);
    }

    public String eliminarPedido(int idPedido) {
        if (!pedidosRepository.existsById(idPedido)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Pedido no encontrado");
        }
        pedidosRepository.deleteById(idPedido);
        return "Pedido eliminado correctamente";
    }
}