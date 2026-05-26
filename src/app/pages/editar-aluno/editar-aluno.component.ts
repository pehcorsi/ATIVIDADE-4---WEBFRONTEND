import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { AlunoService } from '../../services/aluno.service';
import { MensagemComponent } from '../../shared/mensagem/mensagem.component';
import { Disciplina } from '../../models/aluno.model';

@Component({
  selector: 'app-editar-aluno',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MensagemComponent],
  template: `
    <div class="topo">
      <a [routerLink]="['/alunos', ra]" class="voltar">← Voltar</a>
    </div>

    <h2>Editar Aluno</h2>

    <app-mensagem [texto]="erroCarregamento()" tipo="erro" />
    <app-mensagem [texto]="mensagemSucesso()" tipo="sucesso" />
    <app-mensagem [texto]="erroSalvar()" tipo="erro" />

    @if (carregando()) {
      <p>Carregando dados do aluno...</p>
    } @else if (!erroCarregamento()) {
      <form
        [formGroup]="formulario"
        (ngSubmit)="salvar()"
        class="card formulario"
      >
        <div class="campo-form">
          <label for="ra">RA</label>
          <input id="ra" type="text" [value]="ra" disabled />
          <small class="ajuda">
            O RA não pode ser alterado — é o identificador do aluno.
          </small>
        </div>

        <div class="campo-form">
          <label for="nome">Nome *</label>
          <input
            id="nome"
            type="text"
            formControlName="nome"
            placeholder="Nome completo do aluno"
          />
          @if (nomeInvalido()) {
            <small class="erro-campo">O nome é obrigatório.</small>
          }
        </div>

        <div class="campo-form">
          <div class="cabecalho-disciplinas">
            <label>Disciplinas</label>
            <button
              type="button"
              class="btn-secundario"
              (click)="adicionarDisciplina()"
            >
              + Adicionar disciplina
            </button>
          </div>

          <div formArrayName="disciplinas" class="lista-form-disciplinas">
            @if (disciplinasForm.length === 0) {
              <p class="vazio">
                Nenhuma disciplina. Clique em "Adicionar disciplina" para incluir.
              </p>
            }

            @for (grupo of disciplinasForm.controls; track $index; let i = $index) {
              <div [formGroupName]="i" class="linha-disciplina">
                <div class="linha-disciplina__campos">
                  <input
                    type="text"
                    formControlName="codigo"
                    placeholder="Código (ex: MAT101)"
                  />
                  <input
                    type="text"
                    formControlName="nome"
                    placeholder="Nome da disciplina"
                  />
                  <input
                    type="text"
                    formControlName="professor"
                    placeholder="Professor"
                  />
                </div>
                <button
                  type="button"
                  class="btn-perigo btn-remover"
                  (click)="removerDisciplina(i)"
                  title="Remover disciplina"
                  aria-label="Remover disciplina"
                >
                  Remover
                </button>
              </div>
            }
          </div>
        </div>

        <div class="acoes-form">
          <a [routerLink]="['/alunos', ra]" class="btn-secundario btn-link-acao">
            Cancelar
          </a>
          <button
            type="submit"
            class="btn-primario"
            [disabled]="salvando() || formulario.invalid"
          >
            {{ salvando() ? 'Salvando...' : 'Salvar alterações' }}
          </button>
        </div>
      </form>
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
      .formulario {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }
      .campo-form {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
      }
      .campo-form label {
        font-weight: 600;
        font-size: 0.9rem;
      }
      .ajuda {
        color: var(--cor-texto-claro);
        font-size: 0.85rem;
      }
      .erro-campo {
        color: var(--cor-perigo);
        font-size: 0.85rem;
      }
      .cabecalho-disciplinas {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        flex-wrap: wrap;
      }
      .lista-form-disciplinas {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        margin-top: 0.5rem;
      }
      .linha-disciplina {
        display: flex;
        gap: 0.5rem;
        align-items: flex-start;
        padding: 0.75rem;
        background: #f9fafb;
        border-radius: var(--raio);
        border: 1px solid var(--cor-borda);
      }
      .linha-disciplina__campos {
        display: grid;
        grid-template-columns: 1fr 1.5fr 1fr;
        gap: 0.5rem;
        flex: 1;
      }
      .btn-remover {
        flex-shrink: 0;
      }
      .acoes-form {
        display: flex;
        gap: 0.75rem;
        justify-content: flex-end;
        padding-top: 0.5rem;
        border-top: 1px solid var(--cor-borda);
      }
      .btn-link-acao {
        display: inline-block;
        text-decoration: none;
      }
      .btn-link-acao:hover {
        text-decoration: none;
      }
      .vazio {
        color: var(--cor-texto-claro);
        font-style: italic;
        margin: 0;
      }
      @media (max-width: 640px) {
        .linha-disciplina {
          flex-direction: column;
        }
        .linha-disciplina__campos {
          grid-template-columns: 1fr;
          width: 100%;
        }
      }
    `,
  ],
})
export class EditarAlunoComponent implements OnInit {
  private readonly alunoService = inject(AlunoService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  @Input() ra = '';

  readonly carregando = signal<boolean>(true);
  readonly salvando = signal<boolean>(false);
  readonly erroCarregamento = signal<string | null>(null);
  readonly erroSalvar = signal<string | null>(null);
  readonly mensagemSucesso = signal<string | null>(null);

  // Formulário tipado com FormArray para a lista de disciplinas
  readonly formulario: FormGroup = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(1)]],
    disciplinas: this.fb.array([]),
  });

  get disciplinasForm(): FormArray {
    return this.formulario.get('disciplinas') as FormArray;
  }

  nomeInvalido(): boolean {
    const c = this.formulario.get('nome');
    return !!c && c.invalid && (c.dirty || c.touched);
  }

  ngOnInit(): void {
    this.carregarAluno();
  }

  private carregarAluno(): void {
    this.carregando.set(true);
    this.erroCarregamento.set(null);

    this.alunoService.buscarPorRa(this.ra).subscribe({
      next: (aluno) => {
        this.formulario.patchValue({ nome: aluno.nome });

        // Limpa o FormArray e popula com as disciplinas do aluno
        this.disciplinasForm.clear();
        for (const d of aluno.disciplinas) {
          this.disciplinasForm.push(this.criarGrupoDisciplina(d));
        }

        this.carregando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        const msg =
          err.status === 404
            ? `Aluno com RA "${this.ra}" não encontrado.`
            : 'Erro ao carregar aluno: ' + (err.message ?? 'falha desconhecida');
        this.erroCarregamento.set(msg);
        this.carregando.set(false);
      },
    });
  }

  private criarGrupoDisciplina(d?: Disciplina): FormGroup {
    return this.fb.group({
      codigo: [d?.codigo ?? '', [Validators.required]],
      nome: [d?.nome ?? '', [Validators.required]],
      professor: [d?.professor ?? '', [Validators.required]],
    });
  }

  adicionarDisciplina(): void {
    this.disciplinasForm.push(this.criarGrupoDisciplina());
  }

  removerDisciplina(indice: number): void {
    this.disciplinasForm.removeAt(indice);
  }

  salvar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      this.erroSalvar.set('Verifique os campos do formulário.');
      return;
    }

    this.salvando.set(true);
    this.erroSalvar.set(null);
    this.mensagemSucesso.set(null);

    const valor = this.formulario.value as {
      nome: string;
      disciplinas: Disciplina[];
    };

    this.alunoService
      .atualizar(this.ra, {
        nome: valor.nome.trim(),
        disciplinas: valor.disciplinas,
      })
      .subscribe({
        next: () => {
          this.mensagemSucesso.set('Aluno atualizado com sucesso!');
          this.salvando.set(false);

          // Redireciona para detalhes após pequena pausa para o usuário ver a mensagem
          setTimeout(() => {
            this.router.navigate(['/alunos', this.ra]);
          }, 1200);
        },
        error: (err: HttpErrorResponse) => {
          this.salvando.set(false);
          this.erroSalvar.set(this.formatarErroApi(err));
        },
      });
  }

  private formatarErroApi(err: HttpErrorResponse): string {
    if (err.status === 0) {
      return 'Não foi possível conectar à API. Verifique se o servidor está rodando.';
    }
    if (err.status === 404) {
      return `Aluno com RA "${this.ra}" não foi encontrado.`;
    }
    if (err.error?.erro) {
      const detalhes = err.error.detalhes?.join(', ');
      return `${err.error.erro}${detalhes ? ': ' + detalhes : ''}`;
    }
    return 'Erro ao salvar: ' + (err.message ?? 'falha desconhecida');
  }
}
