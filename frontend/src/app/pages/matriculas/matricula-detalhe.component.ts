import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { statusPt } from '../../core/util';
import { Matricula } from '../../models/models';
import { MatriculaService } from '../../services/matricula.service';

@Component({
  selector: 'app-matricula-detalhe',
  imports: [RouterLink, DatePipe],
  template: `
    <div class="topo">
      <h2>Detalhes da matrícula</h2>
    </div>

    @if (matricula(); as m) {
      <div class="card">
        <dl class="detalhes">
          <dt>Código</dt><dd>{{ m.id }}</dd>
          <dt>Aluno</dt><dd>{{ m.alunoNome }}</dd>
          <dt>Turma</dt><dd><a [routerLink]="['/turmas', m.turmaId, 'alunos']">{{ m.turmaNome }}</a></dd>
          <dt>Instrumento</dt><dd>{{ m.instrumento }}</dd>
          <dt>Data da matrícula</dt><dd>{{ m.dataMatricula | date: 'dd/MM/yyyy' }}</dd>
          <dt>Status</dt><dd><span class="badge" [class]="'badge ' + m.status.toLowerCase()">{{ statusPt(m.status) }}</span></dd>
        </dl>
        <div class="linha-botoes">
          <a class="btn" routerLink="/matriculas">Voltar</a>
          @if (auth.isAdmin) {
            <a class="btn btn-primario" [routerLink]="['/matriculas', m.id, 'editar']">Editar</a>
          }
        </div>
      </div>
    } @else {
      <p>Carregando...</p>
    }
  `,
})
export class MatriculaDetalheComponent implements OnInit {
  auth = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(MatriculaService);

  statusPt = statusPt;
  matricula = signal<Matricula | null>(null);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.buscarPorId(id).subscribe({
      next: (m) => this.matricula.set(m),
      error: () => this.router.navigate(['/matriculas']),
    });
  }
}
