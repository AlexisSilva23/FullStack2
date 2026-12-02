package com.duoc.usuarios.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.duoc.usuarios.models.entities.Usuario;
import com.duoc.usuarios.models.request.ActualizarUsuario;
import com.duoc.usuarios.models.request.AgregarUsuario;
import com.duoc.usuarios.repository.UsuarioRepository;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // Obtener todos los usuarios
    public List<Usuario> obtenerTodosLosUsuarios() {
        return usuarioRepository.findAll();
    }

    // Obtener usuario por ID
    public Usuario obtenerUsuarioPorId(int idUsuario) {
        Usuario usuario = usuarioRepository.findById(idUsuario).orElse(null);
        if (usuario == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado");
        }
        return usuario;
    }

    // Agregar usuario
    public Usuario agregarUsuario(AgregarUsuario nuevoUsuario) {
        Usuario usuario = new Usuario();
        usuario.setNombre(nuevoUsuario.getNombre());
        usuario.setApellido(nuevoUsuario.getApellido());
        usuario.setCorreo(nuevoUsuario.getCorreo());
        usuario.setContrasena(passwordEncoder.encode(nuevoUsuario.getContrasena()));
        usuario.setRut(nuevoUsuario.getRut());
        usuario.setRol("ROLE_CLIENTE");
        return usuarioRepository.save(usuario);
    }

    // Actualizar usuario
    public Usuario actualizarUsuario(ActualizarUsuario nuevoUsuario) {
        Usuario usuarioExistente = usuarioRepository.findById(nuevoUsuario.getIdUsuario()).orElse(null);
        if (usuarioExistente == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado");
        }
        usuarioExistente.setNombre(nuevoUsuario.getNombre());
        usuarioExistente.setApellido(nuevoUsuario.getApellido());
        usuarioExistente.setCorreo(nuevoUsuario.getCorreo());
        usuarioExistente.setContrasena(passwordEncoder.encode(nuevoUsuario.getContrasena()));
        usuarioExistente.setRut(nuevoUsuario.getRut());
        return usuarioRepository.save(usuarioExistente);
    }

    // Eliminar usuario
    public String eliminarUsuario(int idUsuario) {
        if (usuarioRepository.existsById(idUsuario)) {
            usuarioRepository.deleteById(idUsuario);
            return "Usuario eliminado correctamente";
        } else {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado");
        }
    }
}
