# Montar a máquina

## O que instalar

- **Node.js** na versão LTS atual, que traz o `npm`. O CI usa a `lts/*`.
- **Git** com assinatura de commits ligada. Os commits da `main` saem com o selo Verified.
- **GitHub CLI** (`gh`), para abrir issues e pull requests.

Depois de clonar, rode `npm ci`. Ele instala as dependências e, pelo script `prepare`, liga os hooks do husky.

## Os hooks

| Hook | O que roda |
| --- | --- |
| `pre-commit` | Recusa commit na `main`, procura nomes de clientes no stage e roda o lint, a escrita e os testes |
| `commit-msg` | Atribuição de IA, nomes de clientes e o commitlint |
| `pre-push` | Recusa envio para a `main` e branch fora do padrão, e procura nomes de clientes nos commits que vão |

Os hooks ficam em `.husky/` e chamam os scripts de `scripts/`. Pular um hook com `--no-verify` ou `HUSKY=0` não é
aceito: se uma regra estiver errada, corrija-a numa issue.

## Uma worktree por issue

Cada issue tem a sua branch numa pasta própria, para não trocar de branch onde outra pessoa ou outro agente trabalha:

```bash
git fetch origin
git worktree add --no-track -b fix/42-descricao-curta ../murilobarbosa2002-42 origin/main
cd ../murilobarbosa2002-42
npm ci
```

**Sem o `npm ci`, a worktree não tem hooks:** o husky aponta o Git para `.husky/_`, que só existe depois da instalação,
e o Git não avisa quando a pasta falta. O `--no-track` impede que a branch nasça ligada à `main` do GitHub. No primeiro
envio, use `git push -u origin fix/42-descricao-curta`.

Quando o pull request for mergeado: `git worktree remove ../murilobarbosa2002-42` e `git branch -d fix/42-descricao-curta`.

## Os comandos de conferência

| Comando | O que faz |
| --- | --- |
| `npm run lint` | markdownlint em todos os `.md` |
| `npm test` | Os testes dos scripts, com o `node --test` |
| `npm run check:writing` | A escrita dos textos em português ([escrita](writing.md)) |
| `npm run update:projects` | Atualiza no `README.md` os blocos dos projetos em destaque, com a rede |
