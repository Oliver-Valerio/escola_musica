package br.edu.escola.musica.dto;

import jakarta.validation.constraints.NotBlank;

public record LoginRequest(
        @NotBlank(message = "O usuário é obrigatório") String username,
        @NotBlank(message = "A senha é obrigatória") String senha) {}
