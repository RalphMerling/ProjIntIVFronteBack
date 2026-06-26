package com.turismo.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "guia")
@Getter
@Setter
@NoArgsConstructor
public class Guia {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nome;

    @Column(nullable = false, unique = true)
    private String email;

    private String cadastur;
    private String telefone;

    @Column(nullable = false)
    private String senha;

    private String cidade;
    private String precoPorDia;
    private Double avaliacao;
    private Integer totalAvaliacoes;
    private Integer anosExperiencia;

    @Column(length = 500)
    private String descricao;

    private String idiomas;
    private String especialidades;
}
