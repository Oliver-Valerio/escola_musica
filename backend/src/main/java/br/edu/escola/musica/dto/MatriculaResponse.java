package br.edu.escola.musica.dto;

import br.edu.escola.musica.model.StatusMatricula;
import java.time.LocalDate;

public record MatriculaResponse(Long id, Long alunoId, String alunoNome,
                                Long turmaId, String turmaNome, String instrumento,
                                LocalDate dataMatricula, StatusMatricula status) {}
