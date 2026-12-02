package com.duoc.pagos.services;

import java.time.LocalDateTime;
import java.util.Random;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.duoc.pagos.models.entities.Pago;
import com.duoc.pagos.models.request.ProcesarPago;
import com.duoc.pagos.repositories.PagoRepository;

@Service
public class PagoService {

    @Autowired
    private PagoRepository pagoRepository;

    @Autowired
    private RestTemplate restTemplate;

    @Value("${api.pedidos.url}")
    private String pedidosUrl;

    public Pago procesarPago(ProcesarPago request, String token) {
        Pago pago = new Pago();
        pago.setIdPedido(request.getIdPedido());
        pago.setMonto(request.getMonto());
        pago.setMetodoPago(request.getMetodoPago());
        pago.setFecha(LocalDateTime.now());

        // Simulación: 90% de probabilidad de éxito
        Random rand = new Random();
        boolean exitoso = rand.nextInt(100) < 90;

        if (exitoso) {
            pago.setEstado("APROBADO");
            // Llamar al microservicio de Pedidos para cambiar estado a PAGADO
            try {
                HttpHeaders headers = new HttpHeaders();
                headers.set("Authorization", token);
                // Asumimos que el endpoint de actualizar pedido espera un JSON con idPedido y
                // estado
                String body = String.format("{\"idPedido\": %d, \"estadoPedido\": \"PAGADO\"}", request.getIdPedido());
                HttpEntity<String> entity = new HttpEntity<>(body, headers);
                restTemplate.exchange(pedidosUrl, HttpMethod.PUT, entity, Void.class);
            } catch (Exception e) {
                System.out.println("Error al actualizar el pedido: " + e.getMessage());
            }
        } else {
            pago.setEstado("RECHAZADO");
        }

        return pagoRepository.save(pago);
    }

    public Pago obtenerPagoPorPedido(int idPedido) {
        return pagoRepository.findByIdPedido(idPedido);
    }
}