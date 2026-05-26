import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Aluno, AlunoAtualizacao, Disciplina } from '../models/aluno.model';

@Injectable({ providedIn: 'root' })
export class AlunoService {
  private readonly http = inject(HttpClient);

  // URL base. Em dev, o proxy.conf.json redireciona /api → http://localhost:3000.
  // Em produção, você trocaria isso por environment.apiUrl.
  private readonly base = '/api';

  listarTodos(): Observable<Aluno[]> {
    return this.http.get<Aluno[]>(`${this.base}/alunos`);
  }

  buscarPorRa(ra: string): Observable<Aluno> {
    return this.http.get<Aluno>(`${this.base}/alunos/${ra}`);
  }

  listarDisciplinas(ra: string): Observable<Disciplina[]> {
    return this.http.get<Disciplina[]>(`${this.base}/alunos/${ra}/disciplinas`);
  }

  atualizar(ra: string, dados: AlunoAtualizacao): Observable<Aluno> {
    return this.http.put<Aluno>(`${this.base}/alunos/${ra}`, dados);
  }
}
