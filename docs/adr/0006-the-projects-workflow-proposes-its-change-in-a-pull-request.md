# ADR-0006: O workflow dos projetos em destaque propõe a mudança num pull request

## Status

Aceito (2026-12-28). Emendado (2026-12-28): o texto de cada projeto passou a vir só do
`.github/profile-card.md` dele, e os cards guardados neste repositório saíram. Emendado de novo (2026-12-28): o
disparo dos checks pelo workflow foi substituído pelo
[ADR-0008](0008-the-bot-pull-request-checks-run-after-the-owner-approves-them.md). O resto da
decisão é o mesmo.

## Contexto

O README mostra os projetos em destaque (`wordlists-pt-br` e `hydraleak`) entre marcadores
`<!-- project:dono/repositorio -->`. O workflow `.github/workflows/projects.yml` roda todo dia, lê cada projeto e
reescreve o bloco dele com o card do projeto, a versão publicada, as contagens de arquivos e os selos. Até aqui ele
fazia o commit direto na `main`, o que a `main` protegida do
[ADR-0003](0003-every-change-starts-as-an-issue-and-reaches-main-through-a-pull-request.md) não aceita.

Um pull request aberto com o token do workflow não dispara outros workflows, então os checks obrigatórios não rodariam
sozinhos nele. O GitHub mudou essa regra em 2026
([ADR-0008](0008-the-bot-pull-request-checks-run-after-the-owner-approves-them.md)).

## Decisão

- **O workflow não escreve na `main`.** Quando o README muda, `scripts/open-projects-pr.sh` põe a mudança na branch
  `bot/projetos`, num commit feito pela API do GitHub, que o assina, e abre um pull request com o título
  `docs(destaque): atualiza o progresso dos projetos`. O dono confere e faz o merge.
- **Os checks rodam depois que o dono aprova as execuções** no pull request
  ([ADR-0008](0008-the-bot-pull-request-checks-run-after-the-owner-approves-them.md)). O workflow
  os disparava com `gh workflow run`, e o GitHub não os ligava ao pull request.
- **Esse pull request não tem issue.** O check `flow` só o aceita do autor `github-actions[bot]`, na branch
  `bot/projetos` e deste repositório, e confere o título e a assinatura de IA.
- **Um pull request por vez.** Se já há um aberto com o mesmo texto, o workflow não faz nada; se o texto mudou, ele fecha
  o antigo e abre outro.
- **O texto de cada projeto** vem do `.github/profile-card.md` do próprio projeto, em inglês
  ([ADR-0002](0002-documentation-is-in-portuguese-and-the-profile-is-in-english.md)), e muda no pull request de lá. Um
  projeto sem esse arquivo fica com o bloco do README como está, e o workflow diz isso no log.
- O repositório permite que o GitHub Actions abra pull requests (Settings, Actions, "Allow GitHub Actions to create and
  approve pull requests").

## Consequências

- Nenhuma mudança chega ao perfil sem passar pelos checks e pelo dono.
- O perfil só muda depois do merge, e um pull request do workflow pode ficar dias aberto.
- A permissão para o GitHub Actions abrir pull requests vale para todos os workflows do repositório.
- Em repositório público, o GitHub desliga a rodada diária depois de 60 dias sem atividade. Ele avisa por e-mail, e é
  só ligá-la de novo.

## Rever quando

O GitHub passar a rodar os checks em pull requests abertos pelo token do workflow, ou os projetos em destaque deixarem
de mudar.
