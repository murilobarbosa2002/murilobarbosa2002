# Escrita

Vale para os textos em português: a documentação, os ADRs, o `CLAUDE.md`, o `CONTRIBUTING.md`, as issues, os pull
requests e os commits. O `README.md` e os cards de `projects/` são em inglês e seguem o
[ADR-0002](../adr/0002-documentation-is-in-portuguese-and-the-profile-is-in-english.md).

## Como escrever

- **Diga o fato.** Quem lê quer saber o que muda, por quê e onde. Corte a abertura que anuncia o que vem.
- **Frases curtas, na ordem direta.** Uma ideia por frase.
- **Nomeie a coisa:** o arquivo, o comando, o check. "Isso" e "essa questão" obrigam quem lê a voltar.
- **Escreva para quem nunca viu a conversa.** Nada de "como combinado" nem de quem pediu o quê.
- **Diga o que não foi verificado,** em vez de omitir.

## O que o `check:writing` recusa

`npm run check:writing` roda em todo `.md` versionado, menos o `README.md` e `projects/`. O hook `pre-commit` e o CI
rodam o mesmo. As regras estão em `scripts/check-writing.mjs`:

- frases de estoque, como "é importante notar", "em suma" e "desempenha um papel fundamental";
- palavras vagas, como "crucial", "inovador" e "sinergia": ponha a medida ou o fato;
- uma frase que termina num gerúndio depois da vírgula, como ", garantindo";
- emoji, seta, aspas curvas e travessão.

O que está entre crases, num bloco de código ou entre aspas retas não é conferido.
