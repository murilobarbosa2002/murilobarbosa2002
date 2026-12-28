# ADR-0003: Toda mudança começa numa issue e entra na `main` por um pull request

## Status

Aceito (2026-12-28)

## Contexto

Até aqui, as mudanças entravam direto na `main`, sem issue e sem conferência do caminho. Foi assim que um envio forçado
na `main`, para juntar o histórico num commit só, fechou os dois pull requests do Dependabot
([registro](../bugs/README.md#o-envio-forçado-da-main-fechou-os-pull-requests-do-dependabot)). Os outros repositórios do
dono seguem um fluxo com issue, branch e pull request, e as mesmas regras servem aqui.

## Decisão

- **Toda mudança começa numa issue,** com o título `tipo(escopo): descrição`, em português, com os tipos dos commits
  ([ADR-0004](0004-commit-messages-are-in-portuguese-detailed-and-checked.md)). Um problema achado no meio de outra
  tarefa ganha a sua issue.
- **Uma branch por issue,** `tipo/N-descricao`, numa worktree nova, a partir da `main` atualizada. Nenhum commit é feito
  na `main`, e o que já foi enviado não se reescreve.
- **Toda branch entra na `main` por um pull request** cujo texto começa por `Closes #N`, com o CI verde. O merge é só
  "Create a merge commit", feito por quem abriu o pull request. A branch é apagada depois do merge.
- **A `main` é protegida no GitHub:** exige pull request, os checks `checks` e `flow` verdes, a branch em dia com a
  `main` e as conversas resolvidas, vale também para o dono, e recusa envio forçado e a remoção da branch.
- **Nenhum workflow escreve na `main`.** O dos projetos em destaque abre um pull request
  ([ADR-0006](0006-the-projects-workflow-proposes-its-change-in-a-pull-request.md)).
- **As travas:** os hooks `pre-commit` e `pre-push` e o check `flow`, em `scripts/check-flow.mjs`. O passo a passo está
  em [issues, branches e pull requests](../contributing/issues-branches-and-pull-requests.md).
- **Exceções:** os pull requests do Dependabot e o do workflow dos projetos em destaque não têm issue.

## Consequências

- Toda mudança tem um motivo escrito e passa pelos mesmos checks antes de chegar ao perfil.
- Uma correção de uma palavra no README custa uma issue, uma branch e um pull request.
- O check `flow` roda a versão do pull request, então um pull request que muda o próprio check pode se aprovar sozinho:
  quem revisa olha.

## Rever quando

O repositório ganhar outras pessoas com permissão de escrita, o que pede revisão obrigatória, ou o custo do fluxo passar
a impedir correções pequenas.
