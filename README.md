# Front-Escola — Angular 21

Front-end para consumir a API de alunos da Atividade 3.

## Stack
- Angular 21 (standalone components, signals, control flow `@if/@for`)
- TypeScript 5.9
- HttpClient com `withFetch()`
- Reactive Forms com `FormArray` para edição de disciplinas
- Rotas com lazy loading (`loadComponent`)

## Estrutura
```
src/app/
├── models/          # interfaces TypeScript (Aluno, Disciplina)
├── services/        # AlunoService — chamadas HTTP
├── shared/          # componentes reusáveis (mensagem)
├── pages/
│   ├── lista-alunos/        # GET /alunos
│   ├── detalhes-aluno/      # GET /alunos/:ra
│   ├── disciplinas-aluno/   # GET /alunos/:ra/disciplinas
│   └── editar-aluno/        # PUT /alunos/:ra
├── app.component.ts # shell com header e router-outlet
└── app.routes.ts    # definição de rotas
```

## Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Garantir que a API da Atividade 3 está rodando em http://localhost:3000
#    (no projeto api-escola: npm run seed && npm start)

# 3. Subir o Angular
npm start
# Acessa em http://localhost:4200
```

## ⚠️ Sobre CORS — leia antes de testar

Quando o front (porta 4200) chama a API (porta 3000) **direto** do navegador,
o navegador bloqueia por política de mesma origem (CORS). Você tem 2 caminhos:

### Caminho A (recomendado p/ trabalho): proxy do Angular dev-server
Já está configurado em `proxy.conf.json`. Quando você roda `npm start`, todas
as requisições para `/api/...` são redirecionadas pelo dev-server para
`http://localhost:3000/...`. **Não precisa mexer na API.** Funciona out-of-the-box.

### Caminho B (correção real): habilitar CORS no back
Em produção, o proxy não existe. A solução correta é instalar `cors` no projeto
da API:

```bash
# No projeto api-escola
npm install cors
```

E em `src/app.js`:
```js
const cors = require('cors');
app.use(cors()); // antes das rotas
```

**Recomendação:** faça o caminho B agora também. É 1 minuto e te ensina o
problema real. Mas se quiser entregar sem mexer no back, só o A já funciona.

## Rotas do front

| Rota                          | Componente             | Endpoint consumido            |
| ----------------------------- | ---------------------- | ----------------------------- |
| `/alunos`                     | ListaAlunos            | `GET /alunos`                 |
| `/alunos/:ra`                 | DetalhesAluno          | `GET /alunos/:ra`             |
| `/alunos/:ra/disciplinas`     | DisciplinasAluno       | `GET /alunos/:ra/disciplinas` |
| `/alunos/:ra/editar`          | EditarAluno            | `PUT /alunos/:ra`             |

## Decisões que vale comentar

### Por que Signals em vez de async pipe / BehaviorSubject?
Signals é a forma idiomática moderna no Angular 21. Menos boilerplate, mais
fácil de ler, performance melhor com mudança fina. Para um trabalho mostra
domínio do estado da arte.

### Por que standalone components?
Padrão desde Angular 19. Sem `NgModules`. Mais simples, lazy load por componente
é trivial com `loadComponent`.

### Por que `@if`/`@for` em vez de `*ngIf`/`*ngFor`?
Control flow nativo do Angular 17+. Mais rápido em runtime, melhor type-narrowing.
A sintaxe antiga ainda funciona mas é considerada legado.

### Por que `withComponentInputBinding()` em vez de `ActivatedRoute`?
Permite injetar parâmetros de rota direto como `@Input()`. Reduz boilerplate
em quase todo componente roteado. Recurso disponível desde Angular 16.

### Por que tela 3 (disciplinas) é redundante?
A tela de detalhes já mostra as disciplinas. Mas o enunciado força usar o
endpoint `GET /alunos/:ra/disciplinas` (1,5 ponto). Então criei rota dedicada.
Em arquitetura real, faria parte da tela de detalhes.

### Tratamento de erros
- 404 → mensagem específica ("aluno não encontrado")
- 0 → API offline ("verifique se o servidor está rodando")
- 400/409 com `err.error.erro` da API → repassa a mensagem
- Demais → mensagem genérica com `err.message`

### Limitações conhecidas (deliberadamente não resolvidas)
- **Sem cache.** Cada navegação refaz a chamada. Para um trabalho, ok.
- **Sem confirmação ao remover disciplina** (botão remove direto). Em produção,
  abrir um modal de confirmação.
- **Sem paginação na listagem.** A API retorna tudo. Com 10.000 alunos isso
  quebra — mas a API também não pagina, então é coerente.
- **Sem testes.** O enunciado não pediu. Numa entrega real, Jest + Testing
  Library para os componentes e o service.
