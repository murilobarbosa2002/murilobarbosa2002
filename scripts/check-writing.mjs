#!/usr/bin/env node
// Recusa frase de estoque, emoji, seta, aspas curvas e travessão nos textos em português do repositório.
// O README.md e os cards de projects/ são em inglês (ADR-0002) e ficam de fora.
// Uso:
//   node scripts/check-writing.mjs              (todos os textos versionados)
//   node scripts/check-writing.mjs <arquivo>... (só esses)
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const GUIDE = "docs/contributing/writing.md";
const ENGLISH = /^(README\.md|projects\/)/;

const PATTERNS = [
  [String.raw`é importante (?:notar|destacar|ressaltar|lembrar|observar|mencionar|salientar)`, "corte a abertura e diga o fato"],
  [String.raw`vale (?:a pena )?(?:notar|destacar|ressaltar|lembrar|mencionar)`, "corte a abertura e diga o fato"],
  [String.raw`(?:tem|têm|desempenha|desempenham|exerce|exercem) um papel (?:fundamental|importante|essencial|central)`, "diga o que acontece sem isso"],
  [String.raw`no mundo (?:atual|de hoje|moderno)|em constante (?:evolução|transformação)`, "corte o contexto genérico"],
  [String.raw`crucia(?:l|is)|pivotal|multifacetad[oa]s?|inovador(?:a|es|as)?|sinergia|alavanc\p{L}+|potencializ\p{L}+`, "ponha a medida ou o fato"],
  [String.raw`em suma|em resumo|em conclusão`, "o texto já disse: corte o fecho"],
  [String.raw`não (?:é|são|se trata) (?:apenas|só|somente) [^.!?]{1,80}?,\s+(?:mas|é|são)`, "diga só o que é"],
  [String.raw`a verdade é que|aqui está o (?:ponto|segredo)|o que realmente importa`, "vá direto ao ponto"],
  [String.raw`(?:estudos|pesquisas) (?:mostram|apontam|indicam)|especialistas (?:dizem|afirmam|apontam)`, "cite a fonte com link"],
  [String.raw`espero ter ajudado|fico à disposição|ótima pergunta|conforme solicitado`, "resto de conversa: corte"],
  [String.raw`,\s+(?:garantindo|promovendo|fomentando|reforçando|destacando|ressaltando|evidenciando|possibilitando|proporcionando)`, "conte o efeito em outra frase, se ele for real"],
].map(([pattern, advice]) => {
  const start = pattern.startsWith(",") ? "" : "(?<!\\p{L})";
  return [new RegExp(`${start}(?:${pattern.replaceAll(" ", String.raw`\s+`)})(?!\\p{L})`, "giu"), advice];
});

const SYMBOLS = [
  [/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}]/gu, "sem emoji nem seta"],
  [/[\u201C\u201D\u2018\u2019]/g, "use aspas retas"],
  [/\u2014/g, "use vírgula, dois-pontos ou outra frase"],
];

const FRONT_MATTER = /^---\n[\s\S]*?\n---\n/;
const CODE = /```[\s\S]*?```|`[^`\n]*`/g;
const QUOTE = /"[^"]{1,200}"/g;

function blank(match) {
  return match.replace(/[^\n]/g, " ");
}

export function findProblems(text) {
  const prose = text.replace(FRONT_MATTER, blank).replace(CODE, blank);
  const unquoted = prose.replace(QUOTE, blank);
  const found = [];
  for (const [source, patterns] of [
    [prose, SYMBOLS],
    [unquoted, PATTERNS],
  ]) {
    for (const [pattern, advice] of patterns) {
      for (const match of source.matchAll(pattern)) {
        const line = source.slice(0, match.index).split("\n").length;
        found.push([line, match[0].split(/\s+/).join(" "), advice]);
      }
    }
  }
  return found.sort((a, b) => a[0] - b[0]);
}

function trackedTexts() {
  return execFileSync("git", ["ls-files", "*.md"], { encoding: "utf8" })
    .split("\n")
    .filter((file) => file && !ENGLISH.test(file));
}

function main(args) {
  const files = args.length ? args.filter((file) => !ENGLISH.test(file.replaceAll("\\", "/"))) : trackedTexts();
  let count = 0;
  for (const file of files) {
    for (const [line, excerpt, advice] of findProblems(readFileSync(file, "utf8").replaceAll("\r\n", "\n"))) {
      console.error(`${file}:${line}: "${excerpt}": ${advice}`);
      count++;
    }
  }
  if (count) {
    console.error(`${count} problema(s) de escrita. Como escrever: ${GUIDE}`);
    return 1;
  }
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exit(main(process.argv.slice(2)));
}
