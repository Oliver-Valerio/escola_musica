import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { LoginRequest, LoginResponse } from '../models/models';
import { API_URL } from './api.config';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  login(dados: LoginRequest) {
    return this.http.post<LoginResponse>(`${API_URL}/auth/login`, dados).pipe(
      tap((res) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('perfil', res.perfil);
      })
    );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('perfil');
    this.router.navigate(['/login']);
  }

  get token(): string | null {
    return localStorage.getItem('token');
  }

  get logado(): boolean {
    return !!this.token;
  }

  get isAdmin(): boolean {
    return localStorage.getItem('perfil') === 'ADMIN';
  }
}