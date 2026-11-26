import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { NotificacaoService } from '../../core/notificacao.service';
import { statusPt } from '../../core/util';
import { Matricula } from '../../models/models';
import { MatriculaService } from '../../services/matricula.service';

@Component({
  selector: 'app-matricula-lista',
  imports: [RouterLink, DatePipe],
  template: `
    <div class="topo">
      <h2>Matrículas</h2>
      @if (auth.isAdmin) {
        <a class="btn btn-primario" routerLink="/matriculas/nova">+ Nova matrícula</a>
      }
    </div>

    @if (carregando()) {
      <p>Carregando...</p>
    } @else if (matriculas().length === 0) {
      <p class="vazio">Nenhuma matrícula cadastrada.</p>
    } @else {
      <table class="tabela">
        <thead>
          <tr>
            <th>Aluno</th><th>Turma</th><th>Instrumento</th><th>Data</th><th>Status</th><th>Ações</th>
          </tr>
        </thead>
        <tbody>
          @for (m of matriculas(); track m.id) {
            <tr>
              <td>{{ m.alunoNome }}</td>
              <td>{{ m.turmaNome }}</td>
              <td>{{ m.instrumento }}</td>
              <td>{{ m.dataMatricula | date: 'dd/MM/yyyy' }}</td>
              <td><span class="badge" [class]="'badge ' + m.status.toLowerCase()">{{ statusPt(m.status) }}</span></td>
              <td>
                <div class="acoes">
                  <a class="btn btn-pequeno" [routerLink]="['/matriculas', m.id]">Detalhes</a>
                  @if (auth.isAdmin) {
                    <a class="btn btn-pequeno" [routerLink]="['/matriculas', m.id, 'editar']">Editar</a>
                    <button class="btn btn-pequeno btn-perigo" (click)="paraExcluir.set(m)">Excluir</button>
                  }
                </div>
              </td>
            </tr>
          }
        </tbody>
      </table>
    }

    @if (paraExcluir(); as m) {
      <div class="modal-fundo">
        <div class="modal">
          <h3>Confirmar exclusão</h3>
          <p>Deseja realmente excluir a matrícula de <strong>{{ m.alunoNome }}</strong> em <strong>{{ m.turmaNome }}</strong>?</p>
          <div class="linha-botoes">
            <button class="btn btn-perigo" (click)="confirmarExclusao()">Sim, excluir</button>
            <button class="btn" (click)="paraExcluir.set(null)">Cancelar</button>
          </div>
        </div>
      </div>
    }
  `,
})
export class MatriculaListaComponent implements OnInit {
  auth = inject(AuthService);
  private service = inject(MatriculaService);
  private notificacao = inject(NotificacaoService);

  statusPt = statusPt;
  matriculas = signal<Matricula[]>([]);
  carregando = signal(true);
  paraExcluir = signal<Matricula | null>(null);

  ngOnInit() {
    this.carregar();
  }

  carregar() {
    this.carregando.set(true);
    this.service.listar().subscribe({
      next: (dados) => {
        this.matriculas.set(dados);
        this.carregando.set(false);
      },
      error: () => this.carregando.set(false),
    });
  }

  confirmarExclusao() {
    const m = this.paraExcluir();
    if (!m) return;
    this.service.excluir(m.id).subscribe({
      next: () => {
        this.notificacao.sucesso('Matrícula excluída com sucesso.');
        this.paraExcluir.set(null);
        this.carregar();
      },
      error: () => this.paraExcluir.set(null),
    });
  }
}
