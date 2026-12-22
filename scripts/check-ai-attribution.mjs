#!/usr/bin/env node
// Bloqueia atribuição de IA em mensagens de commit (coautoria, "Generated with ...").
// Uso:
//   node scripts/check-ai-attribution.mjs <arquivo-da-mensagem>   (hook commit-msg)
//   node scripts/check-ai-attribution.mjs --range <de>..<até>      (CI)
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const AI = "claude|anthropic|openai|chatgpt|gpt-\\d|copilot|codex|gemini|cursor|devin|windsurf|codeium|tabnine|aider";

const RULES = [
  // Trailers de coautoria ou geração que citam uma IA
  new RegExp(`^\\s*(co-authored-by|generated-by|assisted-by|ai-assisted-by|made-with)\\s*:.*(${AI})`, "im"),
  // Linhas do tipo "Generated with Claude Code" ou "🤖 Generated with ..."
  new RegExp(`^.*generated (with|by)\\b.*(${AI})`, "im"),
  // E-mails de bots de IA
  /noreply@anthropic\.com|noreply@openai\.com|copilot@github\.com/i,
];

function findIssues(message) {
  return RULES.map((rule) => message.match(rule)?.[0]?.trim()).filter(Boolean);
}

function report(label, issues) {
  console.error(`\n✖ ${label}: atribuição de IA não é permitida neste repositório.`);
  for (const line of issues) console.error(`  → ${line}`);
  console.error("  Remova a linha da mensagem e faça o commit de novo.\n");
}

const args = process.argv.slice(2);
let failed = false;

if (args[0] === "--range") {
  const range = args[1];
  const shas = execFileSync("git", ["rev-list", range], { encoding: "utf8" }).split("\n").filter(Boolean);
  for (const sha of shas) {
    const message = execFileSync("git", ["log", "-1", "--format=%B", sha], { encoding: "utf8" });
    const issues = findIssues(message);
    if (issues.length) {
      report(`commit ${sha.slice(0, 7)}`, issues);
      failed = true;
    }
  }
  if (!failed) console.log(`✔ ${shas.length} commit(s) sem atribuição de IA.`);
} else if (args[0]) {
  const issues = findIssues(readFileSync(args[0], "utf8"));
  if (issues.length) {
    report("mensagem de commit", issues);
    failed = true;
  }
} else {
  console.error("Uso: check-ai-attribution.mjs <arquivo> | --range <de>..<até>");
  process.exit(2);
}

process.exit(failed ? 1 : 0);
