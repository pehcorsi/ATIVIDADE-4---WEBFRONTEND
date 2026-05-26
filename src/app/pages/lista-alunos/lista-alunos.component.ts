import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

import { Aluno } from '../../models/aluno.model';
import { AlunoService } from '../../services/aluno.service';
import { MensagemComponent } from '../../shared/mensagem/mensagem.component';

@Component({
  selector: 'app-lista-alunos',
  standalone: true,
  imports: [RouterLink, MensagemComponent],
  template: `
    <h2>Lista de Alunos</h2>

    <app-mensagem [texto]="erro()" tipo="erro" />

    @if (carregando()) {
      <p>Carregando alunos...</p>
    } @else if (alunos().length === 0 && !erro()) {
      <app-mensagem texto="Nenhum aluno cadastrado." tipo="info" />
    } @else {
      <div class="tabela-wrapper card">
        <table class="tabela">
          <thead>
            <tr>
              <th>RA</th>
              <th>Nome</th>
              <th>Disciplinas</th>
              <th class="acoes">Ações</th>
            </tr>
          </thead>
          <tbody>
            @for (aluno of alunos(); track aluno.ra) {
              <tr>
                <td>{{ aluno.ra }}</td>
                <td>{{ aluno.nome }}</td>
                <td>{{ aluno.disciplinas.length }}</td>
                <td class="acoes">
                  <a
                    [routerLink]="['/alunos', aluno.ra]"
                    class="btn-link"
                    title="Ver detalhes"
                  >
                    Detalhes
                  </a>
                  <a
                    [routerLink]="['/alunos', aluno.ra, 'editar']"
                    class="btn-link btn-link--editar"
                    title="Editar aluno"
                  >
                    Editar
                  </a>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }
  `,
  styles: [
    `
      .tabela-wrapper {
        padding: 0;
        overflow-x: auto;
      }
      .tabela {
        width: 100%;
        border-collapse: collapse;
      }
      .tabela th,
      .tabela td {
        text-align: left;
        padding: 0.75rem 1rem;
        border-bottom: 1px solid var(--cor-borda);
      }
      .tabela thead th {
        background: #f3f4f6;
        font-size: 0.85rem;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--cor-texto-claro);
      }
      .tabela tbody tr:last-child td {
        border-bottom: none;
      }
      .acoes {
        text-align: right;
        white-space: nowrap;
      }
      .btn-link {
        display: inline-block;
        padding: 0.35rem 0.7rem;
        border-radius: var(--raio);
        font-size: 0.9rem;
        margin-left: 0.5rem;
        background: rgba(37, 99, 235, 0.1);
      }
      .btn-link:hover {
        text-decoration: none;
        background: rgba(37, 99, 235, 0.2);
      }
      .btn-link--editar {
        background: rgba(22, 163, 74, 0.1);
        color: var(--cor-sucesso);
      }
      .btn-link--editar:hover {
        background: rgba(22, 163, 74, 0.2);
      }
    `,
  ],
})
export class ListaAlunosComponent implements OnInit {
  private readonly alunoService = inject(AlunoService);

  readonly alunos = signal<Aluno[]>([]);
  readonly carregando = signal<boolean>(true);
  readonly erro = signal<string | null>(null);

  ngOnInit(): void {
    this.carregar();
  }

  private carregar(): void {
    this.carregando.set(true);
    this.erro.set(null);

    this.alunoService.listarTodos().subscribe({
      next: (lista) => {
        this.alunos.set(lista);
        this.carregando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.erro.set(
          'Erro ao carregar alunos: ' + (err.message ?? 'falha desconhecida')
        );
        this.carregando.set(false);
      },
    });
  }
}
