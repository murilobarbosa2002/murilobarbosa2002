# ADR-0004: As mensagens de commit são em português, detalhadas e conferidas

## Status

Aceito (2026-12-28)

## Contexto

Um commit como "Update README.md" não diz o que mudou nem por quê, e o histórico antigo deste repositório estava cheio
deles. Os outros repositórios do dono pedem cabeçalho curto, corpo que explica e nenhuma atribuição de IA. O commitizen
estava instalado só como assistente para escrever a mensagem: quem conferia as regras era o commitlint, e a versão nova
do commitizen pedia um Node mais novo que o da máquina.

## Decisão

- **Cabeçalho** `tipo(escopo): descrição`, com até 72 caracteres, um dos tipos `feat`, `fix`, `docs`, `refactor`,
  `test`, `chore`, `style`, `perf`, `build`, `ci` e `revert`, e o escopo opcional em minúsculas sem acento, números e
  hífens.
- **Corpo obrigatório,** com pelo menos 100 caracteres e linhas de até 100, em português.
- **Nenhuma atribuição de IA:** nem coautoria, nem "Generated with". Quem faz o commit responde por ele.
- **O padrão, e não a ferramenta:** o commitizen sai. As regras estão em `commitlint.config.mjs`, e a atribuição de IA,
  em `scripts/check-ai-attribution.mjs`. O hook `commit-msg` confere na máquina, e o check `checks` confere no pull
  request.
- As mensagens que o `git` e o GitHub escrevem (merge, revert) e as do Dependabot passam sem conferência.

## Consequências

- O histórico diz o porquê de cada mudança, e um commit sem corpo não entra.
- Não há assistente interativo: quem escreve a mensagem segue a página de [commits](../contributing/commits.md).
- Nenhuma ferramenta confere o idioma nem se o corpo explica de fato.

## Rever quando

O repositório ganhar outras pessoas que peçam um assistente, ou o commitlint deixar de ser mantido.
