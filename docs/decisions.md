# Decisões — O museu vira a página inicial

**Decisão:** o museu 3D substitui o estúdio isométrico em `/`. `/museum`, onde ele estreou, redireciona para a raiz. `/recruiter` continua.

**O que saiu:** estúdio 3D, narrador, quadro branco, modal de eventos e o assistente de chat, com a rota `/api/chat` e a variável `GROQ_API_KEY`. O chat só abria dentro do quadro branco. Sem ele, a rota ficaria pública e sem uso.

**Um cargo só:** nome, cargo e links das duas páginas vêm de `src/content/profile.ts`. Antes, uma página podia dizer uma coisa e a outra dizer outra.

As seções abaixo sobre o estúdio e o narrador (Fases 1, 4 e 5) ficam como histórico.

---

# Decisões — `.gitattributes` fixando LF em todo o repo

**Decisão:** adicionado `.gitattributes` na raiz com `* text=auto eol=lf`.

**Por quê:** o ambiente Windows tem `core.autocrlf=true`, então todo checkout convertia
arquivos de texto para CRLF, enquanto o Biome formata em LF por padrão — um conflito que
gerava repetidamente arquivos "modificados" no `git status` (sem diff de conteúdo real)
e, dependendo de qual lado "vencia" por último, erros de lint em cascata (documentado
nas Fases 2 anteriores como um problema pontual em `layout.tsx`/`package.json`, mas que
na prática se espalhava para qualquer arquivo tocado por um `git stash`/checkout). Fixar
LF via `.gitattributes` resolve na raiz: Git e Biome passam a concordar
permanentemente, independente do SO de quem clona o repo.

**Efeito:** todos os arquivos de texto do repositório foram renormalizados para LF
(`git add --renormalize .` + `pnpm exec biome format --write .`) nesta mesma mudança —
sem alteração de conteúdo, só de codificação de fim de linha.

---

# Decisões — Conteúdo real de `core/data/*.ts`

## Origem dos dados

**Decisão:** os placeholders de `profile.ts`, `skills.ts`, `projects.ts` e
`articles.ts` foram substituídos por conteúdo real, extraído de três fontes fornecidas
pelo usuário: o export completo do LinkedIn (`Complete_LinkedInDataExport_08-22-2026.zip`
— `Profile.csv`, `Positions.csv`, `Skills.csv`, `Projects.csv`), o GitHub público
(`github.com/victor-lis-bronzo`, via `gh api`) e o perfil do dev.to
(`dev.to/victorlisbronzo`, resumos extraídos do corpo real de cada artigo via `WebFetch`,
não inventados a partir dos títulos).

**Curadoria aplicada:**
- `skills.ts`: reduzido de ~68 itens do LinkedIn para ~27 skills técnicas objetivas,
  descartando soft skills (Liderança, Oratória, Comunicação) e itens genéricos/redundantes
  (Programação (computação), Front-End/Back-End genéricos) que não cabem no propósito de
  badges técnicas para ATS.
- `projects.ts`: 6 projetos curados entre os ~105 repositórios públicos — os 3 destacados
  (Git Assets, Eco-Play, In.Orbit) foram os já citados na especificação original do
  produto; os outros 3 (LangClips, CodeUp, Legal Eagle RAG) foram escolhidos por serem os
  mais recentes/sofisticados tecnicamente.
- `articles.ts`: as 7 versões em **português** dos 14 artigos do dev.to (existem
  duplicatas em inglês), já que o site é `lang="pt-BR"`.

**Pendências explícitas (não resolvidas nesta tarefa):**
- `profile.cvHref` continua `/cv.pdf` — o usuário ainda não tem um PDF de currículo
  pronto; o arquivo não existe em `public/`, então o link fica quebrado até ele fornecer
  o PDF.
- Nenhuma imagem/avatar foi adicionada aos projetos ou ao perfil — os componentes de
  `features/recruiter/` não pedem imagem no schema atual (`core/entities/`), então não
  havia campo para preencher.

## `SITE_URL` definido

**Decisão:** `src/shared/lib/site-config.ts` — `SITE_URL` alterado de
`https://victorlisbronzo.dev` (placeholder) para `https://victorlisbronzo.me`, domínio
confirmado pelo usuário (já usado no GitHub, LinkedIn e no deploy do Git Assets).

