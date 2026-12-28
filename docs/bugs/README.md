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
| [O envio forçado da `main` fechou os pull requests do Dependabot](#o-envio-forçado-da-main-fechou-os-pull-requests-do-dependabot) | Fluxo | 2026-12-22 |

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
