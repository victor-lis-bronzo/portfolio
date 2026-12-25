# Arquitetura

O site tem duas páginas, cada uma com um endereço por idioma. Todas são estáticas, geradas no build.

| | Inglês | Português |
|---|---|---|
| Museu 3D | `/` | `/pt` |
| Versão em texto | `/recruiter` | `/pt/recruiter` |

```
src/
├── content/            # O que o dono do site edita. Sem código de 3D nem de interface
├── features/
│   ├── museum/
│   │   ├── rules/      # Passeio, rolagem, conquistas, validação. Funções puras
│   │   ├── theme/      # Texturas, cores e luz
│   │   ├── kit/        # Blocos e painéis usados para montar os objetos
│   │   ├── objects/    # Um arquivo por objeto 3D
│   │   ├── engine/     # Salas, câmera, ponteiro e desenho com Three.js
│   │   └── react/      # Botões, barra de itens, textos e avisos
│   ├── recruiter/      # Componentes da versão em texto
│   └── site/           # Títulos, dados estruturados e o conteúdo que os buscadores leem
├── core/               # Dados detalhados da versão em texto
├── shared/             # Endereços, idioma e utilitários
└── app/                # Rotas
```

## Museu

- **Camadas:** cada pasta só importa as de cima nesta lista: `content`, `rules`, `theme`, `kit`, `objects`, `engine`, `react`. O teste `architecture.test.ts` quebra se alguém furar a regra.
- **Sessão:** `rules/session.ts` guarda a sala, o parágrafo, o quadro aberto, a posição na parede e as conquistas. Não conhece 3D nem React. O motor e a interface leem a mesma sessão, então o passeio funciona também sem WebGL.
- **Rolagem da parede:** o motor informa quanto da parede cabe na tela (`fitWall`). Se não couber, a interface mostra a barra. Roda, arrasto, teclado e setas chamam a mesma função, `scrollBy`.
- **Conquistas:** ficam em `content/achievements.ts`. A sessão confere as regras a cada mudança e cada uma sai uma vez por visita.
- **Desempenho:** o Three.js só baixa no navegador, depois do texto, e a cena só é redesenhada quando algo muda.

## Versão em texto

Mostra tudo do museu em uma página comum: história, projetos, artigos, posts e eventos. `features/site/text-content.ts` junta os projetos e artigos detalhados de `core/data/` com o que está em `content/` e ainda não aparece lá. Quem acrescenta um post em `content/posts.ts` já o coloca nesta página.

O visual é uma sala do museu em duas dimensões, com as texturas, os itens e as cores do 3D: parede de quartzo, rodapé de madeira pela esquerda e o chão no fim. Está tudo em `features/recruiter/recruiter.module.css`. As cores comuns às duas páginas ficam em `app/globals.css`.

## Buscadores

- **Endereços:** `shared/i18n/routes.ts` é a única lista de páginas. O sitemap, os links entre idiomas e os endereços canônicos saem dela.
- **Dados estruturados:** `features/site/structured-data.ts` descreve a pessoa em schema.org, com o mesmo `@id` em todas as páginas, os perfis de `content/profile.ts` e os trabalhos. Só entra o que está visível no site.
- **Data:** `updatedAt`, em `content/profile.ts`, vira o `lastmod` do sitemap.
- **Search Console:** o site prova ao Google que é seu pela tag em `features/site/metadata.ts` e pelo arquivo `public/google*.html`. Mantenha os dois.

## Idioma

O idioma vem do endereço, então o servidor já entrega o texto certo. No museu, a troca muda o texto e o endereço sem recarregar, para a pessoa continuar na mesma sala. A escolha fica no `localStorage`, e quem escolheu português é levado a `/pt` ao abrir a raiz.
