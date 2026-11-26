import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  template: `
    <div class="caixa">
      <h1>🎵 Escola de Música</h1>
      <p>Entre para continuar</p>

      <form [formGroup]="form" (ngSubmit)="entrar()">
        <label>Usuário</label>
        <input formControlName="username" autocomplete="username" />
        @if (form.controls.username.touched && form.controls.username.invalid) {
          <small class="erro">Informe o usuário.</small>
        }

        <label>Senha</label>
        <input type="password" formControlName="senha" autocomplete="current-password" />
        @if (form.controls.senha.touched && form.controls.senha.invalid) {
          <small class="erro">Informe a senha.</small>
        }

        @if (erro()) {
          <div class="alerta">{{ erro() }}</div>
        }

        <button type="submit" [disabled]="carregando()">
          {{ carregando() ? 'Entrando...' : 'Entrar' }}
        </button>
      </form>
    </div>
  `,
  styles: [`
    :host { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #f1f3f9; }
    .caixa { background: #fff; padding: 32px; border-radius: 12px; width: 340px; box-shadow: 0 4px 20px rgba(0,0,0,.1); }
    h1 { margin: 0 0 4px; font-size: 24px; }
    p { margin: 0 0 20px; color: #666; }
    label { display: block; margin-top: 12px; font-weight: 600; }
    input { width: 100%; padding: 10px; margin-top: 4px; border: 1px solid #ccc; border-radius: 6px; box-sizing: border-box; }
    button { width: 100%; margin-top: 20px; padding: 12px; border: 0; border-radius: 6px; background: #4f46e5; color: #fff; font-size: 16px; cursor: pointer; }
    button:disabled { opacity: .6; }
    .erro { color: #c62828; }
    .alerta { margin-top: 12px; padding: 10px; background: #fdecea; color: #c62828; border-radius: 6px; }
  `],
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  erro = signal('');
  carregando = signal(false);

  form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    senha: ['', Validators.required],
  });

  entrar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.carregando.set(true);
    this.erro.set('');

    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => this.router.navigate(['/']),
      error: (e: HttpErrorResponse) => {
        this.carregando.set(false);
        if (e.status === 401 || e.status === 403) {
          this.erro.set('Usuário ou senha inválidos.');
        } else if (e.status === 0) {
          this.erro.set('Não foi possível conectar à API. O backend está rodando?');
        } else {
          this.erro.set('Erro ao entrar. Tente novamente.');
        }
      },
    });
  }
}