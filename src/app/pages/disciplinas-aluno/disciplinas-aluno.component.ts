import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

import { Disciplina } from '../../models/aluno.model';
import { AlunoService } from '../../services/aluno.service';
import { MensagemComponent } from '../../shared/mensagem/mensagem.component';

@Component({
  selector: 'app-disciplinas-aluno',
  standalone: true,
  imports: [RouterLink, MensagemComponent],
  template: `
    <div class="topo">
      <a [routerLink]="['/alunos', ra]" class="voltar">
        ← Voltar para detalhes do aluno
      </a>
    </div>

    <h2>Disciplinas do aluno (RA: {{ ra }})</h2>

    <app-mensagem [texto]="erro()" tipo="erro" />

    @if (carregando()) {
      <p>Carregando disciplinas...</p>
    } @else if (disciplinas().length === 0 && !erro()) {
      <app-mensagem
        texto="Este aluno não possui disciplinas cadastradas."
        tipo="info"
      />
    } @else {
      <div class="tabela-wrapper card">
        <table class="tabela">
          <thead>
            <tr>
              <th>Código</th>
              <th>Nome da disciplina</th>
              <th>Professor</th>
            </tr>
          </thead>
          <tbody>
            @for (d of disciplinas(); track d.codigo) {
              <tr>
                <td><strong>{{ d.codigo }}</strong></td>
                <td>{{ d.nome }}</td>
                <td>{{ d.professor }}</td>
              </tr>
            }
          </tbody>
        </table>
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
    `,
  ],
})
export class DisciplinasAlunoComponent implements OnInit {
  private readonly alunoService = inject(AlunoService);

  @Input() ra = '';

  readonly disciplinas = signal<Disciplina[]>([]);
  readonly carregando = signal<boolean>(true);
  readonly erro = signal<string | null>(null);

  ngOnInit(): void {
    this.carregar();
  }

  private carregar(): void {
    this.carregando.set(true);
    this.erro.set(null);

    this.alunoService.listarDisciplinas(this.ra).subscribe({
      next: (lista) => {
        this.disciplinas.set(lista);
        this.carregando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        const msg =
          err.status === 404
            ? `Aluno com RA "${this.ra}" não encontrado.`
            : 'Erro ao carregar disciplinas: ' +
              (err.message ?? 'falha desconhecida');
        this.erro.set(msg);
        this.carregando.set(false);
      },
    });
  }
}
