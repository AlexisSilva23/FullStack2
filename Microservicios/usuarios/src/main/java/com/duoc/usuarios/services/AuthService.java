package com.duoc.usuarios.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.duoc.usuarios.models.dto.AuthResponse;
import com.duoc.usuarios.models.dto.LoginRequest;
import com.duoc.usuarios.models.dto.RegistroRequest;
import com.duoc.usuarios.models.entities.Usuario;
import com.duoc.usuarios.repository.UsuarioRepository;
import com.duoc.usuarios.security.JwtService;

@Service
public class AuthService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;

    // MÉTODO DE REGISTRO
    public boolean registrar(RegistroRequest request) {
        // Verificamos si el correo ya existe
        if (usuarioRepository.existsByCorreo(request.getCorreo())) {
            return false;
        }

        Usuario usuario = new Usuario();
        usuario.setNombre(request.getNombre());
        usuario.setApellido(request.getApellido());
        usuario.setCorreo(request.getCorreo());
        // Encriptamos la contraseña antes de guardarla
        usuario.setContrasena(passwordEncoder.encode(request.getContrasena()));
        usuario.setRut(request.getRut());
        // Rol por defecto para los que se registran desde la web
        usuario.setRol("ROLE_CLIENTE");

        usuarioRepository.save(usuario);
        return true;
    }

    // MÉTODO DE LOGIN
    public AuthResponse login(LoginRequest request) {
        // Buscamos por correo
        Usuario usuario = usuarioRepository.findByCorreo(request.getCorreo()).orElse(null);

        if (usuario == null || !passwordEncoder.matches(request.getContrasena(), usuario.getContrasena())) {
            return null; // Credenciales incorrectas
        }

        // Generamos el token incluyendo el correo y el rol
        String token = jwtService.generarToken(usuario.getCorreo(), usuario.getRol());
        return new AuthResponse(token, "Bearer", jwtService.getExpiracionSegundos());
    }
}