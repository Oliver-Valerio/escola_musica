import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header>
      <strong>🎵 Escola de Música</strong>
      <nav>
        <a routerLink="/matriculas" routerLinkActive="ativo">Matrículas</a>
        <a routerLink="/turmas" routerLinkActive="ativo">Turmas</a>
        <a routerLink="/busca" routerLinkActive="ativo">Busca</a>
      </nav>
      <div class="direita">
        <span>{{ auth.isAdmin ? 'Administrador' : 'Usuário comum' }}</span>
        <button (click)="auth.logout()">Sair</button>
      </div>
    </header>
    <main>
      <router-outlet />
    </main>
  `,
  styles: [`
    header { display: flex; align-items: center; gap: 24px; padding: 12px 24px; background: #4f46e5; color: #fff; }
    nav { display: flex; gap: 16px; flex: 1; }
    nav a { color: #fff; text-decoration: none; padding: 6px 10px; border-radius: 6px; }
    nav a.ativo { background: rgba(255,255,255,.25); }
    .direita { display: flex; align-items: center; gap: 12px; }
    .direita button { padding: 6px 12px; border: 0; border-radius: 6px; cursor: pointer; }
    main { padding: 24px; max-width: 1000px; margin: 0 auto; }
  `],
})
export class LayoutComponent {
  auth = inject(AuthService);
}