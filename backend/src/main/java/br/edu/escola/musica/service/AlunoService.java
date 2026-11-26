package br.edu.escola.musica.service;

import br.edu.escola.musica.dto.AlunoRequest;
import br.edu.escola.musica.dto.AlunoResponse;
import br.edu.escola.musica.exception.ConflitoException;
import br.edu.escola.musica.exception.RecursoNaoEncontradoException;
import br.edu.escola.musica.model.Aluno;
import br.edu.escola.musica.repository.AlunoRepository;
import br.edu.escola.musica.repository.MatriculaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class AlunoService {

    private final AlunoRepository alunoRepository;
    private final MatriculaRepository matriculaRepository;

    public AlunoService(AlunoRepository alunoRepository, MatriculaRepository matriculaRepository) {
        this.alunoRepository = alunoRepository;
        this.matriculaRepository = matriculaRepository;
    }

    @Transactional(readOnly = true)
    public List<AlunoResponse> listar() {
        return alunoRepository.findAll().stream().map(AlunoService::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public AlunoResponse buscar(Long id) {
        return toResponse(buscarEntidade(id));
    }

    @Transactional
    public AlunoResponse criar(AlunoRequest req) {
        if (alunoRepository.existsByEmail(req.email())) {
            throw new ConflitoException("Já existe um aluno com este e-mail");
        }
        Aluno a = new Aluno();
        preencher(a, req);
        return toResponse(alunoRepository.save(a));
    }

    @Transactional
    public AlunoResponse atualizar(Long id, AlunoRequest req) {
        Aluno a = buscarEntidade(id);
        if (alunoRepository.existsByEmailAndIdNot(req.email(), id)) {
            throw new ConflitoException("Já existe um aluno com este e-mail");
        }
        preencher(a, req);
        return toResponse(alunoRepository.save(a));
    }

    @Transactional
    public void excluir(Long id) {
        Aluno a = buscarEntidade(id);
        if (matriculaRepository.existsByAlunoId(id)) {
            throw new ConflitoException("Não é possível excluir: o aluno possui matrículas");
        }
        alunoRepository.delete(a);
    }

    private Aluno buscarEntidade(Long id) {
        return alunoRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Aluno não encontrado"));
    }

    private void preencher(Aluno a, AlunoRequest req) {
        a.setNome(req.nome());
        a.setEmail(req.email());
        a.setDataNascimento(req.dataNascimento());
    }

    public static AlunoResponse toResponse(Aluno a) {
        return new AlunoResponse(a.getId(), a.getNome(), a.getEmail(), a.getDataNascimento());
    }
}
