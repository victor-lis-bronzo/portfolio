# Decisões

As escolhas que valem hoje e o motivo de cada uma. As versões antigas do site, como o estúdio isométrico e o assistente de chat, ficam no histórico do Git.

## O museu é a página inicial

O museu 3D substituiu o estúdio isométrico em `/`. O endereço onde ele estreou, `/museum`, redireciona para a raiz.

O assistente de chat saiu junto, com a rota `/api/chat`. Ele só abria dentro do estúdio, e a rota ficaria pública e sem uso.

## Uma versão em texto, em endereço próprio

`/recruiter` conta a mesma história em uma página comum. O link pode ir direto no currículo, e buscadores e sistemas de triagem leem tudo sem executar o 3D.

## Um endereço por idioma

O idioma vem do endereço (`/` e `/pt`), não de uma preferência guardada no navegador. Assim o servidor já entrega o texto certo, e os buscadores enxergam as duas línguas.

## Conteúdo separado do código

Textos, projetos e eventos ficam em `src/content`, sem nada de 3D ou de interface. Trocar um projeto é editar um arquivo, e `pnpm check:content` aponta o que ficou errado.

Nome, cargo e links das duas páginas vêm de `src/content/profile.ts`, para uma não contradizer a outra.

## Camadas garantidas por teste

As regras do passeio não conhecem 3D nem React. Por isso são testadas sem navegador e funcionam também sem WebGL. O teste `architecture.test.ts` quebra se uma camada importar o que não pode.

## Um único aplicativo

O repositório já foi um monorepo com uma API separada. O site hoje é todo estático, então um aplicativo Next.js na raiz basta.

## Biome no lugar de ESLint e Prettier

Uma ferramenta só para estilo e formatação, com menos configuração para manter.

## Testes com Vitest, sem testes de ponta a ponta

As regras, o conteúdo e a interface são testados com Vitest e Testing Library. O desenho 3D é conferido à mão no navegador.

O `vitest.config.ts` desliga o `localStorage` nativo do Node (`--no-experimental-webstorage`), que entra em conflito com o do jsdom.

## Fim de linha LF em todos os arquivos

O `.gitattributes` fixa LF. Sem isso, o Git no Windows convertia os arquivos para CRLF e o Biome acusava erro em arquivos que ninguém mudou.
