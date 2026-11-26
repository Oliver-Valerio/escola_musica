package br.edu.escola.musica.repository;

import br.edu.escola.musica.model.Turma;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TurmaRepository extends JpaRepository<Turma, Long> {
    boolean existsByProfessorId(Long professorId);
}