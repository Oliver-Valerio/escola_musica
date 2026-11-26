import { Component, inject } from '@angular/core';
import { NotificacaoService } from '../core/notificacao.service';

@Component({
  selector: 'app-toast',
  template: `
    @if (notificacao.aviso(); as aviso) {
      <div class="toast" [class.erro]="aviso.tipo === 'erro'" (click)="notificacao.fechar()">
        {{ aviso.texto }}
      </div>
    }
  `,
  styles: [`
    .toast { position: fixed; top: 16px; right: 16px; z-index: 100; max-width: 380px; padding: 12px 16px;
             border-radius: 8px; color: #fff; background: #2e7d32; box-shadow: 0 4px 16px rgba(0,0,0,.25); cursor: pointer; }
    .toast.erro { background: #c62828; }
  `],
})
export class ToastComponent {
  notificacao = inject(NotificacaoService);
}
