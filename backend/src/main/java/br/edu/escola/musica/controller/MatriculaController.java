package br.edu.escola.musica.controller;

import br.edu.escola.musica.dto.MatriculaRequest;
import br.edu.escola.musica.dto.MatriculaResponse;
import br.edu.escola.musica.service.MatriculaService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/matriculas")
public class MatriculaController {

    private final MatriculaService service;

    public MatriculaController(MatriculaService service) {
        this.service = service;
    }

    // Lista tudo ou filtra: GET /matriculas?aluno=ana&instrumento=violão&dataInicio=2026-01-01&dataFim=2026-12-31
    @GetMapping
    public List<MatriculaResponse> buscar(
            @RequestParam(name = "aluno", required = false) String aluno,
            @RequestParam(name = "instrumento", required = false) String instrumento,
            @RequestParam(name = "dataInicio", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataInicio,
            @RequestParam(name = "dataFim", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataFim) {
        return service.buscar(aluno, instrumento, dataInicio, dataFim);
    }

    @GetMapping("/{id}")
    public MatriculaResponse buscarPorId(@PathVariable Long id) {
        return service.buscarPorId(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MatriculaResponse criar(@Valid @RequestBody MatriculaRequest req) {
        return service.criar(req);
    }

    @PutMapping("/{id}")
    public MatriculaResponse atualizar(@PathVariable Long id, @Valid @RequestBody MatriculaRequest req) {
        return service.atualizar(id, req);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        service.excluir(id);
    }
}
