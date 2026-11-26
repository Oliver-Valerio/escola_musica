package br.edu.escola.musica.repository;

import br.edu.escola.musica.model.Aluno;
import br.edu.escola.musica.model.StatusMatricula;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface AlunoRepository extends JpaRepository<Aluno, Long> {
    boolean existsByEmail(String email);
    boolean existsByEmailAndIdNot(String email, Long id);

    // Usada em GET /turmas/{id}/alunos
    @Query("SELECT m.aluno FROM Matricula m WHERE m.turma.id = :turmaId AND m.status = :status ORDER BY m.aluno.nome")
    List<Aluno> findAlunosDaTurma(@Param("turmaId") Long turmaId, @Param("status") StatusMatricula status);
}