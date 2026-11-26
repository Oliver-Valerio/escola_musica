package br.edu.escola.musica.dto;

import br.edu.escola.musica.model.NivelTurma;
import java.time.DayOfWeek;
import java.time.LocalTime;

public record TurmaResponse(Long id, String nome, String instrumento, NivelTurma nivel,
                            DayOfWeek diaSemana, LocalTime horario, int vagas, int vagasDisponiveis,
                            Long professorId, String professorNome) {}
