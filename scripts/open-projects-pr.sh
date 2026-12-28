#!/usr/bin/env bash
# Propõe num pull request o README com os blocos dos projetos atualizados (ADR-0006).
# Roda no workflow "Projetos em destaque", depois de npm run update:projects.
set -euo pipefail

branch="bot/projetos"
repo="$GITHUB_REPOSITORY"
title="docs(destaque): atualiza o progresso dos projetos"
body="O workflow Projetos em destaque leu os repositórios dos projetos e atualizou no README
a versão, as contagens e os selos de cada um, a partir do .github/profile-card.md de cada projeto."
pr_body="O workflow **Projetos em destaque** abriu este pull request sozinho, sem issue, como diz o
[ADR-0006](../blob/main/docs/adr/0006-the-projects-workflow-proposes-its-change-in-a-pull-request.md).

O GitHub segura o CI e o \`flow\` deste pull request até alguém aprovar as execuções
([ADR-0008](../blob/main/docs/adr/0008-the-bot-pull-request-checks-run-after-the-owner-approves-them.md)).
Confira no README o texto de cada projeto, aprove as execuções e, com os checks verdes, faça o merge. Se um texto
estiver errado, corrija o \`.github/profile-card.md\` do projeto numa issue de lá e feche este pull request."

if git diff --quiet -- README.md; then
  echo "Nada mudou nos projetos."
  exit 0
fi

open_pr=$(gh pr list --repo "$repo" --head "$branch" --state open --json number --jq '.[0].number // empty')
if [ -n "$open_pr" ]; then
  proposed=$(gh api "repos/$repo/contents/README.md?ref=$branch" -H "Accept: application/vnd.github.raw+json")
  if [ "$proposed" = "$(cat README.md)" ]; then
    echo "O pull request #$open_pr já propõe este texto."
    exit 0
  fi
  gh pr close "$open_pr" --repo "$repo" --delete-branch \
    --comment "Substituído por um pull request com o texto mais novo dos projetos."
fi

base=$(git rev-parse HEAD)
if gh api "repos/$repo/git/ref/heads/$branch" >/dev/null 2>&1; then
  gh api -X PATCH "repos/$repo/git/refs/heads/$branch" -f sha="$base" -F force=true >/dev/null
else
  gh api "repos/$repo/git/refs" -f ref="refs/heads/$branch" -f sha="$base" >/dev/null
fi

# O commit vai pela API, e não por git push, para o GitHub assiná-lo (selo Verified).
jq -n \
  --arg repo "$repo" \
  --arg branch "$branch" \
  --arg head "$base" \
  --arg headline "$title" \
  --arg body "$body" \
  --arg readme "$(base64 -w0 README.md)" \
  '{
    query: "mutation($input: CreateCommitOnBranchInput!) { createCommitOnBranch(input: $input) { commit { url } } }",
    variables: { input: {
      branch: { repositoryNameWithOwner: $repo, branchName: $branch },
      expectedHeadOid: $head,
      message: { headline: $headline, body: $body },
      fileChanges: { additions: [ { path: "README.md", contents: $readme } ] }
    } }
  }' > "$RUNNER_TEMP/commit.json"
gh api graphql --input "$RUNNER_TEMP/commit.json" --jq '.data.createCommitOnBranch.commit.url'

# O GitHub segura os checks deste pull request até o dono aprová-los (ADR-0008).
gh pr create --repo "$repo" --base main --head "$branch" --title "$title" --body "$pr_body"
