# Conteúdo do museu

Tudo que você troca no museu está nesta pasta. Nenhum arquivo daqui tem código de 3D ou de interface.

| Quero mudar | Arquivo | Fotos e ícones |
|---|---|---|
| Projetos | `projects.ts` | `public/museum/projects/` |
| Posts e artigos | `posts.ts` | `public/museum/posts/` |
| Eventos do livro | `events.ts` | `public/museum/events/` |
| Trajetória e ferramentas | `career.ts` | `public/museum/items/` e `public/museum/skills/` |
| Nome, cargo e contatos | `profile.ts` | `public/museum/profile/` |
| História de uma sala | `rooms/<sala>.ts` | `public/museum/items/` |
| Conquistas | `achievements.ts` | `public/museum/items/` |
| Ordem das salas | `index.ts` | |

Mudou qualquer coisa? Atualize também a data `updatedAt` em `profile.ts`: ela avisa os buscadores para reler o site.

Depois de mudar, rode:

```bash
pnpm check:content
```

Se algo estiver errado, a mensagem diz onde e como corrigir. Exemplo: foto que não existe, link sem `https://`, texto que falta em um idioma ou parágrafo que não cabe na parede.

## Trocar um projeto

1. Ponha a imagem em `public/museum/projects/`.
2. Em `projects.ts`, mude `name`, `text`, `photo` e `link`.
3. Sem imagem? Apague a linha `photo` e use `item`, com o nome de um arquivo de `public/museum/items/` sem o `.png`.

Os posts funcionam igual, em `posts.ts`, com uma linha a mais: `note`, que diz de onde é e o ano. Sem foto, o quadro mostra o título do post.

Para acrescentar, copie um bloco `{ ... },` e mude o `id`. Para remover, apague o bloco. A parede se ajusta.

## Adicionar uma sala

1. Copie `rooms/origins.ts` com outro nome.
2. Troque o nome da constante, `id`, `name`, `item` e `story`. Apague `object`.
3. Para ter quadros, use `gallery: [ ... ]`, no mesmo formato dos projetos. Uma sala tem quadros ou objeto 3D, não os dois.
4. Em `index.ts`, importe a sala e coloque-a na lista, em qualquer posição antes de `contact`, que é sempre a última.

A primeira sala da lista abre mostrando o objeto ou os quadros; nas outras, a história vem primeiro. No fim da história, o botão principal mostra o objeto funcionando e segue. Em sala de quadros, ele para na parede.

## O que exige código

- **Objeto 3D novo:** um tipo em `types.ts`, um arquivo em `src/features/museum/objects/` e uma linha em `objects/index.ts`. O TypeScript avisa o que faltar.
- **Mudar texturas, materiais e luz:** `src/features/museum/theme/minecraft.ts`. Detalhes de cada objeto ficam no arquivo dele, em `objects/`, e os botões em `react/museum.module.css`.
