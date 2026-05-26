import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="cabecalho">
      <div class="container cabecalho__interno">
        <h1 class="cabecalho__titulo">
          <a routerLink="/alunos">📚 Escola</a>
        </h1>
        <nav>
          <a
            routerLink="/alunos"
            routerLinkActive="link-ativo"
            [routerLinkActiveOptions]="{ exact: false }"
          >
            Alunos
          </a>
        </nav>
      </div>
    </header>

    <main class="container conteudo">
      <router-outlet />
    </main>
  `,
  styles: [
    `
      .cabecalho {
        background: white;
        border-bottom: 1px solid var(--cor-borda);
        box-shadow: var(--sombra);
      }
      .cabecalho__interno {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1rem 0;
      }
      .cabecalho__titulo {
        margin: 0;
        font-size: 1.25rem;
      }
      .cabecalho__titulo a {
        color: inherit;
        text-decoration: none;
      }
      .container {
        max-width: 960px;
        margin: 0 auto;
        padding: 0 1.5rem;
      }
      .conteudo {
        padding-top: 2rem;
        padding-bottom: 2rem;
      }
      nav a {
        margin-left: 1rem;
        padding: 0.5rem 0.75rem;
        border-radius: var(--raio);
      }
      nav a.link-ativo {
        background: rgba(37, 99, 235, 0.1);
        font-weight: 600;
      }
    `,
  ],
})
export class AppComponent {}
