package com.duoc.pagos.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.duoc.pagos.models.entities.Pago;
import com.duoc.pagos.models.request.ProcesarPago;
import com.duoc.pagos.services.PagoService;

@CrossOrigin(origins = "*")
@RequestMapping("/pagos")
@RestController
public class PagoController {

    @Autowired
    private PagoService pagoService;

    @PostMapping("/procesar")
    public ResponseEntity<Pago> procesarPago(
            @RequestBody ProcesarPago request,
            @RequestHeader("Authorization") String token) {
        Pago pago = pagoService.procesarPago(request, token);
        return ResponseEntity.status(HttpStatus.CREATED).body(pago);
    }

    @GetMapping("/pedido/{idPedido}")
    public ResponseEntity<Pago> obtenerPagoPorPedido(@PathVariable int idPedido) {
        Pago pago = pagoService.obtenerPagoPorPedido(idPedido);
        if (pago == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(pago);
    }
}