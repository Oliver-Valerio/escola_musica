import { Injectable, signal } from '@angular/core';

export interface Aviso {
  tipo: 'sucesso' | 'erro';
  texto: string;
}

@Injectable({ providedIn: 'root' })
export class NotificacaoService {
  readonly aviso = signal<Aviso | null>(null);
  private timer: ReturnType<typeof setTimeout> | undefined;

  sucesso(texto: string) {
    this.mostrar({ tipo: 'sucesso', texto });
  }

  erro(texto: string) {
    this.mostrar({ tipo: 'erro', texto });
  }

  fechar() {
    this.aviso.set(null);
  }

  private mostrar(aviso: Aviso) {
    clearTimeout(this.timer);
    this.aviso.set(aviso);
    this.timer = setTimeout(() => this.fechar(), 5000);
  }
}
