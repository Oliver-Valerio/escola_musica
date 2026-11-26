package br.edu.escola.musica.service;

import br.edu.escola.musica.dto.MatriculaRequest;
import br.edu.escola.musica.dto.MatriculaResponse;
import br.edu.escola.musica.exception.ConflitoException;
import br.edu.escola.musica.exception.RecursoNaoEncontradoException;
import br.edu.escola.musica.exception.RegraNegocioException;
import br.edu.escola.musica.model.Aluno;
import br.edu.escola.musica.model.Matricula;
import br.edu.escola.musica.model.StatusMatricula;
import br.edu.escola.musica.model.Turma;
import br.edu.escola.musica.repository.AlunoRepository;
import br.edu.escola.musica.repository.MatriculaRepository;
import br.edu.escola.musica.repository.TurmaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;

@Service
public class MatriculaService {

    private final MatriculaRepository matriculaRepository;
    private final AlunoRepository alunoRepository;
    private final TurmaRepository turmaRepository;

    public MatriculaService(MatriculaRepository matriculaRepository, AlunoRepository alunoRepository,
                            TurmaRepository turmaRepository) {
        this.matriculaRepository = matriculaRepository;
        this.alunoRepository = alunoRepository;
        this.turmaRepository = turmaRepository;
    }

    // GET /matriculas?aluno=&instrumento=&dataInicio=&dataFim=
    @Transactional(readOnly = true)
    public List<MatriculaResponse> buscar(String aluno, String instrumento, LocalDate inicio, LocalDate fim) {
        if (inicio != null && fim != null && fim.isBefore(inicio)) {
            throw new RegraNegocioException("A data final não pode ser anterior à data inicial");
        }
        return matriculaRepository.buscar(vazioParaNulo(aluno), vazioParaNulo(instrumento), inicio, fim)
                .stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public MatriculaResponse buscarPorId(Long id) {
        return toResponse(buscarEntidade(id));
    }

    @Transactional
    public MatriculaResponse criar(MatriculaRequest req) {
        Aluno aluno = buscarAluno(req.alunoId());
        Turma turma = buscarTurma(req.turmaId());
        StatusMatricula status = req.status() != null ? req.status() : StatusMatricula.ATIVA;
        if (status == StatusMatricula.ATIVA) {
            validarNovaMatriculaAtiva(aluno, turma);
        }
        Matricula m = new Matricula();
        m.setAluno(aluno);
        m.setTurma(turma);
        m.setDataMatricula(req.dataMatricula());
        m.setStatus(status);
        return toResponse(matriculaRepository.save(m));
    }

    @Transactional
    public MatriculaResponse atualizar(Long id, MatriculaRequest req) {
        Matricula m = buscarEntidade(id);
        Aluno aluno = buscarAluno(req.alunoId());
        Turma turma = buscarTurma(req.turmaId());
        StatusMatricula novoStatus = req.status() != null ? req.status() : m.getStatus();

        boolean eraAtiva = m.getStatus() == StatusMatricula.ATIVA;
        boolean mudouVinculo = !m.getAluno().getId().equals(aluno.getId())
                || !m.getTurma().getId().equals(turma.getId());

        if (novoStatus == StatusMatricula.ATIVA && (mudouVinculo || !eraAtiva)) {
            validarNovaMatriculaAtiva(aluno, turma);
        }

        m.setAluno(aluno);
        m.setTurma(turma);
        m.setDataMatricula(req.dataMatricula());
        m.setStatus(novoStatus);
        return toResponse(matriculaRepository.save(m));
    }

    @Transactional
    public void excluir(Long id) {
        matriculaRepository.delete(buscarEntidade(id));
    }

    // Regras: sem matrícula ativa duplicada e sem passar do limite de vagas
    private void validarNovaMatriculaAtiva(Aluno aluno, Turma turma) {
        if (matriculaRepository.existsByAlunoIdAndTurmaIdAndStatus(
                aluno.getId(), turma.getId(), StatusMatricula.ATIVA)) {
            throw new ConflitoException("O aluno já possui matrícula ativa nesta turma");
        }
        long ativas = matriculaRepository.countByTurmaIdAndStatus(turma.getId(), StatusMatricula.ATIVA);
        if (ativas >= turma.getVagas()) {
            throw new ConflitoException("A turma não possui vagas disponíveis");
        }
    }

    private Matricula buscarEntidade(Long id) {
        return matriculaRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Matrícula não encontrada"));
    }

    private Aluno buscarAluno(Long id) {
        return alunoRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Aluno não encontrado"));
    }

    private Turma buscarTurma(Long id) {
        return turmaRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Turma não encontrada"));
    }

    private String vazioParaNulo(String s) {
        return (s == null || s.isBlank()) ? null : s.trim();
    }

    private MatriculaResponse toResponse(Matricula m) {
        return new MatriculaResponse(m.getId(),
                m.getAluno().getId(), m.getAluno().getNome(),
                m.getTurma().getId(), m.getTurma().getNome(), m.getTurma().getInstrumento(),
                m.getDataMatricula(), m.getStatus());
    }
}
