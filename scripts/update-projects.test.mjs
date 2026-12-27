import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  badges,
  countFiles,
  findBlocks,
  renderBlock,
  renderTemplate,
  replaceBlocks,
} from "./update-projects.mjs";

const files = [
  "frameworks/laravel.txt",
  "frameworks/br/pix-api.txt",
  "frameworks/README.md",
  "content/directories.txt",
  "docs/adr/0001-record.md",
  "docs/adr/0002-language.md",
  "docs/adr/README.md",
];

describe("countFiles", () => {
  it("conta subpastas com **", () => {
    assert.equal(countFiles(files, "frameworks/**/*.txt"), 2);
  });

  it("acha a pasta em qualquer nível com ** no começo", () => {
    assert.equal(countFiles(["lists/frameworks/a.txt", "lists/frameworks/br/b.txt", "frameworks/c.txt"], "**/frameworks/**/*.txt"), 3);
  });

  it("não atravessa pastas com *", () => {
    assert.equal(countFiles(files, "frameworks/*.txt"), 1);
  });

  it("deixa o README de fora pelo prefixo", () => {
    assert.equal(countFiles(files, "docs/adr/0*.md"), 2);
  });
});

describe("renderTemplate", () => {
  it("mostra o trecho sem release quando não há release", () => {
    const out = renderTemplate("A{{^release}} sem{{/release}}{{#release}} {{release}}{{/release}}", {
      release: null,
      files,
    });
    assert.equal(out, "A sem");
  });

  it("mostra o trecho da release quando ela existe", () => {
    const out = renderTemplate("A{{^release}} sem{{/release}}{{#release}} {{release}}{{/release}}", {
      release: "v0.1.0",
      files,
    });
    assert.equal(out, "A v0.1.0");
  });

  it("troca a contagem", () => {
    assert.equal(renderTemplate("{{count:frameworks/**/*.txt}} listas", { files }), "2 listas");
  });

  it("recusa contagem zero", () => {
    assert.throws(() => renderTemplate("{{count:nada/*.txt}}", { files }), /Nenhum arquivo/);
  });

  it("recusa marcador desconhecido", () => {
    assert.throws(() => renderTemplate("{{stars}}", { files }), /Marcador desconhecido/);
  });
});

describe("badges", () => {
  it("só põe o CI e a release quando existem", () => {
    const none = badges("dono/repo", { hasCi: false, release: null, branch: "main" });
    assert.doesNotMatch(none, /CI|Release/);
    assert.match(none, /last-commit\/dono\/repo/);
    const all = badges("dono/repo", { hasCi: true, release: "v1.0.0", branch: "main" });
    assert.match(all, /ci\.yml\/badge\.svg\?branch=main/);
    assert.match(all, /v\/release\/dono\/repo/);
  });
});

describe("blocos do README", () => {
  const readme = [
    "antes",
    "<!-- project:dono/um -->",
    "velho um",
    "<!-- /project -->",
    "meio",
    "<!-- project:dono/dois -->",
    "velho dois",
    "<!-- /project -->",
    "depois",
  ].join("\n");

  it("acha os repositórios", () => {
    assert.deepEqual(findBlocks(readme), ["dono/um", "dono/dois"]);
  });

  it("troca só o bloco renderizado e mantém o resto", () => {
    const block = renderBlock("dono/um", "Novo texto.\n", {
      hasCi: false,
      release: null,
      branch: "main",
      files,
    });
    const out = replaceBlocks(readme, new Map([["dono/um", block]]));
    assert.match(out, /### \[um\]\(https:\/\/github\.com\/dono\/um\)/);
    assert.match(out, /Novo texto\./);
    assert.doesNotMatch(out, /velho um/);
    assert.match(out, /velho dois/);
    assert.ok(out.startsWith("antes\n") && out.endsWith("\ndepois"));
  });

  it("o bloco gerado pode ser lido de novo", () => {
    const block = renderBlock("dono/um", "Texto.", { hasCi: true, release: null, branch: "main", files });
    assert.deepEqual(findBlocks(block), ["dono/um"]);
  });
});
