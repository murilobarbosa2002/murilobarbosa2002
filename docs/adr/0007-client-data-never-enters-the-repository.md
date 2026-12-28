# ADR-0007: Dados de clientes nunca entram no repositório

## Status

Aceito (2026-12-28)

## Contexto

O dono faz pentests para clientes, e o perfil fala de segurança ofensiva. O repositório é público: um nome de cliente
num commit, numa issue ou num exemplo fica copiado em forks, caches e buscas, mesmo depois de apagado, e expõe o
cliente e o contrato.

## Decisão

- Nenhum dado de cliente ou de um teste entra no repositório, nem anonimizado, nem como exemplo: nome, domínio, IP,
  rota, achado ou captura de tela.
- `scripts/block-client-terms.mjs` recusa o commit e o envio que tenham um nome da lista local
  `.git/blocked-clients.txt`, fora do versionamento. Ele roda nos hooks `pre-commit`, `commit-msg` e `pre-push`.
- O passo a passo, e o que fazer se um nome entrar, está em [privacidade](../contributing/privacy.md).

## Consequências

- Um nome da lista não chega ao GitHub por um commit feito na máquina.
- A lista é da máquina: um clone novo começa sem ela, e o hook só avisa.
- O hook não vê o texto de issues e pull requests, nem um nome escrito de outro jeito.

## Rever quando

O repositório deixar de ser público, ou o GitHub passar a oferecer um bloqueio de termos para o repositório inteiro.
