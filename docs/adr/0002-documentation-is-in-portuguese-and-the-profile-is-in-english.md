# ADR-0002: A documentação é em português, e o perfil, em inglês

## Status

Aceito (2026-12-28)

## Contexto

O `README.md` deste repositório é a página do perfil no GitHub, lida por recrutadores e pela comunidade de vários países.
Os outros repositórios do dono, como o `wordlists-pt-br` e o `hydraleak`, documentam o trabalho em português, e quem
trabalha num sabe trabalhar no outro com as mesmas regras.

## Decisão

- **Em inglês:** o `README.md` e os cards de `projects/`, que viram parte dele. O texto que o perfil copia de outro
  repositório, como `.github/profile-card.md`, também é em inglês.
- **Em português:** a documentação, os ADRs, o `CLAUDE.md`, o `CONTRIBUTING.md`, o que está em `.claude`, as issues, os
  pull requests, os commits e as mensagens dos scripts.
- **Em inglês:** todo nome de arquivo e de pasta. A branch não é arquivo: segue o
  [ADR-0003](0003-every-change-starts-as-an-issue-and-reaches-main-through-a-pull-request.md), em português.
- `scripts/check-writing.mjs` confere a escrita dos textos em português e deixa de fora o `README.md` e `projects/`.

## Consequências

- O perfil fala com quem não lê português, e o trabalho em volta dele segue o padrão dos outros repositórios.
- Uma mudança no README costuma pedir texto nas duas línguas: a mudança em inglês e o commit e o pull request em
  português.
- Nenhuma ferramenta confere o idioma: quem revisa confere.

## Rever quando

O perfil passar a ser em português, ou o trabalho dos outros repositórios passar a ser em inglês.
