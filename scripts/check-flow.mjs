#!/usr/bin/env node
// Confere o caminho de uma mudança: branch, pull request e issue.
// Uso:
//   node scripts/check-flow.mjs --not-on-main     (hook pre-commit: nenhum commit na main)
//   node scripts/check-flow.mjs --push            (hook pre-push: lê as linhas do git na entrada padrão)
//   node scripts/check-flow.mjs --pull-request    (CI: título, Closes #N, branch e issue)
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { findAttribution } from "./check-ai-attribution.mjs";

export const CHANGE_TYPES = ["feat", "fix", "docs", "refactor", "test", "chore", "style", "perf", "build", "ci", "revert"];
export const MAX_TITLE_LENGTH = 110;
export const MAIN_BRANCH = "main";
export const DEPENDABOT = "dependabot[bot]";
export const PROJECTS_BOT = "github-actions[bot]";
export const PROJECTS_BRANCH = "bot/projetos";
const GUIDE = "docs/contributing/issues-branches-and-pull-requests.md";
const ANY_TYPE = CHANGE_TYPES.join("|");
const TITLE = new RegExp(`^(?:${ANY_TYPE})(?:\\([a-z0-9][a-z0-9-]*\\))?!?: \\S.*$`);
const BRANCH = new RegExp(`^(?:${ANY_TYPE})/([1-9][0-9]*)-[a-z0-9]+(?:-[a-z0-9]+)*$`);
const CLOSING_LINE = /^Closes #([1-9][0-9]*)\b/;
const NO_OBJECT = /^0+$/;

export function findTitleProblems(title, owner) {
  const problems = [];
  if (!TITLE.test(title)) {
    problems.push(
      `o título ${owner} precisa ser tipo(escopo): descrição, com o escopo opcional, em minúsculas e sem acento, ` +
        `e um destes tipos: ${CHANGE_TYPES.join(", ")}`,
    );
  }
  if (title.length > MAX_TITLE_LENGTH) {
    problems.push(`o título ${owner} tem ${title.length} caracteres (máximo ${MAX_TITLE_LENGTH})`);
  }
  return problems;
}

export function readBranchIssue(branch) {
  const match = branch.match(BRANCH);
  return match ? Number(match[1]) : null;
}

export function readClosedIssue(body) {
  const match = (body ?? "").trimStart().match(CLOSING_LINE);
  return match ? Number(match[1]) : null;
}

export function findTextProblems(pullRequest) {
  const problems = findTitleProblems(pullRequest.title, "do pull request");
  if (readClosedIssue(pullRequest.body) === null) {
    problems.push("o texto do pull request precisa começar por Closes #N, com o número da issue");
  }
  for (const line of findAttribution(`${pullRequest.title}\n${pullRequest.body ?? ""}`)) {
    problems.push(`o pull request não pode ter atribuição de IA: ${line}`);
  }
  return problems;
}

export function findBranchProblems(branch, closedIssue) {
  const branchIssue = readBranchIssue(branch);
  if (branchIssue === null) {
    return ["a branch precisa se chamar tipo/N-descricao, em minúsculas, sem acento e com hífens"];
  }
  if (closedIssue !== null && branchIssue !== closedIssue) {
    return [`a branch é da issue #${branchIssue}, mas o texto fecha a #${closedIssue}`];
  }
  return [];
}

export function findIssueProblems(issue, number) {
  if (!issue) return [`a issue #${number} não existe neste repositório`];
  if (issue.pull_request) return [`#${number} é um pull request, e não uma issue`];
  const problems = findTitleProblems(issue.title, `da issue #${number}`);
  if (issue.state !== "open") problems.push(`a issue #${number} já está fechada`);
  return problems;
}

export function isProjectsPullRequest(pullRequest) {
  return pullRequest.author === PROJECTS_BOT && pullRequest.branch === PROJECTS_BRANCH && !pullRequest.isFromFork;
}

export function findPushProblems(line) {
  const [localRef, localObject, remoteRef] = line.trim().split(/\s+/);
  if (!remoteRef?.startsWith("refs/heads/")) return [];
  const branch = remoteRef.slice("refs/heads/".length);
  if (branch === MAIN_BRANCH) return [`a ${MAIN_BRANCH} só recebe pull requests: envie a branch da issue`];
  if (localRef === "(delete)" || NO_OBJECT.test(localObject ?? "")) return [];
  return findBranchProblems(branch, null);
}

