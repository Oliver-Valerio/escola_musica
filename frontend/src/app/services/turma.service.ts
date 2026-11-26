import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_URL } from '../core/api.config';
import { Aluno, Turma } from '../models/models';

@Injectable({ providedIn: 'root' })
export class TurmaService {
  private http = inject(HttpClient);
  private url = `${API_URL}/turmas`;

  listar() {
    return this.http.get<Turma[]>(this.url);
  }
  buscarPorId(id: number) {
    return this.http.get<Turma>(`${this.url}/${id}`);
  }
  // Consulta com filtro no path: GET /turmas/{id}/alunos
  listarAlunos(id: number) {
    return this.http.get<Aluno[]>(`${this.url}/${id}/alunos`);
  }
}