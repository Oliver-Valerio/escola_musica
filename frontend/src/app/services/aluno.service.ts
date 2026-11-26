import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_URL } from '../core/api.config';
import { Aluno } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AlunoService {
  private http = inject(HttpClient);
  private url = `${API_URL}/alunos`;

  listar() {
    return this.http.get<Aluno[]>(this.url);
  }
  buscarPorId(id: number) {
    return this.http.get<Aluno>(`${this.url}/${id}`);
  }
  criar(aluno: Aluno) {
    return this.http.post<Aluno>(this.url, aluno);
  }
  atualizar(id: number, aluno: Aluno) {
    return this.http.put<Aluno>(`${this.url}/${id}`, aluno);
  }
  excluir(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}