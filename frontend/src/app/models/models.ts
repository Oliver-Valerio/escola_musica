export type Perfil = 'ADMIN' | 'COMUM';
export type NivelTurma = 'INICIANTE' | 'INTERMEDIARIO' | 'AVANCADO';
export type StatusMatricula = 'ATIVA' | 'CANCELADA' | 'CONCLUIDA';

export interface LoginRequest {
  username: string;
  senha: string;
}

export interface LoginResponse {
  token: string;
  perfil: Perfil;
}

// Formato do erro devolvido pela API (GlobalExceptionHandler)
export interface ApiError {
  status: number;
  mensagem: string;
  detalhes: string[];
  timestamp: string;
}

export interface Aluno {
  id?: number;
  nome: string;
  email: string;
  dataNascimento: string; // yyyy-MM-dd
}

export interface Professor {
  id: number;
  nome: string;
  email: string;
  especialidade: string;
}

export interface Turma {
  id?: number;
  nome: string;
  instrumento: string;
  nivel: NivelTurma;
  diaSemana: string;
  horario: string;
  vagas: number;
  vagasDisponiveis?: number;
  professorId: number;
  professorNome?: string;
}

export interface MatriculaRequest {
  alunoId: number;
  turmaId: number;
  dataMatricula: string;
  status?: StatusMatricula;
}

export interface Matricula {
  id: number;
  alunoId: number;
  alunoNome: string;
  turmaId: number;
  turmaNome: string;
  instrumento: string;
  dataMatricula: string;
  status: StatusMatricula;
}

export interface FiltroMatricula {
  aluno?: string;
  instrumento?: string;
  dataInicio?: string;
  dataFim?: string;
}
