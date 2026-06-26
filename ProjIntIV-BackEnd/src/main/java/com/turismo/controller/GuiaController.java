package com.turismo.controller;

import com.turismo.model.Guia;
import com.turismo.service.GuiaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/guias")
@CrossOrigin(origins = "*")
public class GuiaController {

    private final GuiaService service;

    public GuiaController(GuiaService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<Guia>> listar(@RequestParam(required = false) String cidade) {
        List<Guia> guias = (cidade != null && !cidade.isBlank())
                ? service.listarPorCidade(cidade)
                : service.listarTodos();
        guias.forEach(g -> g.setSenha(null));
        return ResponseEntity.ok(guias);
    }

    @PostMapping("/cadastro")
    public ResponseEntity<?> cadastrar(@RequestBody Guia guia) {
        try {
            Guia salvo = service.cadastrar(guia);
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
        Optional<Guia> guia = service.login(email, senha);
        if (guia.isPresent()) {
            Guia g = guia.get();
            g.setSenha(null);
            return ResponseEntity.ok(g);
        }
        return ResponseEntity.status(401).body(Map.of("erro", "Email ou senha incorretos."));
    }
}
