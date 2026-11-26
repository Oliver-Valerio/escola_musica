import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { diaPt, horaCurta, nivelPt } from '../../core/util';
import { Aluno, Turma } from '../../models/models';
import { TurmaService } from '../../services/turma.service';

// Consulta com filtro no path: GET /turmas/{id}/alunos
@Component({
  selector: 'app-turma-alunos',
  imports: [RouterLink, DatePipe],
  template: `
    @if (turma(); as t) {
      <div class="topo">
        <h2>Alunos da turma: {{ t.nome }}</h2>
        <a class="btn" routerLink="/turmas">Voltar</a>
      </div>

      <div class="card" style="margin-bottom: 16px">
        <strong>{{ t.instrumento }}</strong> · {{ nivelPt(t.nivel) }} · {{ diaPt(t.diaSemana) }}, {{ horaCurta(t.horario) }}
        · Prof. {{ t.professorNome }} · {{ t.vagasDisponiveis }} de {{ t.vagas }} vagas livres
      </div>
    }

    @if (carregando()) {
      <p>Carregando...</p>
    } @else if (alunos().length === 0) {
      <p class="vazio">Nenhum aluno matriculado nesta turma.</p>
    } @else {
      <table class="tabela">
        <thead>
          <tr><th>Nome</th><th>E-mail</th><th>Nascimento</th></tr>
        </thead>
        <tbody>
          @for (a of alunos(); track a.id) {
            <tr>
              <td>{{ a.nome }}</td>
              <td>{{ a.email }}</td>
              <td>{{ a.dataNascimento | date: 'dd/MM/yyyy' }}</td>
            </tr>
          }
        </tbody>
      </table>
    }
  `,
})
export class TurmaAlunosComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(TurmaService);

  diaPt = diaPt;
  nivelPt = nivelPt;
  horaCurta = horaCurta;
  turma = signal<Turma | null>(null);
  alunos = signal<Aluno[]>([]);
  carregando = signal(true);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.service.buscarPorId(id).subscribe({
      next: (t) => this.turma.set(t),
      error: () => this.router.navigate(['/turmas']),
    });

    this.service.listarAlunos(id).subscribe({
      next: (dados) => {
        this.alunos.set(dados);
        this.carregando.set(false);
      },
      error: () => this.carregando.set(false),
    });
  }
}
