import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const README = path.join(ROOT, "README.md");
const CARDS_DIR = path.join(ROOT, "projects");
const REMOTE_CARD = ".github/profile-card.md";
const API = "https://api.github.com";
const BLOCK = /<!-- project:([\w.-]+\/[\w.-]+) -->[\s\S]*?<!-- \/project -->/g;

export function globToRegExp(glob) {
  let source = "";
  for (let i = 0; i < glob.length; i++) {
    const char = glob[i];
    if (char === "*" && glob[i + 1] === "*") {
      i++;
      if (glob[i + 1] === "/") {
        i++;
        source += "(?:.*/)?";
      } else {
        source += ".*";
      }
    } else if (char === "*") {
      source += "[^/]*";
    } else if (char === "?") {
      source += "[^/]";
    } else {
      source += char.replace(/[.+^${}()|[\]\\]/g, "\\$&");
    }
  }
  return new RegExp(`^${source}$`);
}

export function countFiles(files, glob) {
  const pattern = globToRegExp(glob);
  return files.filter((file) => pattern.test(file)).length;
}

export function renderTemplate(template, data) {
  const rendered = template
    .replace(/\{\{([#^])release\}\}([\s\S]*?)\{\{\/release\}\}/g, (_, kind, body) =>
      (kind === "#") === Boolean(data.release) ? body : "",
    )
    .replace(/\{\{release\}\}/g, data.release ?? "")
    .replace(/\{\{count:([^}]+)\}\}/g, (_, glob) => {
      const total = countFiles(data.files, glob.trim());
      if (total === 0) {
        throw new Error(`Nenhum arquivo bate com "${glob.trim()}". A pasta mudou de lugar?`);
      }
      return String(total);
    });
  const leftover = rendered.match(/\{\{[^}]*\}\}/);
  if (leftover) {
    throw new Error(`Marcador desconhecido no card: ${leftover[0]}`);
  }
  return rendered;
}

export function badges(repo, data) {
  const url = `https://github.com/${repo}`;
  const list = [];
  if (data.hasCi) {
    list.push(
      `[![CI](${url}/actions/workflows/ci.yml/badge.svg?branch=${data.branch})](${url}/actions/workflows/ci.yml)`,
    );
  }
  if (data.release) {
    list.push(
      `[![Release](https://img.shields.io/github/v/release/${repo}?include_prereleases&sort=semver)](${url}/releases)`,
    );
  }
  list.push(`[![Last commit](https://img.shields.io/github/last-commit/${repo})](${url}/commits)`);
  return list.join(" ");
}

export function renderBlock(repo, card, data) {
  const name = repo.split("/")[1];
  return [
    `<!-- project:${repo} -->`,
    "",
    `### [${name}](https://github.com/${repo})`,
    "",
    badges(repo, data),
    "",
    renderTemplate(card, data).trim(),
    "",
    "<!-- /project -->",
  ].join("\n");
}

export function findBlocks(readme) {
  return [...readme.matchAll(BLOCK)].map((match) => match[1]);
}

export function replaceBlocks(readme, rendered) {
  return readme.replace(BLOCK, (whole, repo) => rendered.get(repo) ?? whole);
}

async function github(pathname, { allow404 = false, raw = false } = {}) {
  const headers = {
    Accept: raw ? "application/vnd.github.raw+json" : "application/vnd.github+json",
    "User-Agent": "profile-readme-projects",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const response = await fetch(`${API}${pathname}`, { headers });
  if (allow404 && response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`O GitHub respondeu ${response.status} em ${pathname}`);
  }
  return raw ? response.text() : response.json();
}

async function projectData(repo) {
  const info = await github(`/repos/${repo}`);
  const branch = info.default_branch;
  const ref = encodeURIComponent(branch);
  const [releases, tree, remoteCard] = await Promise.all([
    github(`/repos/${repo}/releases?per_page=10`),
    github(`/repos/${repo}/git/trees/${ref}?recursive=1`),
    github(`/repos/${repo}/contents/${REMOTE_CARD}?ref=${ref}`, { allow404: true, raw: true }),
  ]);
  if (tree.truncated) {
    throw new Error(`A árvore de ${repo} veio cortada pela API; a contagem sairia errada.`);
  }
  const files = tree.tree.filter((entry) => entry.type === "blob").map((entry) => entry.path);
  const release = releases.find((item) => !item.draft)?.tag_name ?? null;
  return { branch, release, files, hasCi: files.includes(".github/workflows/ci.yml"), remoteCard };
}

async function localCard(repo) {
  const file = path.join(CARDS_DIR, `${repo.split("/")[1]}.md`);
  try {
    return await readFile(file, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") {
      return null;
    }
    throw error;
  }
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const readme = await readFile(README, "utf8");
  const repos = findBlocks(readme);
  if (repos.length === 0) {
    throw new Error("O README não tem nenhum bloco <!-- project:dono/repositorio -->.");
  }
  const rendered = new Map();
  for (const repo of repos) {
    const data = await projectData(repo);
    const card = data.remoteCard ?? (await localCard(repo));
    if (!card) {
      console.log(`${repo}: sem card, bloco mantido como está`);
      continue;
    }
    rendered.set(repo, renderBlock(repo, card, data));
    const source = data.remoteCard ? REMOTE_CARD : "local";
    console.log(`${repo}: card ${source}, release ${data.release ?? "nenhuma"}`);
  }
  const next = replaceBlocks(readme, rendered);
  if (next === readme) {
    console.log("README sem mudança.");
    return;
  }
  if (dryRun) {
    console.log(next);
    return;
  }
  await writeFile(README, next);
  console.log("README atualizado.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}
