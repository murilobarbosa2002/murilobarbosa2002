# Commits

```text
docs(banner): troca o roxo pelo ciano do resto da página

O roxo do banner antigo sumia no tema escuro do GitHub, e o nome ficava
difícil de ler. O ciano já é a cor de destaque dos selos e dos títulos.
```

- **Cabeçalho:** `tipo(escopo): descrição`, com até 72 caracteres. O escopo é opcional, com letras minúsculas sem
  acento, números e hífens.
- **Tipos:** `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `style`, `perf`, `build`, `ci` e `revert`.
- **Português,** no cabeçalho e no corpo. Nome de arquivo, comando e código ficam como são.
- **Corpo obrigatório,** com pelo menos 100 caracteres, depois de uma linha em branco, e linhas de até 100: o que estava
  errado ou faltava, o que muda e por quê. Como escrevê-lo está em [escrita](writing.md).
- **Sem atribuição de IA:** nenhum `Co-Authored-By` de IA e nenhum "Generated with". Quem faz o commit responde por ele.
- **Nenhum dado de cliente,** também na mensagem ([privacidade](privacy.md)).
- **Um assunto por commit,** e todo commit passa nos testes.

O porquê está no [ADR-0004](../adr/0004-commit-messages-are-in-portuguese-detailed-and-checked.md).

## O que confere

- **O hook `commit-msg`** recusa o commit fora do padrão: `scripts/check-ai-attribution.mjs` confere a atribuição de IA;
  `scripts/block-client-terms.mjs`, os nomes de clientes; e o commitlint, com `commitlint.config.mjs`, o formato e os
  tamanhos.
- **O check `checks`** repete no pull request o commitlint e a atribuição de IA, commit a commit.
- **Nada confere** o idioma nem se o corpo explica de fato.

O commitlint deixa passar sem conferência as mensagens que o `git` e o GitHub escrevem, como as que começam por
`Merge pull request` e `Revert`, e as do Dependabot, reconhecidas pela linha `Signed-off-by: dependabot[bot]`.

Se o hook recusar uma mensagem que está certa, corrija a regra numa issue. Não use `--no-verify` nem `HUSKY=0`.
