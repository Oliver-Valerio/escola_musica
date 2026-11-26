import { Routes } from '@angular/router';
import { adminGuard } from './core/admin.guard';
import { authGuard } from './core/auth.guard';
import { LayoutComponent } from './layout/layout.component';
import { BuscaComponent } from './pages/busca/busca.component';
import { LoginComponent } from './pages/login/login.component';
import { MatriculaDetalheComponent } from './pages/matriculas/matricula-detalhe.component';
import { MatriculaFormComponent } from './pages/matriculas/matricula-form.component';
import { MatriculaListaComponent } from './pages/matriculas/matricula-lista.component';
import { TurmaAlunosComponent } from './pages/turmas/turma-alunos.component';
import { TurmaListaComponent } from './pages/turmas/turma-lista.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'matriculas' },
      { path: 'matriculas', component: MatriculaListaComponent },
      { path: 'matriculas/nova', component: MatriculaFormComponent, canActivate: [adminGuard] },
      { path: 'matriculas/:id/editar', component: MatriculaFormComponent, canActivate: [adminGuard] },
      { path: 'matriculas/:id', component: MatriculaDetalheComponent },
      { path: 'turmas', component: TurmaListaComponent },
      { path: 'turmas/:id/alunos', component: TurmaAlunosComponent },
      { path: 'busca', component: BuscaComponent },
    ],
  },
  { path: '**', redirectTo: '' },
];
