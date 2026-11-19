package com.duoc.usuarios.controller;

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

import com.duoc.usuarios.models.entities.Usuario;
import com.duoc.usuarios.models.request.ActualizarUsuario;
import com.duoc.usuarios.models.request.AgregarUsuario;
import com.duoc.usuarios.services.UsuarioService;

@RequestMapping("/usuarios")
@RestController
public class UsuariosController {

    @Autowired
    private UsuarioService usuarioService;

    @GetMapping("")
    public List<Usuario> obtenerTodosLosUsuarios() {
        return usuarioService.obtenerTodosLosUsuarios();
    }

    @GetMapping("/{idUsuario}")
    public Usuario obtenerUsuarioPorId(@PathVariable int idUsuario) {
        return usuarioService.obtenerUsuarioPorId(idUsuario);
    }

    @PostMapping("")
    public Usuario agregarUsuario(@RequestBody AgregarUsuario nuevoUsuario) {
        return usuarioService.agregarUsuario(nuevoUsuario);
    }

    @PutMapping("")
    public Usuario actualizarUsuario(@RequestBody ActualizarUsuario nuevoUsuario) {
        return usuarioService.actualizarUsuario(nuevoUsuario);
    }

    @DeleteMapping("/{idUsuario}")
    public void eliminarUsuario(@PathVariable int idUsuario) {
        usuarioService.eliminarUsuario(idUsuario);
    }
}
