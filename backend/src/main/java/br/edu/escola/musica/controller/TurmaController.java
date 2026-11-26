package br.edu.escola.musica.controller;

import br.edu.escola.musica.dto.AlunoResponse;
import br.edu.escola.musica.dto.TurmaRequest;
import br.edu.escola.musica.dto.TurmaResponse;
import br.edu.escola.musica.service.TurmaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/turmas")
public class TurmaController {

    private final TurmaService service;

    public TurmaController(TurmaService service) {
        this.service = service;
    }

    @GetMapping
    public List<TurmaResponse> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    public TurmaResponse buscar(@PathVariable Long id) {
        return service.buscar(id);
    }

    // Consulta com filtro no path
    @GetMapping("/{id}/alunos")
    public List<AlunoResponse> listarAlunos(@PathVariable Long id) {
        return service.listarAlunos(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TurmaResponse criar(@Valid @RequestBody TurmaRequest req) {
        return service.criar(req);
    }

    @PutMapping("/{id}")
    public TurmaResponse atualizar(@PathVariable Long id, @Valid @RequestBody TurmaRequest req) {
        return service.atualizar(id, req);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        service.excluir(id);
    }
}
