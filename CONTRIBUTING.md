# Como contribuir

Este é o repositório do perfil do GitHub de `murilobarbosa2002`. O `README.md` é o que aparece na página do perfil.

## O caminho de uma mudança

1. **Abra uma issue** com o modelo que couber. O título é `tipo(escopo): descrição`, em português.
2. **Crie a branch da issue** numa worktree nova, a partir da `main` atualizada, e instale as dependências nela:

   ```bash
   git fetch origin
   git worktree add --no-track -b docs/42-descricao-curta ../murilobarbosa2002-42 origin/main
   cd ../murilobarbosa2002-42
   npm ci
   ```

3. **Faça os commits** em português, com cabeçalho de até 72 caracteres e um corpo de pelo menos 100 que diga o que
   muda e por quê.
4. **Confira:** `npm run lint`, `npm test` e `npm run check:writing`. Os hooks rodam o mesmo.
5. **Envie a branch e abra o pull request.** A primeira linha do texto é `Closes #42`.
6. **Com o CI verde e as conversas resolvidas, faça o merge** com "Create a merge commit", o único tipo aceito.

O detalhe está em [`docs/contributing`](docs/contributing/README.md), e o porquê de cada regra, em
[`docs/adr`](docs/adr/README.md).

## O que não entra

- Dado de cliente, de um teste ou de um sistema real, nem anonimizado.
- Atribuição de IA em commit ou pull request.
- No `README.md`, nada que não seja verdade hoje: nenhum número, cargo ou tecnologia sem confirmação, e nada planejado
  como se estivesse pronto.
