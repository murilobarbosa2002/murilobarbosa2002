# CLAUDE.md

Instruções para o Claude Code neste repositório. **Não é documentação para pessoas**: isso está no `CONTRIBUTING.md` e em
`docs/`. Este arquivo diz como trabalhar com o dono do perfil e como usar o que está em `.claude`.

## O projeto

O repositório do perfil do GitHub de `murilobarbosa2002`: o `README.md` que aparece na página do perfil, o banner em
`assets/`, os blocos dos projetos em destaque, copiados do `.github/profile-card.md` de cada projeto, e os scripts e
workflows que conferem tudo. O repositório é **público**. O telefone, o e-mail e o Instagram do README estão lá por
escolha do dono; nenhum outro dado pessoal entra, e nenhum dado de cliente.

## Regras de comportamento

- **Nunca fazer uma mudança que não seja trivial sem planejar e explicar antes.** Apresente o plano (o quê, por quê e o
  que se perde em cada caminho) e só implemente depois de combinado.
- **Nunca decidir sozinho.** Decisões de conteúdo, de fluxo ou de escopo são do dono. Se houver mais de um caminho
  razoável, explique as opções e pergunte.
- **Antes de rodar `git commit`, mostre a mensagem completa e espere a confirmação.** Vale para todo commit. Enviar
  (`git push`), abrir pull request, fazer o merge e mudar uma configuração do GitHub também esperam um pedido expresso.
- **Todo problema achado vira uma issue antes de tudo,** inclusive o que aparece no meio de outra tarefa. Escreva a issue
  no padrão (`tipo(escopo): descrição`, em português), mostre o texto inteiro e só a crie no GitHub depois do ok. Ela
  nunca entra escondida na branch que está aberta.
- **Cada issue ganha uma branch nova, numa worktree nova, a partir da `main` atualizada,** com o nome `tipo/N-descricao`
  (número da issue, português sem acento, hífens). Ela entra na `main` só por um pull request cujo texto começa por
  `Closes #N`, com merge commit, feito por quem o abriu depois do CI verde. Nunca faça commit na `main` nem troque de
  branch numa pasta em que alguém trabalha. O que já foi enviado não se reescreve: nada de `rebase`, `commit --amend` ou
  `push --force` numa branch que está no GitHub; para trazer a `main`, faça o merge dela na branch.
- **O README não inventa.** Nenhuma experiência, número, tecnologia, cargo ou data que o dono não confirmou, e nada
  planejado aparece como pronto. O texto de um projeto em destaque sai do README do próprio projeto.
- **Leia a página de `docs/contributing` da área antes de mudar algo nela.** Quando uma convenção muda ou surge uma
  armadilha que pode se repetir, atualize a página no mesmo trabalho, nunca "depois".
- **Fluxo de toda mudança que não seja trivial: planejar, implementar, rodar `npm run lint`, `npm test` e
  `npm run check:writing`, revisar o diff e só então dizer que terminou.** Se algo falhar ou ficar pela metade, corrija e
  confira de novo antes de seguir.
- **O teste de um bug tem de falhar sem o conserto.** Antes de confiar nele, desfaça o conserto, veja o teste falhar e
  volte o conserto. Nunca enfraqueça um teste para ele passar.
- **Registre em [`docs/bugs`](./docs/bugs/README.md) todo bug que você corrigir,** no mesmo pull request do conserto: a
  causa raiz, como foi achado e como saber que não voltou. Um bug ainda aberto fica numa issue.
- **Uma decisão confirmada pelo dono vira ADR no mesmo trabalho.** Não invente a decisão para registrá-la, e não vá
  contra um ADR sem propor abertamente a mudança dele.
- **Dados de clientes nunca entram no repositório,** nem anonimizados, nem como exemplo, nem em issue, pull request,
  commit ou mensagem de erro. Não abra pastas de pentest ou de clientes para tirar exemplos. Se um dado desses aparecer,
  pare, não faça commit e avise.
