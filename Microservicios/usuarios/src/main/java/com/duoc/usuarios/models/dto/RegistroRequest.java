package com.duoc.usuarios.models.dto;

import lombok.Data;

@Data
public class RegistroRequest {
    private String nombre;
    private String apellido;
    private String correo;
    private String contrasena;
    private String rut;
}