package br.edu.escola.musica.dto;

import java.time.LocalDate;

public record AlunoResponse(Long id, String nome, String email, LocalDate dataNascimento) {}