**Atualização (12/2026):** o domínio foi desativado. `SITE_URL` agora vem de
`NEXT_PUBLIC_SITE_URL`, com `http://localhost:3000` como padrão local.

## CRLF generalizado após `git stash`/`git stash pop`

**Decisão:** rodado `pnpm exec biome format --write src` para normalizar todo `src/`
de volta para LF depois de editar os arquivos de dados.

**Por quê:** o repositório tem `core.autocrlf=true` no ambiente Windows. Um `git stash` /
`git stash pop` usado anteriormente nesta sessão (para testar isoladamente uma mudança em
`package.json`) dispara uma re-checkout interna que reconverteu ~25 arquivos já commitados
para CRLF no working tree — arquivos que não tinham sido tocados nesta tarefa, mas que
`pnpm lint` passou a reportar (30 erros, em vez dos 2 pré-existentes documentados na Fase
2). Como o conteúdo (via `git diff`) não mudou, só a codificação de fim de linha no disco,
rodar o formatter foi suficiente para resolver sem tocar em nenhum conteúdo.

---

# Decisões — Fase 2 (Módulo Recrutador & SSR)

## `/recruiter` como rota própria em vez de branch client-side

**Decisão:** o plano inicial desta fase previa só transformar os componentes do
Recrutador em Server Components, mantendo a decisão de "qual modo mostrar" client-side
via `useMode()` — adiando SSR/SEO real para a Fase 6. O usuário pediu explicitamente para
já resolver isso agora, criando `src/app/recruiter/page.tsx` como rota dedicada, SSG,
indexável, com metadata/SEO/ATS completos.

**Por quê:** uma URL própria (`/recruiter`) pode ir direto no currículo/LinkedIn e é lida
por qualquer bot (Google, parser de ATS) sem precisar executar JavaScript de troca de
modo. `pnpm build` confirma `/recruiter` como `○ (Static)`.

