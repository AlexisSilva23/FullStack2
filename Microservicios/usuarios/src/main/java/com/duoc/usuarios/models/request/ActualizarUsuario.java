package com.duoc.usuarios.models.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ActualizarUsuario {

    @NotBlank
    private int idUsuario;

    @NotBlank
    private String nombre;

    @NotBlank
    private String apellido;

    @NotBlank
    private String correo;

    @NotBlank
    private String contrasena;

    @NotBlank
    private String rut;
}
