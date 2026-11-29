package com.duoc.usuarios.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.duoc.usuarios.models.dto.AuthResponse;
import com.duoc.usuarios.models.dto.LoginRequest;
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

    public AuthResponse login(LoginRequest request) {
        // Buscamos por correo (que es el username)
        Usuario usuario = usuarioRepository.findByCorreo(request.getUsername()).orElse(null);

        if (usuario == null || !passwordEncoder.matches(request.getPassword(), usuario.getContrasena())) {
            return null; // Credenciales inválidas
        }

        // Generamos token incluyendo el ROL
        String token = jwtService.generarToken(usuario.getCorreo(), usuario.getRol());
        return new AuthResponse(token, "Bearer", jwtService.getExpiracionSegundos());
    }
}