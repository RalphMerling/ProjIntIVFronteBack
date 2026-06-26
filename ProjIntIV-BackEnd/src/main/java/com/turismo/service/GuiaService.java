package com.turismo.service;

import com.turismo.model.Guia;
import com.turismo.repository.GuiaRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class GuiaService {

    private final GuiaRepository repository;

    public GuiaService(GuiaRepository repository) {
        this.repository = repository;
    }

    public Guia cadastrar(Guia guia) {
        if (repository.existsByEmail(guia.getEmail())) {
            throw new IllegalArgumentException("Email já cadastrado.");
        }
        return repository.save(guia);
    }

    public List<Guia> listarPorCidade(String cidade) {
        return repository.findByCidadeIgnoreCase(cidade);
    }

    public List<Guia> listarTodos() {
        return repository.findAll();
    }

    public Optional<Guia> login(String email, String senha) {
        return repository.findByEmail(email)
                .filter(g -> g.getSenha().equals(senha));
    }
}
