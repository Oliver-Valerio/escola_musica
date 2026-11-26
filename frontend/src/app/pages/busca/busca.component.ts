import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { statusPt } from '../../core/util';
import { Matricula } from '../../models/models';
import { MatriculaService } from '../../services/matricula.service';
import { TurmaService } from '../../services/turma.service';

function periodoValido(grupo: AbstractControl): ValidationErrors | null {
  const inicio = grupo.get('dataInicio')?.value as string;
  const fim = grupo.get('dataFim')?.value as string;
  return inicio && fim && fim < inicio ? { periodoInvalido: true } : null;
}

// Consulta com múltiplos parâmetros: GET /matriculas?aluno=&instrumento=&dataInicio=&dataFim=
@Component({
  selector: 'app-busca',
  imports: [ReactiveFormsModule, RouterLink, DatePipe],
  template: `
    <div class="topo"><h2>Buscar matrículas</h2></div>

    <form class="card" [formGroup]="form" (ngSubmit)="buscar()" style="margin-bottom: 16px">
      <div class="filtros">
        <div class="campo">
          <label>Aluno</label>
          <input formControlName="aluno" placeholder="Parte do nome" />
        </div>
        <div class="campo">
          <label>Instrumento</label>
          <select formControlName="instrumento">
            <option value="">Todos</option>
            @for (i of instrumentos(); track i) {
              <option [value]="i">{{ i }}</option>
            }
          </select>
        </div>
        <div class="campo">
          <label>Data inicial</label>
          <input type="date" formControlName="dataInicio" />
        </div>
        <div class="campo">
          <label>Data final</label>
          <input type="date" formControlName="dataFim" />
        </div>
      </div>

      @if (form.hasError('periodoInvalido')) {
        <p class="erro-campo">A data final não pode ser anterior à data inicial.</p>
      }

      <div class="linha-botoes">
        <button class="btn btn-primario" type="submit" [disabled]="buscando()">
          {{ buscando() ? 'Buscando...' : 'Buscar' }}
        </button>
        <button class="btn" type="button" (click)="limpar()">Limpar</button>
      </div>
    </form>

    @if (resultados(); as lista) {
      @if (lista.length === 0) {
        <p class="vazio">Nenhuma matrícula encontrada com esses filtros.</p>
      } @else {
        <p>{{ lista.length }} resultado(s) encontrado(s).</p>
        <table class="tabela">
          <thead>
            <tr><th>Aluno</th><th>Turma</th><th>Instrumento</th><th>Data</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            @for (m of lista; track m.id) {
              <tr>
                <td>{{ m.alunoNome }}</td>
                <td>{{ m.turmaNome }}</td>
                <td>{{ m.instrumento }}</td>
                <td>{{ m.dataMatricula | date: 'dd/MM/yyyy' }}</td>
                <td><span class="badge" [class]="'badge ' + m.status.toLowerCase()">{{ statusPt(m.status) }}</span></td>
                <td><a class="btn btn-pequeno" [routerLink]="['/matriculas', m.id]">Detalhes</a></td>
              </tr>
            }
          </tbody>
        </table>
      }
    }
  `,
})
export class BuscaComponent implements OnInit {
  private fb = inject(FormBuilder);
  private matriculaService = inject(MatriculaService);
  private turmaService = inject(TurmaService);

  statusPt = statusPt;
  instrumentos = signal<string[]>([]);
  resultados = signal<Matricula[] | null>(null);
  buscando = signal(false);

  form = this.fb.nonNullable.group(
    { aluno: [''], instrumento: [''], dataInicio: [''], dataFim: [''] },
    { validators: periodoValido }
  );

  ngOnInit() {
    // As opções do select vêm das turmas cadastradas na API
    this.turmaService.listar().subscribe({
      next: (turmas) =>
        this.instrumentos.set([...new Set(turmas.map((t) => t.instrumento))].sort()),
    });
  }

  buscar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.buscando.set(true);
    this.matriculaService.listar(this.form.getRawValue()).subscribe({
      next: (dados) => {
        this.resultados.set(dados);
        this.buscando.set(false);
      },
      error: () => this.buscando.set(false),
    });
  }

  limpar() {
    this.form.reset();
    this.resultados.set(null);
  }
}
