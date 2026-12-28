# ADR-0001: Registrar as decisões

## Status

Aceito (2026-12-28)

## Contexto

O repositório tem regras que parecem estranhas para quem chega: o README em inglês e o resto em português, um workflow
que abre pull request em vez de fazer commit, um hook que lê uma lista fora do versionamento. Sem o motivo escrito, a
próxima pessoa desfaz a regra ou a segue sem saber quando ela deixa de valer.

## Decisão

Cada decisão que restringe o trabalho futuro, é cara de reverter ou vai contra o óbvio ganha um arquivo em `docs/adr/`,
com este modelo:

```md
# ADR-NNNN: A decisão, numa frase

## Status

Aceito (AAAA-MM-DD)

## Contexto

O problema, e por que a saída óbvia não funciona.

## Decisão

O que vale daqui em diante, e o arquivo ou o comando que garante isso.

## Consequências

O que fica mais fácil, o que fica mais difícil e o que a decisão não resolve.

## Rever quando

O fato que faria a decisão deixar de valer a pena.
```

O número é o próximo livre, o nome do arquivo descreve a decisão em inglês, e a linha entra no
[índice](README.md) no mesmo commit.

## Consequências

- Quem chega lê o porquê antes de mudar uma regra.
- Uma decisão nova custa um arquivo a mais no pull request.
- Nenhuma ferramenta confere se uma decisão importante ficou sem ADR: quem revisa confere.

## Rever quando

Os ADRs deixarem de ser lidos antes das mudanças, ou o repositório crescer a ponto de precisar de outro formato.
