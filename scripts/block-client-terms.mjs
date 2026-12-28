#!/usr/bin/env node
// Recusa commit e envio com nome de cliente. A lista fica fora do versionamento, em .git/blocked-clients.txt
// (ou no nome antigo, .git/bloqueio-clientes.txt), uma linha por nome; o que vem depois de # é comentário.
// Uso:
//   node scripts/block-client-terms.mjs --staged             (hook pre-commit: o stage e o nome da branch)
//   node scripts/block-client-terms.mjs --message <arquivo>  (hook commit-msg)
//   node scripts/block-client-terms.mjs --push <remote>      (hook pre-push: lê as linhas do git na entrada padrão)
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const TERM_FILES = ["blocked-clients.txt", "bloqueio-clientes.txt"];
const NO_OBJECT = /^0+$/;
const GUIDE = "docs/contributing/privacy.md";

export function fold(text) {
  return text
    .normalize("NFD")
    .replace(/\p{M}|\p{Cf}/gu, "")
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .join(" ");
}

export function parseTerms(content) {
  return content
    .split(/\r?\n/)
    .map((line) => fold(line.split("#")[0]))
    .filter(Boolean);
}

const SEPARATORS = /[-_.]+/g;

export function findBlocked(text, terms) {
  const folded = fold(text);
  const spaced = fold(folded.replace(SEPARATORS, " "));
  const blocked = terms.filter((term) => folded.includes(term) || spaced.includes(fold(term.replace(SEPARATORS, " "))));
  return [...new Set(blocked)].sort();
}

export function readBothWays(buffer) {
  const withoutUtf16 = Buffer.from(buffer.filter((byte) => byte !== 0));
  return `${withoutUtf16.toString("utf8")}\n${withoutUtf16.toString("latin1")}`;
}

function git(...args) {
  return execFileSync("git", ["--no-replace-objects", ...args], { maxBuffer: 256 * 1024 * 1024 });
}

function readTerms() {
  const shared = git("rev-parse", "--path-format=absolute", "--git-common-dir").toString().trim();
  return TERM_FILES.map((name) => path.join(shared, name))
    .filter((file) => existsSync(file))
    .flatMap((file) => parseTerms(readBothWays(readFileSync(file))));
}

function addedLines(patch) {
  return patch
    .toString("latin1")
    .split("\n")
    .filter((line) => line.startsWith("+"))
    .map((line) => line.slice(1))
    .join("\n");
}

function changes(...command) {
  const names = git(...command, "--name-only", "-z").toString("utf8").split("\0").join("\n");
  const patch = git(...command, "--patch", "--text", "--no-color", "--no-ext-diff", "--no-textconv");
  return `${names}\n${readBothWays(Buffer.from(addedLines(patch), "latin1"))}`;
}

function stagedTexts() {
  return {
    "no nome da branch": git("branch", "--show-current").toString("utf8"),
    "no stage": changes("diff", "--cached", "--diff-filter=d"),
  };
}

function pushTexts(remote, lines) {
  const texts = {};
  for (const line of lines) {
    const [localRef, localObject, remoteRef] = line.trim().split(/\s+/);
    if (!remoteRef) continue;
    texts[`no nome ${remoteRef}`] = remoteRef;
    if (localRef === "(delete)" || NO_OBJECT.test(localObject)) continue;
    const unsent = git("rev-list", localObject, "--not", `--remotes=${remote}`).toString().split("\n").filter(Boolean);
    for (const commit of unsent) {
      const people = readBothWays(git("log", "-1", "--format=%an%n%ae%n%cn%n%ce%n%B", commit));
      texts[`no commit ${commit.slice(0, 8)}`] = `${people}\n${changes("log", "-1", "--format=", "--root", commit)}`;
    }
  }
  return texts;
}

function main(args) {
  const terms = readTerms();
  if (!terms.length) {
    console.error(
      `aviso: .git/${TERM_FILES[0]} não existe ou não tem nenhum nome; nomes de clientes não estão sendo checados ` +
        `(veja ${GUIDE})`,
    );
    return 0;
  }
  let action;
  let texts;
  if (args[0] === "--staged") {
    action = "Commit";
    texts = stagedTexts();
  } else if (args[0] === "--message" && args[1]) {
    action = "Commit";
    texts = { "na mensagem de commit": readBothWays(readFileSync(args[1])) };
  } else if (args[0] === "--push" && args[1]) {
    action = "Envio";
    texts = pushTexts(args[1], readFileSync(0, "utf8").split("\n").filter((line) => line.trim()));
  } else {
    console.error("uso: block-client-terms.mjs --staged | --message <arquivo> | --push <remote>");
    return 2;
  }
  let found = false;
  for (const [origin, text] of Object.entries(texts)) {
    const blocked = findBlocked(text, terms);
    if (!blocked.length) continue;
    found = true;
    console.error(`${action} recusado: termo bloqueado ${origin} (o contexto não é mostrado):`);
    for (const term of blocked) console.error(`  - ${term}`);
  }
  if (found) console.error(`Tire o nome do repositório público. Como tirar de um commit ou de uma branch: ${GUIDE}`);
  return found ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exit(main(process.argv.slice(2)));
}
