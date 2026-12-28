# Issues, branches e pull requests

Toda mudança começa numa issue, ganha uma branch com o número dela e entra na `main` por um pull request que a fecha. O
porquê está no [ADR-0003](../adr/0003-every-change-starts-as-an-issue-and-reaches-main-through-a-pull-request.md).

## O caminho de uma mudança

1. **Abra a issue** com o modelo que couber e o título no padrão.
2. **Crie a branch da issue** a partir da `main` atualizada, numa worktree própria, e rode `npm ci` nela
   ([montar a máquina](setup.md#uma-worktree-por-issue)).
3. **Faça os commits** como diz a página de [commits](commits.md).
4. **Confira** com `npm run lint`, `npm test` e `npm run check:writing`, e revise o diff.
5. **Envie a branch:** `git push -u origin docs/42-troca-o-banner`.
6. **Abra o pull request** com `gh pr create`. A primeira linha do texto é `Closes #42`.
7. **Com o CI verde e as conversas resolvidas, faça o merge** com "Create a merge commit", o único tipo aceito. O
   GitHub fecha a issue e apaga a branch.

## A issue

- **Uma issue, um assunto.** Um problema achado no meio de outra tarefa vira outra issue.
- **O título tem a forma do cabeçalho de um commit:** `tipo(escopo): descrição`, em português, como
  `fix(banner): o texto sai cortado no celular`. Os tipos estão em [commits](commits.md). O escopo é opcional, com
  letras minúsculas sem acento, números e hífens. O limite é de 110 caracteres.
- **O texto diz o problema e o que se espera,** sem dado pessoal nem nome de cliente ([privacidade](privacy.md)).

## A branch

`tipo/N-descricao`: o tipo, o número da issue e a descrição em português, em minúsculas, sem acento e com hífens, como
`docs/42-troca-o-banner`.

- Escolha o nome antes do primeiro envio. Renomear a branch de um pull request aberto fecha o pull request.
- **O que já foi enviado não se reescreve:** nada de `rebase`, `commit --amend` ou `push --force`. Para trazer a `main`,
  faça o merge dela na branch: `git fetch origin` e `git merge origin/main`.

## O pull request

- **O título** segue o mesmo padrão da issue, com até 110 caracteres.
- **O texto começa por `Closes #N`,** com o número da issue da branch. `Closes` fica em inglês porque é a palavra que o
  GitHub entende para fechar a issue. O resto segue o modelo.
- **Sem assinatura de IA,** como nos commits.

## O que confere cada regra

| Regra | Na sua máquina | No GitHub |
| --- | --- | --- |
| Nenhum commit direto na `main` | Hook `pre-commit` | A proteção da `main` recusa o envio |
| Nenhum envio para a `main` | Hook `pre-push` | A proteção da `main` recusa |
| Nome da branch | Hook `pre-push` | Check `flow` |
| Mensagem de commit | Hook `commit-msg` | Check `checks` |
| Título, `Closes #N` e assinatura de IA no pull request | Nada | Check `flow` |
| A issue existe, está aberta, é a da branch e tem o título no padrão | Nada | Check `flow` |
| Nenhum envio forçado e nenhuma branch `main` apagada | Hook `pre-push` | A proteção da `main` |

As regras do `flow` e do hook de push estão em `scripts/check-flow.mjs`. O `flow` roda de novo quando o título ou o
texto do pull request muda, mas **não quando a issue muda:** depois de corrigir o título dela ou de reabri-la, rode o job
de novo.

**O que nada confere,** e quem revisa olha:

- o idioma, se a issue tem um assunto só e se o texto explica a mudança;
- uma atribuição de IA escrita de um jeito que as regras de `scripts/check-ai-attribution.mjs` não reconhecem;
- **uma mudança no próprio check.** O pull request roda a versão dele do workflow e do script, então um que mexe em
  `.github/` ou em `scripts/` pode se aprovar sozinho.

## Exceções

- **Os pull requests do Dependabot** não têm issue, e o `flow` passa sem conferir nada. Ele os reconhece pelo autor, e
  não pelo nome da branch, que qualquer um pode escolher.
- **O pull request do workflow dos projetos em destaque** não tem issue. O `flow` só o aceita do autor
  `github-actions[bot]`, na branch `bot/projetos` e deste repositório, e confere o título e a assinatura de IA
  ([ADR-0006](../adr/0006-the-projects-workflow-proposes-its-change-in-a-pull-request.md)). O GitHub segura o CI e o
  `flow` desse pull request até o dono aprovar as execuções nele
  ([ADR-0008](../adr/0008-the-bot-pull-request-checks-run-after-the-owner-approves-them.md)).
- **Num pull request vindo de um fork,** o nome da branch errado é só um aviso, porque trocá-lo fecharia o pull request.
- **O botão "Revert" do GitHub** cria uma branch fora do padrão, e o `flow` a recusa. Para desfazer algo, abra uma issue
  e use `git revert` na branch dela.

## Depois do merge

O GitHub apaga a branch do pull request. Falta remover a worktree e a branch local:

```bash
git worktree remove ../murilobarbosa2002-42
git branch -d docs/42-troca-o-banner
```
