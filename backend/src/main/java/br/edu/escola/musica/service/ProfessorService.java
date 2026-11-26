package br.edu.escola.musica.service;

import br.edu.escola.musica.dto.ProfessorRequest;
import br.edu.escola.musica.dto.ProfessorResponse;
import br.edu.escola.musica.exception.ConflitoException;
import br.edu.escola.musica.exception.RecursoNaoEncontradoException;
import br.edu.escola.musica.model.Professor;
import br.edu.escola.musica.repository.ProfessorRepository;
import br.edu.escola.musica.repository.TurmaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class ProfessorService {

    private final ProfessorRepository professorRepository;
    private final TurmaRepository turmaRepository;

    public ProfessorService(ProfessorRepository professorRepository, TurmaRepository turmaRepository) {
        this.professorRepository = professorRepository;
        this.turmaRepository = turmaRepository;
    }

    @Transactional(readOnly = true)
    public List<ProfessorResponse> listar() {
        return professorRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public ProfessorResponse buscar(Long id) {
        return toResponse(buscarEntidade(id));
    }

    @Transactional
    public ProfessorResponse criar(ProfessorRequest req) {
        if (professorRepository.existsByEmail(req.email())) {
            throw new ConflitoException("Já existe um professor com este e-mail");
        }
        Professor p = new Professor();
        preencher(p, req);
        return toResponse(professorRepository.save(p));
    }

    @Transactional
    public ProfessorResponse atualizar(Long id, ProfessorRequest req) {
        Professor p = buscarEntidade(id);
        if (professorRepository.existsByEmailAndIdNot(req.email(), id)) {
            throw new ConflitoException("Já existe um professor com este e-mail");
        }
        preencher(p, req);
        return toResponse(professorRepository.save(p));
    }

    @Transactional
    public void excluir(Long id) {
        Professor p = buscarEntidade(id);
        if (turmaRepository.existsByProfessorId(id)) {
            throw new ConflitoException("Não é possível excluir: o professor possui turmas");
        }
        professorRepository.delete(p);
    }

    private Professor buscarEntidade(Long id) {
        return professorRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Professor não encontrado"));
    }

    private void preencher(Professor p, ProfessorRequest req) {
        p.setNome(req.nome());
        p.setEmail(req.email());
        p.setEspecialidade(req.especialidade());
    }

    private ProfessorResponse toResponse(Professor p) {
        return new ProfessorResponse(p.getId(), p.getNome(), p.getEmail(), p.getEspecialidade());
    }
}