async function github(path) {
  const response = await fetch(`${process.env.GITHUB_API_URL ?? "https://api.github.com"}${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${process.env.GH_TOKEN}`,
      "X-GitHub-Api-Version": "2022-11-28",
    },
  });
  if (response.status === 404 || response.status === 410) return null;
  if (!response.ok) throw new Error(`o GitHub respondeu ${response.status}`);
  return response.json();
}

function fromPayload(pullRequest, repository) {
  return {
    number: pullRequest.number,
    title: pullRequest.title,
    body: pullRequest.body ?? "",
    branch: pullRequest.head.ref,
    author: pullRequest.user.login,
    isFromFork: (pullRequest.head.repo?.full_name ?? null) !== repository,
  };
}

async function readPullRequest() {
  const repository = process.env.GITHUB_REPOSITORY;
  if (process.env.GITHUB_EVENT_NAME === "workflow_dispatch") {
    const branch = process.env.GITHUB_REF_NAME;
    const owner = repository.split("/")[0];
    const open = await github(`/repos/${repository}/pulls?state=open&head=${owner}:${encodeURIComponent(branch)}`);
    if (!open?.length) throw new Error(`nenhum pull request aberto da branch ${branch}`);
    return fromPayload(open[0], repository);
  }
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
  return fromPayload(event.pull_request, repository);
}

async function checkPullRequest() {
  const pullRequest = await readPullRequest();
  if (pullRequest.author === DEPENDABOT) {
    console.log("pull request do Dependabot: não tem issue nem branch no padrão, e nada foi conferido");
    return 0;
  }
  let problems;
  if (isProjectsPullRequest(pullRequest)) {
    problems = findTitleProblems(pullRequest.title, "do pull request");
    for (const line of findAttribution(`${pullRequest.title}\n${pullRequest.body}`)) {
      problems.push(`o pull request não pode ter atribuição de IA: ${line}`);
    }
    console.log("pull request do workflow dos projetos em destaque: não tem issue (ADR-0006)");
  } else {
    const closedIssue = readClosedIssue(pullRequest.body);
    problems = findTextProblems(pullRequest);
    const branchProblems = findBranchProblems(pullRequest.branch, closedIssue);
    if (pullRequest.isFromFork) {
      for (const problem of branchProblems) {
        console.log(`::warning::${problem}. Num fork isto é só um aviso: renomear a branch fecha o pull request`);
      }
    } else {
      problems.push(...branchProblems);
    }
    if (closedIssue !== null) {
      try {
        problems.push(...findIssueProblems(await github(`/repos/${process.env.GITHUB_REPOSITORY}/issues/${closedIssue}`), closedIssue));
      } catch (error) {
        problems.push(`não consegui ler a issue #${closedIssue} no GitHub (${error.message}): rode o job de novo`);
      }
    }
  }
  for (const problem of problems) console.log(`::error::${problem}`);
  if (problems.length) {
    console.log(`Como corrigir: ${GUIDE}`);
    return 1;
  }
  console.log("pull request no padrão");
  return 0;
}

function refuse(action, problems) {
  console.error(`${action} recusado:`);
  for (const problem of problems) console.error(`  - ${problem}`);
  console.error(`Como corrigir: ${GUIDE}`);
  return 1;
}

function checkNotOnMain() {
  const branch = execFileSync("git", ["branch", "--show-current"], { encoding: "utf8" }).trim();
  if (branch !== MAIN_BRANCH) return 0;
  return refuse("Commit", [
    `nenhum commit é feito na ${MAIN_BRANCH}: crie a branch da issue numa worktree nova a partir da origin/main`,
  ]);
}

function checkPush() {
  const problems = readFileSync(0, "utf8").split("\n").filter((line) => line.trim()).flatMap(findPushProblems);
  return problems.length ? refuse("Envio", problems) : 0;
}

async function main(args) {
  if (args[0] === "--pull-request") return checkPullRequest();
  if (args[0] === "--push") return checkPush();
  if (args[0] === "--not-on-main") return checkNotOnMain();
  console.error("uso: check-flow.mjs --not-on-main | --push | --pull-request");
  return 2;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).then(
    (code) => process.exit(code),
    (error) => {
      console.log(`::error::${error.message}`);
      process.exit(1);
    },
  );
}
