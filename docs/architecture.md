# Arquitetura

O site tem duas páginas: o museu 3D em `/` e a página do recrutador em `/recruiter`. As duas são estáticas, geradas no build.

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
│   └── recruiter/      # Componentes da página do recrutador
├── core/               # Dados e tipos da página do recrutador
├── shared/             # Idioma, componentes e utilitários
└── app/                # Rotas
```

## Museu

- **Camadas:** cada pasta só importa as de cima nesta lista: `content`, `rules`, `theme`, `kit`, `objects`, `engine`, `react`. O teste `architecture.test.ts` quebra se alguém furar a regra.
- **Sessão:** `rules/session.ts` guarda a sala, o parágrafo, o quadro aberto, a posição na parede e as conquistas. Não conhece 3D nem React. O motor e a interface leem a mesma sessão, então o passeio funciona também sem WebGL.
- **Rolagem da parede:** o motor informa quanto da parede cabe na tela (`fitWall`). Se não couber, a interface mostra a barra. Roda, arrasto, teclado e setas chamam a mesma função, `scrollBy`.
- **Conquistas:** ficam em `content/achievements.ts`. A sessão confere as regras a cada mudança e cada uma sai uma vez por visita.
- **Desempenho:** o Three.js só baixa no navegador, depois do texto, e a cena só é redesenhada quando algo muda.

## Página do recrutador

É simples de propósito, para leitura rápida, buscadores e sistemas de triagem de currículo. Nome, cargo e links vêm de `content/profile.ts`. Resumo, projetos detalhados, habilidades e artigos ficam em `core/data/`.

## Idioma

O servidor sempre gera a página em inglês. O idioma escolhido fica no `localStorage` e entra depois de a página carregar, para o HTML do servidor e o do navegador baterem.
