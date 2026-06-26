package com.turismo.repository;

import com.turismo.model.Guia;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface GuiaRepository extends JpaRepository<Guia, Long> {
    List<Guia> findByCidadeIgnoreCase(String cidade);
    Optional<Guia> findByEmail(String email);
    boolean existsByEmail(String email);
}
