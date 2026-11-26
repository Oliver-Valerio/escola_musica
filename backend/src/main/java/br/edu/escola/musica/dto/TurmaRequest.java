package br.edu.escola.musica.dto;

import br.edu.escola.musica.model.NivelTurma;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.DayOfWeek;
import java.time.LocalTime;

public record TurmaRequest(
        @NotBlank(message = "O nome é obrigatório") String nome,
        @NotBlank(message = "O instrumento é obrigatório") String instrumento,
        @NotNull(message = "O nível é obrigatório") NivelTurma nivel,
        @NotNull(message = "O dia da semana é obrigatório") DayOfWeek diaSemana,
        @NotNull(message = "O horário é obrigatório") LocalTime horario,
        @Min(value = 1, message = "As vagas devem ser no mínimo 1") int vagas,
        @NotNull(message = "O professor é obrigatório") Long professorId) {}
