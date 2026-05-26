import { Component, input } from '@angular/core';

export type TipoMensagem = 'sucesso' | 'erro' | 'info';

@Component({
  selector: 'app-mensagem',
  standalone: true,
  template: `
    @if (texto()) {
      <div class="mensagem mensagem--{{ tipo() }}" role="alert">
        {{ texto() }}
      </div>
    }
  `,
  styles: [
    `
      .mensagem {
        padding: 0.75rem 1rem;
        border-radius: var(--raio);
        margin-bottom: 1rem;
        border: 1px solid;
        font-size: 0.95rem;
      }
      .mensagem--sucesso {
        background: #ecfdf5;
        color: #065f46;
        border-color: #6ee7b7;
      }
      .mensagem--erro {
        background: #fef2f2;
        color: #991b1b;
        border-color: #fca5a5;
      }
      .mensagem--info {
        background: #eff6ff;
        color: #1e40af;
        border-color: #93c5fd;
      }
    `,
  ],
})
export class MensagemComponent {
  readonly texto = input<string | null>('');
  readonly tipo = input<TipoMensagem>('info');
}