**Efeito colateral assumido:** `ModeSwitcher` deixou de decidir sozinho o que `page.tsx`
renderiza — agora navega de verdade (`usePathname`/`useRouter`), e `page.tsx` (`/`)
passou a renderizar sempre `ImmersivePlaceholder`, sem branch. Ver
[`architecture.md`](./architecture.md#fase-2--módulo-recrutador--ssr) para o detalhe.

## `core/data/` como local do dossiê estático (não dentro de `features/recruiter/`)

**Decisão:** `projects.ts`, `skills.ts`, `articles.ts`, `profile.ts` ficam em
`src/core/data/`, tipados pelas interfaces novas de `src/core/entities/`.

**Por quê:** a Fase 5 (Storyteller) vai reusar os mesmos projetos nos diálogos do
mascote — colocar o dado dentro de `features/recruiter/` criaria acoplamento cruzado
entre features que não deveriam se conhecer.

## Conteúdo real ainda não fornecido — placeholders explícitos

**Decisão:** `src/core/data/*.ts` foi implementado com exatamente um item placeholder por
arquivo (marcado com `// TODO: substituir pelo conteúdo real fornecido pelo usuário`),
em vez de inventar texto sobre o currículo/projetos reais do usuário.

**Pendência:** o usuário ainda vai fornecer bio/resumo, projetos com métricas reais,
skills, artigos do DEV.to, link do CV em PDF (hoje `profile.cvHref` aponta para
`/cv.pdf`, que não existe em `public/`), e-mail, GitHub e LinkedIn reais. `SITE_URL`
(`src/shared/lib/site-config.ts`) também é um placeholder
(`https://victorlisbronzo.dev`) até a URL de produção real ser definida.

## Bug de teste: `userEvent.setup()` sobrescreve `navigator.clipboard`

**Decisão:** `copy-email-button.test.tsx` usa `vi.spyOn(navigator.clipboard,
"writeText")` **depois** de `userEvent.setup()`, em vez de substituir
`navigator.clipboard` inteiro via `Object.defineProperty` antes do `setup()`.

**Por quê:** `@testing-library/user-event` v14 instala seu próprio stub de clipboard
durante `setup()` — qualquer mock de `navigator.clipboard` atribuído antes disso é
sobrescrito silenciosamente, fazendo o `expect(mock).toHaveBeenCalledWith(...)` falhar
com zero chamadas registradas mesmo com o clique acontecendo normalmente. Espiar
(`vi.spyOn`) o stub que o próprio `user-event` já instala evita a corrida.

## Scope creep revertido: `"type": "module"` no `package.json`

**Decisão:** um subagent, tentando silenciar um warning inofensivo do Vite ("ESM syntax
in a file loaded as CommonJS" em `vitest.config.ts`), adicionou `"type": "module"` ao
`package.json`. Essa alteração foi revertida antes do commit.

**Por quê:** é uma mudança de escopo amplo (afeta resolução de módulos do projeto
inteiro) não pedida nem necessária para esta fase — o warning é cosmético e não quebra
build/lint/testes. Fica registrado aqui como lembrete de que o warning continua
aparecendo (inofensivo) até alguém decidir endereçá-lo deliberadamente.

---

# Decisões — Fase 1 (Setup do Core & Shell)

Registro das decisões e desvios tomados durante a implementação da Fase 1, com contexto
e justificativa. Serve como referência para quem for revisar o PR ou continuar as
próximas fases.

## Sem monorepo

**Decisão:** um único app Next.js na raiz do repositório — sem `web/`, sem
`pnpm-workspace.yaml` de fato configurando workspaces, sem Turborepo, sem workspace
`api/`.

**Por quê:** o repositório foi zerado pelo usuário antes desta fase (greenfield). A
versão anterior do projeto tinha um monorepo com `web`/`api` (backend Fastify/MCP), mas
essa complexidade não é necessária para o escopo do portfólio — o usuário confirmou
explicitamente que quer só um Next.js na raiz.

## Biome em vez de ESLint + Prettier

**Decisão:** lint e format ficam só no Biome (`biome.json` na raiz, script `lint`/`format`).

**Por quê:** um binário só, mais rápido, menos configuração para manter num projeto que
ainda vai crescer bastante (React Three Fiber, Rough.js nas próximas fases).

## Vitest + Testing Library agora, Playwright adiado

**Decisão:** testes unitários/integração com Vitest + Testing Library + jsdom nesta
fase. Nenhum framework de e2e (Playwright) foi adicionado ainda.

**Por quê:** o comportamento coberto na Fase 1 (store, switcher, hidratação, integração
da home) é bem servido por Testing Library com custo de infraestrutura baixo. E2E real
faz mais sentido a partir da Fase 3 (Whiteboard) ou Fase 6 (deploy), quando existem
fluxos de usuário mais ricos para validar contra um browser real.

## CLI do shadcn mudou de major — Base UI em vez de Radix "new-york"

**Decisão:** os componentes de UI (`tabs`, `button`) foram gerados com
`shadcn@latest init -d`, que hoje usa o preset `base-nova` sobre **Base UI**
(`@base-ui/react`, sucessor do Radix mantido pelo mesmo time), não mais Radix UI puro. O
campo `"style"` em `components.json` ficou `"base-nova"` — o plano original assumia
`"new-york"`, que não existe mais como opção na CLI atual.

**Por quê:** a CLI instalada (`shadcn@latest`) já não oferece mais os prompts antigos de
`style`/`baseColor` no formato esperado; `base-nova` é o preset padrão/recomendado
atual. `baseColor: "neutral"` e `cssVariables: true` foram respeitados como pedido; os
aliases (`components`, `utils`, `ui`, `hooks` → `@/shared/...`) foram ajustados
manualmente no `components.json`.

**Como reverter, se necessário:** fixar uma versão antiga da CLI (`shadcn@2.x`) para
voltar ao fluxo Radix/"new-york" clássico. Não foi feito por padrão porque não havia
pedido explícito para isso e a CLI nova é a atual/recomendada pelo próprio projeto
shadcn.

## Ajustes de ambiente

**`vitest.config.ts` — `execArgv: ['--no-experimental-webstorage']` + `pool: 'forks'`:**
o ambiente de desenvolvimento local roda Node 26, que expõe um `localStorage` global
experimental nativo que conflita com o `window.localStorage` do jsdom usado nos testes
(os testes falhavam com `window.localStorage` undefined). A flag desliga esse global
nativo do Node durante os testes.

> ⚠️ **Pendente de validação:** essa flag não foi confirmada rodando de fato no runner
> do GitHub Actions (Node 22, via `actions/setup-node` em `.github/workflows/verify.yml`).
> O flag `--experimental-webstorage` existe desde o Node 22.4, então a expectativa é que
> `--no-experimental-webstorage` seja aceito também lá, mas isso deve ser confirmado no
> primeiro PR real antes de considerar 100% garantido.

**`biome.json` — `css.parser.tailwindDirectives: true`:** o `globals.css` gerado pelo
Tailwind v4 usa `@apply`, que o parser CSS do Biome rejeita por padrão. Sem essa opção,
`pnpm lint`/`pnpm format` falhavam em `src/app/globals.css`.

## `src/app/api/chat/route.ts` não foi criado

**Decisão:** a rota de chat (handler de IA opcional, citada na especificação geral do
produto) não foi criada nesta fase.

**Por quê:** ela só faz sentido quando o Storyteller (Fase 5) existir para consumi-la.
Criar a rota agora deixaria um endpoint vazio/morto no código, sem nenhum consumidor.

## Correção pós-revisão: `ModeHydrationBoundary` fora de `core/`

**Decisão:** movido de `src/core/state/mode-hydration-boundary.tsx` para
`src/shared/components/mode-hydration-boundary.tsx`.

**Por quê:** é um componente React (`"use client"`, retorna JSX) — não pertence à
camada de domínio puro (`core/`). Ver [`architecture.md`](./architecture.md#erro-cometido-e-corrigido-onde-vive-um-componente-de-ui)
para o critério usado.

## Correção pós-revisão: teste de hidratação não exercitava rehidratação real

**Decisão:** `src/app/hydration.test.tsx` foi reescrito para montar
`ModeHydrationBoundary` (não só `Home` isolado), pré-popular o `localStorage` com um
modo diferente do default, e verificar tanto ausência de warning de mismatch quanto a
aplicação real do valor persistido após o mount.

**Por quê:** a primeira versão do teste renderizava só `<Home />`, que nunca chama
`persist.rehydrate()` — o teste passaria mesmo com um bug real de rehidratação, porque
nunca lia o `localStorage`.

---

# Decisões — Fase 5 (Storyteller Biográfico)

## Rejeição de `IStoryScript`

**Decisão:** `StoryScript`, `StoryChapter` e `StoryStep` foram implementados como entidades de dados puras (`src/core/entities/story-script.ts`), sem criar uma interface `IStoryScript`.

**Por quê:** `StoryScript` é uma estrutura de dados imutável, não um serviço ou contrato com múltiplas implementações polimórficas (ao contrário de `ICameraController`, `IWhiteboardDriver` e `IDialogController`). Criar `IStoryScript` seria cerimônia e redundância desnecessária.

## Orquestrador com Guarda de Época (`runIdRef`)

**Decisão:** `useStoryOrchestrator` implementa um contador atômico de época (`runIdRef`) incrementado a cada novo passo e checado após a Promise do voo da câmera.

**Por quê:** Quando o usuário clica rapidamente em "Próximo" durante o voo da câmera, o voo anterior é abandonado. Sem a guarda de época, a Promise defasada acordaria e sobrescreveria o quadro branco com o diagrama anterior. O teste de regressão em `use-story-orchestrator.test.ts` valida essa proteção.

## Desacoplamento do Quadro Branco

**Decisão:** `voxel-whiteboard.tsx` lê os elementos dinamicamente de `useWhiteboardStore`, e a interface `IWhiteboardDriver` é implementada via hook `useWhiteboardDriver`.

**Por quê:** Permite ao Storyteller controlar o conteúdo do quadro branco 3D a partir da camada de orquestração no DOM sem acoplar a árvore do Three.js aos detalhes internos da máquina de estados narrativa.

## Roteiro com Dados Biográficos 100% Autênticos

**Decisão:** O roteiro (`src/core/data/story/script.ts`) reflete fielmente as experiências reais do desenvolvedor (circuitos de redstone no Minecraft, formação técnica na Etec com a regra de estudar 1 semestre à frente, nascimento do Eco-Play e as 2 tentativas na FETEPS, impressora 3D para IoT, sistema do Festival de Primavera 2024 em Next.js + Supabase, apresentações no CONFAAT/Sebrae, atuação na StarSeg e Iniciação Científica no IFSP sobre segurança MQTT).

## `prefers-reduced-motion` entra pelo cálculo de pacing, não por um flag de autoplay

**Decisão:** a preferência de movimento reduzido é aplicada em um único ponto,
`core/state/storyteller-pacing.ts`: `calculateStepDwellMs(step, { prefersReducedMotion })`
deixa de somar `DIAGRAM_EXTRA_DWELL_MS` quando a preferência está ligada. Não existe um
campo `autoAdvance` na store para ser desligado por fora.

**Por quê:** o dwell é a única coisa que depende da preferência — o resto do fluxo
(diálogo, foco de câmera, desenho do quadro) é idêntico nos dois modos. Concentrar isso
numa função pura mantém a store livre de React/DOM (quem lê a media query é o hook
`usePrefersReducedMotion()` do `shared/`, que só repassa o booleano) e deixa a regra
testável sem renderizar nada — `storyteller-pacing.test.ts` cobre os dois caminhos. Um
flag booleano na store espalharia a decisão por dois lugares (quem liga e quem lê) para
resolver o mesmo requisito WCAG 2.2.2.

## `app/api/chat/route.ts` continua intencionalmente NÃO criado

**Decisão:** a Fase 5 fecha sem o endpoint de chat de IA. Ele permanece como TODO
documentado (`docs/architecture.md`), não como arquivo vazio.

**Por quê:** coerente com a decisão já registrada na Fase 1 — não deixar endpoint morto no
código sem consumidor. O escopo desta fase, fechado com o usuário, é o motor de roteiros
guiados; o chat é opcional e viria depois.

---

# Decisões — Ajustes de renderização do estúdio 3D (Fase 4)

## Z-fighting resolvido por separação física, não por `polygonOffset`

**Decisão:** as superfícies coplanares do estúdio foram afastadas no eixo de profundidade
em vez de receberem `polygonOffset`/`renderOrder`. No `voxel-whiteboard.tsx`, a chapa
branca passou de `position.z 0.015`/espessura `0.02` para `0.02`/`0.04`, as capinhas de
canto de `0.01` para `0.015`, e o `<Html transform>` do `WhiteboardCanvas` de `0.03` para
`0.05`. O mesmo racional vale para o piso do estúdio.

**Por quê:** `polygonOffset` é um ajuste de rasterização que mascara o sintoma e continua
frágil conforme a câmera se aproxima ou o `near`/`far` muda; separar as geometrias resolve
na origem, custa nada em performance e permanece correto em qualquer ângulo — inclusive
nos waypoints espelhados. Os offsets estão comentados no código justamente para que
ninguém os "arrume" de volta para o mesmo plano.

**Efeito colateral desejado:** a chapa deixou de ser envernizada (`roughness` 0.15 → 0.55,
`metalness` 0.1 → 0) porque o brilho especular sobre o `<Html>` embutido lavava o traço do
Rough.js; um quadro branco real é fosco.

## Visibilidade das paredes laterais é função pura, fora do R3F

**Decisão:** a regra de qual parede lateral esconder mora em
`features/scene-3d/lib/side-wall-visibility.ts`, com teste próprio, e
`studio-side-walls.tsx` só consome o resultado.

**Por quê:** é geometria pura (ângulo da câmera → quais paredes ocluem a cena), não estado
de renderização. Fora do componente, ela é testável em jsdom sem WebGL — mesmo critério
usado para `scene-waypoint-config.ts`.

---

# Nota de reconciliação — merge das duas implementações da Fase 5

Duas máquinas implementaram a Fase 5 de forma independente a partir do mesmo commit-base
(`1ff9e87`), produzindo arquiteturas incompatíveis. A reconciliação adotou a versão do
`origin` como canônica para o Storyteller (`core/state/storyteller-store.ts` +
`useStoryOrchestrator` + `dialogue-store`), e descartou a versão local
(`features/storyteller/state/storyteller-store.ts`, `core/data/story-scripts/`,
`IStoryOrchestrator`, `story-step.ts`) — que nunca chegou a ser montada em `app/page.tsx`.

Os fixes locais de `scene-3d` (z-fighting, câmeras espelhadas, reframe do waypoint da mesa,
sync da aba ativa, `side-wall-visibility.ts`) foram preservados, e `voxel-whiteboard.tsx`
foi reconciliado à mão: arquitetura desacoplada do `origin` (lê `elements` de
`useWhiteboardStore`) com os offsets de z-fighting locais aplicados por cima.

