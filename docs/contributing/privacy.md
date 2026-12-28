# Privacidade

O repositório é público, e o que entra nele pode ser copiado e guardado por outros antes de ser apagado. O porquê das
regras está no [ADR-0007](../adr/0007-client-data-never-enters-the-repository.md).

## O que nunca entra

- **Dado de cliente ou de um teste:** nome, domínio, IP, rota, achado, captura de tela ou termo que só existe por causa
  de um cliente, nem anonimizado, nem como exemplo. Vale para arquivos, issues, pull requests e mensagens de commit.
- **Dado pessoal** além do que o dono escolheu mostrar no `README.md`: o telefone, o e-mail e o Instagram de contato.
- **Credencial,** token ou chave, mesmo vencida.

## A lista local de nomes bloqueados

`scripts/block-client-terms.mjs` recusa o commit e o envio que tenham um nome da lista em
`.git/blocked-clients.txt` (o nome antigo, `.git/bloqueio-clientes.txt`, também vale). O arquivo fica fora do
versionamento, no `.git` comum a todas as worktrees, então uma worktree nova já está coberta. Uma linha por nome; o que
vem depois de `#` é comentário. Maiúsculas, acentos, espaços repetidos e os separadores `-`, `_` e `.` não contam:
`cliente-exemplo` numa branch bate com `Cliente Exemplo` na lista.

Num clone novo o arquivo não existe, e o hook só avisa e deixa passar. Crie-o antes do primeiro commit. A lista de outro
repositório não vale aqui: cada um tem os seus clientes.

O hook confere o nome da branch, os arquivos e as linhas acrescentadas no stage, a mensagem de commit e, no envio, o
nome no GitHub e os autores, as mensagens e as mudanças dos commits que ainda não estão lá. Ele mostra qual nome achou,
e não o trecho em volta.

## O que o hook não vê

- Um nome escrito de outro jeito, abreviado ou dentro de uma imagem.
- O texto de uma issue ou de um pull request, que não passa por nenhum hook: quem escreve confere.

## Se um nome já entrou

Se o commit ainda não foi enviado, refaça-o sem o nome. Se já está no GitHub, não abra issue pública sobre isso: avise o
dono, que decide entre reescrever o histórico e pedir ao suporte do GitHub que apague as cópias em cache.
