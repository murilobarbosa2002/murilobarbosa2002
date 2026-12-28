#!/usr/bin/env node
// Bloqueia atribuição de IA em mensagens de commit e no texto de pull requests (coautoria, "Generated with ...").
// Uso:
//   node scripts/check-ai-attribution.mjs <arquivo-da-mensagem>   (hook commit-msg)
//   node scripts/check-ai-attribution.mjs --range <de>..<até>      (CI)
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const AI = "claude|anthropic|openai|chatgpt|gpt-\\d|copilot|codex|gemini|cursor|devin|windsurf|codeium|tabnine|aider";

const RULES = [
  // Trailers de coautoria ou geração que citam uma IA
  new RegExp(`^\\s*(co-authored-by|generated-by|assisted-by|ai-assisted-by|made-with)\\s*:.*(${AI})`, "im"),
  // Linhas do tipo "Generated with Claude Code" ou "🤖 Generated with ..."
  new RegExp(`^.*generated (with|by)\\b.*(${AI})`, "im"),
  // E-mails de bots de IA
  /noreply@anthropic\.com|noreply@openai\.com|copilot@github\.com/i,
];

export function findAttribution(text) {
  return RULES.map((rule) => text.match(rule)?.[0]?.trim()).filter(Boolean);
}

function report(label, issues) {
  console.error(`\n✖ ${label}: atribuição de IA não é permitida neste repositório.`);
  for (const line of issues) console.error(`  → ${line}`);
  console.error("  Remova a linha da mensagem e faça o commit de novo.\n");
}

function main(args) {
  let failed = false;
  if (args[0] === "--range") {
    const shas = execFileSync("git", ["rev-list", args[1]], { encoding: "utf8" }).split("\n").filter(Boolean);
    for (const sha of shas) {
      const issues = findAttribution(execFileSync("git", ["log", "-1", "--format=%B", sha], { encoding: "utf8" }));
      if (issues.length) {
        report(`commit ${sha.slice(0, 7)}`, issues);
        failed = true;
      }
    }
    if (!failed) console.log(`✔ ${shas.length} commit(s) sem atribuição de IA.`);
  } else if (args[0]) {
    const issues = findAttribution(readFileSync(args[0], "utf8"));
    if (issues.length) {
      report("mensagem de commit", issues);
      failed = true;
    }
  } else {
    console.error("Uso: check-ai-attribution.mjs <arquivo> | --range <de>..<até>");
    return 2;
  }
  return failed ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exit(main(process.argv.slice(2)));
}
