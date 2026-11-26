import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { NotificacaoService } from '../../core/notificacao.service';
import { hojeIso, statusPt } from '../../core/util';
import { Aluno, MatriculaRequest, StatusMatricula, Turma } from '../../models/models';
import { AlunoService } from '../../services/aluno.service';
import { MatriculaService } from '../../services/matricula.service';
import { TurmaService } from '../../services/turma.service';

@Component({
  selector: 'app-matricula-form',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="topo">
      <h2>{{ id ? 'Editar matrícula' : 'Nova matrícula' }}</h2>
    </div>

    <div class="card">
      <form class="form-grid" [formGroup]="form" (ngSubmit)="salvar()">
        <div class="campo">
          <label>Aluno *</label>
          <select formControlName="alunoId">
            <option [ngValue]="null" disabled>Selecione o aluno</option>
            @for (a of alunos(); track a.id) {
              <option [ngValue]="a.id">{{ a.nome }}</option>
            }
          </select>
          @if (invalido('alunoId')) { <small class="erro-campo">Selecione o aluno.</small> }
        </div>

        <div class="campo">
          <label>Turma *</label>
          <select formControlName="turmaId">
            <option [ngValue]="null" disabled>Selecione a turma</option>
            @for (t of turmas(); track t.id) {
              <option [ngValue]="t.id">{{ t.nome }} ({{ t.vagasDisponiveis }} vagas livres)</option>
            }
          </select>
          @if (invalido('turmaId')) { <small class="erro-campo">Selecione a turma.</small> }
        </div>

        <div class="campo">
          <label>Data da matrícula *</label>
          <input type="date" formControlName="dataMatricula" />
          @if (invalido('dataMatricula')) { <small class="erro-campo">Informe a data.</small> }
        </div>

        @if (id) {
          <div class="campo">
            <label>Status</label>
            <select formControlName="status">
              @for (s of statusLista; track s) {
                <option [value]="s">{{ statusPt(s) }}</option>
              }
            </select>
          </div>
        }

        <div class="linha-botoes">
          <button class="btn btn-primario" type="submit" [disabled]="salvando()">
            {{ salvando() ? 'Salvando...' : 'Salvar' }}
          </button>
          <a class="btn" routerLink="/matriculas">Cancelar</a>
        </div>
      </form>
    </div>
  `,
})
export class MatriculaFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private matriculaService = inject(MatriculaService);
  private alunoService = inject(AlunoService);
  private turmaService = inject(TurmaService);
  private notificacao = inject(NotificacaoService);

  statusPt = statusPt;
  statusLista: StatusMatricula[] = ['ATIVA', 'CANCELADA', 'CONCLUIDA'];

  id: number | null = null;
  alunos = signal<Aluno[]>([]);
  turmas = signal<Turma[]>([]);
  salvando = signal(false);

  form = this.fb.nonNullable.group({
    alunoId: [null as number | null, Validators.required],
    turmaId: [null as number | null, Validators.required],
    dataMatricula: [hojeIso(), Validators.required],
    status: ['ATIVA' as StatusMatricula],
  });

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.id = idParam ? Number(idParam) : null;

    // As listas dos selects vêm da API (relacionamento 1:N)
    forkJoin({ alunos: this.alunoService.listar(), turmas: this.turmaService.listar() }).subscribe({
      next: ({ alunos, turmas }) => {
        this.alunos.set(alunos);
        this.turmas.set(turmas);
        if (this.id) this.carregarMatricula(this.id);
      },
    });
  }

  private carregarMatricula(id: number) {
    this.matriculaService.buscarPorId(id).subscribe({
      next: (m) =>
        this.form.patchValue({
          alunoId: m.alunoId,
          turmaId: m.turmaId,
          dataMatricula: m.dataMatricula,
          status: m.status,
        }),
      error: () => this.router.navigate(['/matriculas']),
    });
  }

  invalido(campo: 'alunoId' | 'turmaId' | 'dataMatricula'): boolean {
    const c = this.form.controls[campo];
    return c.invalid && c.touched;
  }

  salvar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const dados: MatriculaRequest = {
      alunoId: v.alunoId as number,
      turmaId: v.turmaId as number,
      dataMatricula: v.dataMatricula,
      ...(this.id ? { status: v.status } : {}),
    };

    this.salvando.set(true);
    const requisicao = this.id
      ? this.matriculaService.atualizar(this.id, dados)
      : this.matriculaService.criar(dados);

    requisicao.subscribe({
      next: () => {
        this.notificacao.sucesso(this.id ? 'Matrícula atualizada com sucesso.' : 'Matrícula cadastrada com sucesso.');
        this.router.navigate(['/matriculas']);
      },
      error: () => this.salvando.set(false),
    });
  }
}
