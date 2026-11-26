package br.edu.escola.musica.dto;

import br.edu.escola.musica.model.StatusMatricula;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public record MatriculaRequest(
        @NotNull(message = "O aluno é obrigatório") Long alunoId,
        @NotNull(message = "A turma é obrigatória") Long turmaId,
        @NotNull(message = "A data da matrícula é obrigatória") LocalDate dataMatricula,
        StatusMatricula status) {}
