import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { diaPt, horaCurta, nivelPt } from '../../core/util';
import { Turma } from '../../models/models';
import { TurmaService } from '../../services/turma.service';

@Component({
  selector: 'app-turma-lista',
  imports: [RouterLink],
  template: `
    <div class="topo"><h2>Turmas</h2></div>

    @if (carregando()) {
      <p>Carregando...</p>
    } @else if (turmas().length === 0) {
      <p class="vazio">Nenhuma turma cadastrada.</p>
    } @else {
      <table class="tabela">
        <thead>
          <tr>
            <th>Turma</th><th>Instrumento</th><th>Nível</th><th>Dia e horário</th>
            <th>Professor</th><th>Vagas livres</th><th>Ações</th>
          </tr>
        </thead>
        <tbody>
          @for (t of turmas(); track t.id) {
            <tr>
              <td>{{ t.nome }}</td>
              <td>{{ t.instrumento }}</td>
              <td>{{ nivelPt(t.nivel) }}</td>
              <td>{{ diaPt(t.diaSemana) }}, {{ horaCurta(t.horario) }}</td>
              <td>{{ t.professorNome }}</td>
              <td>{{ t.vagasDisponiveis }} de {{ t.vagas }}</td>
              <td><a class="btn btn-pequeno btn-primario" [routerLink]="['/turmas', t.id, 'alunos']">Ver alunos</a></td>
            </tr>
          }
        </tbody>
      </table>
    }
  `,
})
export class TurmaListaComponent implements OnInit {
  private service = inject(TurmaService);

  diaPt = diaPt;
  nivelPt = nivelPt;
  horaCurta = horaCurta;
  turmas = signal<Turma[]>([]);
  carregando = signal(true);

  ngOnInit() {
    this.service.listar().subscribe({
      next: (dados) => {
        this.turmas.set(dados);
        this.carregando.set(false);
      },
      error: () => this.carregando.set(false),
    });
  }
}
