# ADR-0005: Todo bug corrigido é registrado com a causa raiz

## Status

Aceito (2026-12-28)

## Contexto

Um conserto sem registro some no histórico. Quando o mesmo problema volta, ninguém lembra a causa nem como ele foi
achado, e o trabalho recomeça do zero.

## Decisão

- Todo bug corrigido ganha uma seção em [`docs/bugs/README.md`](../bugs/README.md), no mesmo pull request do conserto:
  o que aconteceu, como foi achado, a causa raiz, o conserto, como saber que não voltou e o que o registro não sabe.
- O teste de um bug tem de falhar sem o conserto.
- Um bug ainda aberto fica numa issue, e não no registro.

## Consequências

- A próxima pessoa acha a causa de um problema antes de repetir a investigação.
- Um conserto custa um texto a mais no pull request.
- Nenhuma ferramenta confere se um conserto foi registrado: quem revisa confere.

## Rever quando

O registro crescer a ponto de pedir um arquivo por categoria.
