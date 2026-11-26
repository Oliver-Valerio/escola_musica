import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { mensagemDeErro } from './erros';
import { NotificacaoService } from './notificacao.service';

// Mostra uma mensagem para qualquer erro da API (o login trata o próprio erro)
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notificacao = inject(NotificacaoService);
  return next(req).pipe(
    catchError((erro: HttpErrorResponse) => {
      if (!req.url.includes('/auth/login')) {
        notificacao.erro(mensagemDeErro(erro));
      }
      return throwError(() => erro);
    })
  );
};
