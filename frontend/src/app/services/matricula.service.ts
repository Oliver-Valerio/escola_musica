import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_URL } from '../core/api.config';
import { FiltroMatricula, Matricula, MatriculaRequest } from '../models/models';

@Injectable({ providedIn: 'root' })
export class MatriculaService {
  private http = inject(HttpClient);
  private url = `${API_URL}/matriculas`;

  // Consulta com múltiplos parâmetros: GET /matriculas?aluno=&instrumento=&dataInicio=&dataFim=
  listar(filtro: FiltroMatricula = {}) {
    let params = new HttpParams();
    Object.entries(filtro).forEach(([chave, valor]) => {
      if (valor) params = params.set(chave, valor);
    });
    return this.http.get<Matricula[]>(this.url, { params });
  }
  buscarPorId(id: number) {
    return this.http.get<Matricula>(`${this.url}/${id}`);
  }
  criar(dados: MatriculaRequest) {
    return this.http.post<Matricula>(this.url, dados);
  }
  atualizar(id: number, dados: MatriculaRequest) {
    return this.http.put<Matricula>(`${this.url}/${id}`, dados);
  }
  excluir(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}