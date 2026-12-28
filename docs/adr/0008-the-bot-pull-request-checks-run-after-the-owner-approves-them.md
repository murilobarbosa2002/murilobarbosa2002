# ADR-0008: Os checks do pull request do bot rodam depois que o dono os aprova

## Status

Aceito (2026-12-28)

## Contexto

O workflow Projetos em destaque abre um pull request com o token do workflow
([ADR-0006](0006-the-projects-workflow-proposes-its-change-in-a-pull-request.md)), e a `main` só aceita o merge com os
checks `checks` e `flow` verdes. O ADR-0006 partia de que um pull request aberto com esse token não cria nenhuma
execução de workflow, e por isso o próprio workflow disparava o `ci.yml` e o `flow.yml` com `gh workflow run`.

O GitHub mudou essa regra em 2026: um pull request aberto ou atualizado com o token do workflow cria as execuções do
evento `pull_request`, mas as segura em `action_required` até alguém com acesso de escrita aprovar. No pull request #7,
as execuções disparadas pelo workflow passaram, mas o pull request não as mostrou nem as contou para a proteção da
`main`, e ficou bloqueado (issue #8).

## Decisão

- **O workflow não dispara mais os checks.** `scripts/open-projects-pr.sh` só abre o pull request, o `ci.yml` e o
  `flow.yml` deixam de aceitar `workflow_dispatch`, e o workflow perde a permissão `actions: write`.
- **O dono aprova as execuções no pull request do bot,** pelo botão que o GitHub mostra nele, quando confere o texto. Só
  então o CI e o `flow` rodam, e o merge fica liberado. O texto do pull request do bot lembra disso.
- **O bot continua com o token do workflow.** Um token pessoal ou de um GitHub App faria os checks rodarem sozinhos, mas
  teria de ser criado, guardado como segredo e trocado de tempos em tempos, e daria ao workflow um acesso que ele hoje
  não tem.

## Consequências

- Cada pull request do bot custa um clique a mais, na hora em que o dono já o confere.
- Nada do que o bot propõe roda no CI sem uma pessoa ver antes.
- Um pull request do bot que ninguém aprova fica bloqueado. Quando o texto muda, o bot fecha o antigo e abre outro, que
  também espera a aprovação.

## Rever quando

O GitHub voltar a rodar sozinho os workflows de um pull request aberto com o token do workflow, ou o clique em cada
pull request do bot pesar mais que manter um token.
