package br.edu.escola.musica.repository;

import br.edu.escola.musica.model.Matricula;
import br.edu.escola.musica.model.StatusMatricula;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDate;
import java.util.List;

public interface MatriculaRepository extends JpaRepository<Matricula, Long> {
    boolean existsByAlunoIdAndTurmaIdAndStatus(Long alunoId, Long turmaId, StatusMatricula status);
    long countByTurmaIdAndStatus(Long turmaId, StatusMatricula status);
    boolean existsByTurmaIdAndStatus(Long turmaId, StatusMatricula status);
    boolean existsByAlunoId(Long alunoId);

    // Usada em GET /matriculas?aluno=&instrumento=&dataInicio=&dataFim=
    @Query("""
        SELECT m FROM Matricula m
        WHERE (:aluno IS NULL OR LOWER(m.aluno.nome) LIKE LOWER(CONCAT('%', :aluno, '%')))
          AND (:instrumento IS NULL OR LOWER(m.turma.instrumento) = LOWER(:instrumento))
          AND (:inicio IS NULL OR m.dataMatricula >= :inicio)
          AND (:fim IS NULL OR m.dataMatricula <= :fim)
        ORDER BY m.id
        """)
    List<Matricula> buscar(@Param("aluno") String aluno,
                           @Param("instrumento") String instrumento,
                           @Param("inicio") LocalDate inicio,
                           @Param("fim") LocalDate fim);
}