package br.edu.escola.musica.service;

import br.edu.escola.musica.dto.AlunoResponse;
import br.edu.escola.musica.dto.TurmaRequest;
import br.edu.escola.musica.dto.TurmaResponse;
import br.edu.escola.musica.exception.ConflitoException;
import br.edu.escola.musica.exception.RecursoNaoEncontradoException;
import br.edu.escola.musica.model.Professor;
import br.edu.escola.musica.model.StatusMatricula;
import br.edu.escola.musica.model.Turma;
import br.edu.escola.musica.repository.AlunoRepository;
import br.edu.escola.musica.repository.MatriculaRepository;
import br.edu.escola.musica.repository.ProfessorRepository;
import br.edu.escola.musica.repository.TurmaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class TurmaService {

    private final TurmaRepository turmaRepository;
    private final ProfessorRepository professorRepository;
    private final MatriculaRepository matriculaRepository;
    private final AlunoRepository alunoRepository;

    public TurmaService(TurmaRepository turmaRepository, ProfessorRepository professorRepository,
                        MatriculaRepository matriculaRepository, AlunoRepository alunoRepository) {
        this.turmaRepository = turmaRepository;
        this.professorRepository = professorRepository;
        this.matriculaRepository = matriculaRepository;
        this.alunoRepository = alunoRepository;
    }

    @Transactional(readOnly = true)
    public List<TurmaResponse> listar() {
        return turmaRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public TurmaResponse buscar(Long id) {
        return toResponse(buscarEntidade(id));
    }

    // GET /turmas/{id}/alunos
    @Transactional(readOnly = true)
    public List<AlunoResponse> listarAlunos(Long id) {
        buscarEntidade(id);
        return alunoRepository.findAlunosDaTurma(id, StatusMatricula.ATIVA)
                .stream().map(AlunoService::toResponse).toList();
    }

    @Transactional
    public TurmaResponse criar(TurmaRequest req) {
        Turma t = new Turma();
        preencher(t, req);
        return toResponse(turmaRepository.save(t));
    }

    @Transactional
    public TurmaResponse atualizar(Long id, TurmaRequest req) {
        Turma t = buscarEntidade(id);
        long ativas = matriculaRepository.countByTurmaIdAndStatus(id, StatusMatricula.ATIVA);
        if (req.vagas() < ativas) {
            throw new ConflitoException("As vagas não podem ser menores que o número de alunos matriculados ("
                    + ativas + ")");
        }
        preencher(t, req);
        return toResponse(turmaRepository.save(t));
    }

    @Transactional
    public void excluir(Long id) {
        Turma t = buscarEntidade(id);
        if (matriculaRepository.existsByTurmaIdAndStatus(id, StatusMatricula.ATIVA)) {
            throw new ConflitoException("Não é possível excluir: a turma possui matrículas ativas");
        }
        turmaRepository.delete(t);
    }

    private Turma buscarEntidade(Long id) {
        return turmaRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Turma não encontrada"));
    }

    private void preencher(Turma t, TurmaRequest req) {
        Professor professor = professorRepository.findById(req.professorId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Professor não encontrado"));
        t.setNome(req.nome());
        t.setInstrumento(req.instrumento());
        t.setNivel(req.nivel());
        t.setDiaSemana(req.diaSemana());
        t.setHorario(req.horario());
        t.setVagas(req.vagas());
        t.setProfessor(professor);
    }

    private TurmaResponse toResponse(Turma t) {
        long ativas = matriculaRepository.countByTurmaIdAndStatus(t.getId(), StatusMatricula.ATIVA);
        return new TurmaResponse(t.getId(), t.getNome(), t.getInstrumento(), t.getNivel(),
                t.getDiaSemana(), t.getHorario(), t.getVagas(), (int) (t.getVagas() - ativas),
                t.getProfessor().getId(), t.getProfessor().getNome());
    }
}
