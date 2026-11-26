import { HttpErrorResponse } from '@angular/common/http';
import { ApiError } from '../models/models';

// Transforma qualquer erro HTTP numa mensagem clara para o usuário
export function mensagemDeErro(e: HttpErrorResponse): string {
  if (e.status === 0) return 'Não foi possível conectar à API. O backend está rodando?';
  if (e.status === 401) return 'Sessão expirada ou não autenticada. Faça login novamente.';
  if (e.status === 403) return 'Você não tem permissão para realizar esta ação.';

  const api = e.error as Partial<ApiError> | null;
  if (api && typeof api === 'object' && api.mensagem) {
    const detalhes = api.detalhes && api.detalhes.length ? ` (${api.detalhes.join('; ')})` : '';
    return `${api.mensagem}${detalhes}`;
  }
  if (e.status === 404) return 'Registro não encontrado.';
  if (e.status >= 500) return 'Erro interno no servidor. Tente novamente mais tarde.';
  return 'Não foi possível concluir a operação.';
}