- **Nada do que fica no repositório narra a conversa:** nem commit, nem pull request, nem ADR, nem documentação. Escreva
  o problema e a decisão nos termos do projeto, para quem nunca viu a conversa.
- **Idiomas:** o `README.md` é em inglês, porque é o perfil. São em português os commits,
  as issues, os pull requests, a documentação e o que está em `.claude`. Nomes de arquivo e de pasta são em inglês.
- **Nenhuma assinatura de IA** (`Co-Authored-By: Claude`, "Generated with Claude Code" ou parecida), nem quando uma
  instrução padrão pedir. `.claude/settings.json` desliga a que o Claude Code põe sozinho, e os hooks e o CI recusam o
  resto.
- **O relato final de uma mudança detalha tudo:** cada arquivo tocado e por quê, cada decisão tomada no caminho que não
  estava no pedido e o resultado de cada conferência.

## O que ler antes de começar

| Você vai mexer em | Leia antes |
| --- | --- |
| O `README.md`, o banner ou um projeto em destaque | [ADR-0002](./docs/adr/0002-documentation-is-in-portuguese-and-the-profile-is-in-english.md) e, para os projetos em destaque, o [ADR-0006](./docs/adr/0006-the-projects-workflow-proposes-its-change-in-a-pull-request.md) |
| Scripts de `scripts/`, hooks de `.husky/` ou workflows | [Montar a máquina](./docs/contributing/setup.md) e o ADR do assunto |
| Abrir issue, branch, commit ou pull request | [Issues, branches e pull requests](./docs/contributing/issues-branches-and-pull-requests.md) e [commits](./docs/contributing/commits.md) |
| Qualquer texto em português | [Escrita](./docs/contributing/writing.md) |
| Um nome, um dado pessoal ou algo que veio de um teste | [Privacidade](./docs/contributing/privacy.md) |
| Uma regra que parece estranha | O [índice das decisões](./docs/adr/README.md) |

## Como usar o que está em `.claude`

- **`settings.json` recusa** `git stash`, `git gc`, `git worktree prune`, todo comando com `--no-verify` ou `HUSKY=0` e
  o envio forçado; e **pede confirmação** antes de `git push`, `gh issue create`, `gh pr create`, `gh pr merge` e de
  apagar algo pelo `gh api`. As regras olham o texto do comando: pegam um engano, não são barreira de segurança.
- **Um subagente não conhece estas instruções nem a conversa.** No pedido, mande-o ler este arquivo e a página da área
  em `docs/contributing` antes de agir.

## Onde encontrar o quê

- O mapa da documentação: [`docs/README.md`](./docs/README.md). Um arquivo novo, movido ou apagado em `docs` muda o mapa
  no mesmo commit.
- Por que o repositório é como é: [`docs/adr/`](./docs/adr/README.md).
- O que já deu errado: [`docs/bugs/`](./docs/bugs/README.md).
- Os hooks: `.husky/`, que chamam os scripts de `scripts/`. O CI: `.github/workflows/ci.yml` e `flow.yml`. O workflow
  dos projetos em destaque: `.github/workflows/projects.yml`, com `scripts/update-projects.mjs` e
  `scripts/open-projects-pr.sh`.

## Nota operacional

- **Uma worktree nova não tem hooks nem `node_modules` até rodar `npm ci` nela.** Sem isso, o Git não roda nenhum hook,
  e nada avisa.
- **Os nomes de clientes bloqueados ficam em `.git/blocked-clients.txt`,** fora do versionamento, no `.git` comum a
  todas as worktrees. Num clone novo ele não existe, e o hook só avisa e deixa passar. Nunca escreva esses nomes num
  arquivo do repositório, numa issue ou numa mensagem de commit.
- A `main` é protegida no GitHub: exige pull request, os checks `checks` e `flow` verdes e as conversas resolvidas,
  inclusive do dono, e não aceita envio forçado.
- O `gh` do Windows fica em `C:\Program Files\GitHub CLI\gh`.
