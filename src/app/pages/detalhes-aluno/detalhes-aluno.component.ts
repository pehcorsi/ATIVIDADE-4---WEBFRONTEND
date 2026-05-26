import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

import { Aluno } from '../../models/aluno.model';
import { AlunoService } from '../../services/aluno.service';
import { MensagemComponent } from '../../shared/mensagem/mensagem.component';

@Component({
  selector: 'app-detalhes-aluno',
  standalone: true,
  imports: [RouterLink, MensagemComponent],
  template: `
    <div class="topo">
      <a routerLink="/alunos" class="voltar">← Voltar para a lista</a>
    </div>

    <h2>Detalhes do Aluno</h2>

    <app-mensagem [texto]="erro()" tipo="erro" />

    @if (carregando()) {
      <p>Carregando dados do aluno...</p>
    } @else if (aluno(); as a) {
      <div class="card detalhes">
        <div class="campo">
          <span class="campo__rotulo">RA</span>
          <span class="campo__valor">{{ a.ra }}</span>
        </div>
        <div class="campo">
          <span class="campo__rotulo">Nome</span>
          <span class="campo__valor">{{ a.nome }}</span>
        </div>
        <div class="campo">
          <span class="campo__rotulo">Quantidade de disciplinas</span>
          <span class="campo__valor">{{ a.disciplinas.length }}</span>
        </div>

        <h3>Disciplinas</h3>
        @if (a.disciplinas.length === 0) {
          <p class="vazio">Este aluno não possui disciplinas cadastradas.</p>
        } @else {
          <ul class="lista-disciplinas">
            @for (d of a.disciplinas; track d.codigo) {
              <li>
                <strong>{{ d.codigo }}</strong> — {{ d.nome }}
              </li>
            }
          </ul>
        }

        <div class="acoes">
          <a
            [routerLink]="['/alunos', a.ra, 'disciplinas']"
            class="btn-secundario btn-link-acao"
          >
            Ver todas as disciplinas
          </a>
          <a
            [routerLink]="['/alunos', a.ra, 'editar']"
            class="btn-primario btn-link-acao"
          >
            Editar aluno
          </a>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .topo {
        margin-bottom: 1rem;
      }
      .voltar {
        font-size: 0.9rem;
      }
      .detalhes {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
      .campo {
        display: flex;
        flex-direction: column;
      }
      .campo__rotulo {
        font-size: 0.85rem;
        color: var(--cor-texto-claro);
        text-transform: uppercase;
        letter-spacing: 0.03em;
      }
      .campo__valor {
        font-size: 1.1rem;
        font-weight: 500;
      }
      .lista-disciplinas {
        list-style: none;
        padding: 0;
        margin: 0;
      }
      .lista-disciplinas li {
        padding: 0.5rem 0;
        border-bottom: 1px solid var(--cor-borda);
      }
      .lista-disciplinas li:last-child {
        border-bottom: none;
      }
      .vazio {
        color: var(--cor-texto-claro);
        font-style: italic;
      }
      .acoes {
        display: flex;
        gap: 0.75rem;
        margin-top: 0.5rem;
        flex-wrap: wrap;
      }
      .btn-link-acao {
        display: inline-block;
        text-decoration: none;
      }
      .btn-link-acao:hover {
        text-decoration: none;
      }
    `,
  ],
})
export class DetalhesAlunoComponent implements OnInit {
  private readonly alunoService = inject(AlunoService);

  // Vem do parâmetro de rota :ra graças ao withComponentInputBinding()
  @Input() ra = '';

  readonly aluno = signal<Aluno | null>(null);
  readonly carregando = signal<boolean>(true);
  readonly erro = signal<string | null>(null);

  ngOnInit(): void {
    this.carregar();
  }

  private carregar(): void {
    this.carregando.set(true);
    this.erro.set(null);

    this.alunoService.buscarPorRa(this.ra).subscribe({
      next: (a) => {
        this.aluno.set(a);
        this.carregando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        const msg =
          err.status === 404
            ? `Aluno com RA "${this.ra}" não encontrado.`
            : 'Erro ao buscar aluno: ' + (err.message ?? 'falha desconhecida');
        this.erro.set(msg);
        this.carregando.set(false);
      },
    });
  }
}
