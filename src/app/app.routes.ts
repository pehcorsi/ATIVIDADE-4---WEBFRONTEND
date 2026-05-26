import { Routes } from '@angular/router';

export const rotas: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'alunos' },

  {
    path: 'alunos',
    loadComponent: () =>
      import('./pages/lista-alunos/lista-alunos.component').then(
        (m) => m.ListaAlunosComponent
      ),
  },
  {
    path: 'alunos/:ra',
    loadComponent: () =>
      import('./pages/detalhes-aluno/detalhes-aluno.component').then(
        (m) => m.DetalhesAlunoComponent
      ),
  },
  {
    path: 'alunos/:ra/disciplinas',
    loadComponent: () =>
      import('./pages/disciplinas-aluno/disciplinas-aluno.component').then(
        (m) => m.DisciplinasAlunoComponent
      ),
  },
  {
    path: 'alunos/:ra/editar',
    loadComponent: () =>
      import('./pages/editar-aluno/editar-aluno.component').then(
        (m) => m.EditarAlunoComponent
      ),
  },

  { path: '**', redirectTo: 'alunos' },
];
