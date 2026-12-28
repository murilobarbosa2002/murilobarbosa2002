# Registro de bugs

Cada bug corrigido, com a causa raiz e como saber que não voltou
([ADR-0005](../adr/0005-every-fixed-bug-is-recorded-with-its-root-cause.md)). Um bug ainda aberto fica numa issue.

## Como registrar

Uma seção por bug, a mais nova primeiro, com estes campos:

```md
## O que aconteceu, numa frase

- **Quando:** AAAA-MM-DD
- **Como foi achado:** quem viu, onde e o que apareceu.
- **Causa raiz:** por que aconteceu, e não só o sintoma.
- **Conserto:** o que mudou, com o pull request.
- **Como saber que não voltou:** o teste, o check ou o comando.
- **O que não se sabe:** o que o registro da época não conta.
```

## Índice

| Bug | Área | Quando |
| --- | --- | --- |
| [O pull request do bot ficou sem os checks obrigatórios](#o-pull-request-do-bot-ficou-sem-os-checks-obrigatórios) | Destaque | 2026-12-28 |
| [O envio forçado da `main` fechou os pull requests do Dependabot](#o-envio-forçado-da-main-fechou-os-pull-requests-do-dependabot) | Fluxo | 2026-12-22 |

## O pull request do bot ficou sem os checks obrigatórios

- **Quando:** 2026-12-28
- **Como foi achado:** o workflow Projetos em destaque abriu o pull request #7, o primeiro dele com a `main` protegida.
  As execuções do CI e do `flow` que ele disparou passaram, mas `gh pr checks 7` não mostrou nenhum check, e o pull
  request ficou bloqueado (issue #8).
- **Causa raiz:** o [ADR-0006](../adr/0006-the-projects-workflow-proposes-its-change-in-a-pull-request.md) partia de que
  um pull request aberto com o token do workflow não cria nenhuma execução, e o workflow disparava os checks com
  `gh workflow run`. Em 2026, o GitHub passou a criar as execuções `pull_request` desse pull request e a segurá-las em
  `action_required` até alguém aprovar. O pull request não mostrou nem contou para a proteção da `main` as execuções
  disparadas à mão.
- **Conserto:** o workflow deixou de disparar os checks, e o dono aprova as execuções no pull request do bot
  ([ADR-0008](../adr/0008-the-bot-pull-request-checks-run-after-the-owner-approves-them.md), issue #8).
- **Como saber que não voltou:** depois de aprovar as execuções de um pull request do bot,
  `gh pr checks N --repo murilobarbosa2002/murilobarbosa2002` mostra `checks` e `flow`. Nenhum teste automático cobre
  isso, porque a regra é do GitHub.
- **O que não se sabe:** por que o GitHub não ligou ao pull request as execuções `workflow_dispatch`, que a API dava
  como dele (`pull_requests: [7]`).

## O envio forçado da main fechou os pull requests do Dependabot

- **Quando:** 2026-12-22
- **Como foi achado:** os pull requests #1 e #2, do Dependabot, apareceram fechados, com o evento `base_ref_force_pushed`
  na linha do tempo, e as branches deles ainda levavam o histórico antigo do repositório.
- **Causa raiz:** o histórico da `main` foi reescrito num commit só e enviado com `--force`. O histórico novo não tinha
  relação com a base dos dois pull requests, e o GitHub os fechou. Nada na `main` impedia o envio forçado.
- **Conserto:** a `main` passou a ser protegida, sem envio forçado, e o hook `pre-push` recusa qualquer envio para ela
  ([ADR-0003](../adr/0003-every-change-starts-as-an-issue-and-reaches-main-through-a-pull-request.md), issue #3).
- **Como saber que não voltou:** `gh api repos/murilobarbosa2002/murilobarbosa2002/branches/main/protection --jq
  .allow_force_pushes.enabled` mostra `false`, e `scripts/check-flow.test.mjs` confere que o hook recusa o envio para a
  `main`.
- **O que não se sabe:** um pedido `@dependabot reopen` nos dois pull requests não teve resposta. Os dois eram do
  commitizen, que saiu do repositório ([ADR-0004](../adr/0004-commit-messages-are-in-portuguese-detailed-and-checked.md)).
  A lista de contribuidores do GitHub ainda mostrava quem só aparecia no histórico antigo depois da reescrita.
