package com.turismo.controller;

import com.turismo.model.Usuario;
import com.turismo.service.UsuarioService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "*")
public class UsuarioController {

    private final UsuarioService service;

    public UsuarioController(UsuarioService service) {
        this.service = service;
    }

    @PostMapping("/cadastro")
    public ResponseEntity<?> cadastrar(@RequestBody Usuario usuario) {
        try {
            Usuario salvo = service.cadastrar(usuario);
            salvo.setSenha(null);
            return ResponseEntity.ok(salvo);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("erro", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String senha = body.get("senha");
        Optional<Usuario> usuario = service.login(email, senha);
        if (usuario.isPresent()) {
            Usuario u = usuario.get();
            u.setSenha(null);
            return ResponseEntity.ok(u);
        }
        return ResponseEntity.status(401).body(Map.of("erro", "Email ou senha incorretos."));
    }
}
