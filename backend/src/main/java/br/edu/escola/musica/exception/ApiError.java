package br.edu.escola.musica.exception;

import java.time.LocalDateTime;
import java.util.List;

public record ApiError(int status, String mensagem, List<String> detalhes, LocalDateTime timestamp) {}
