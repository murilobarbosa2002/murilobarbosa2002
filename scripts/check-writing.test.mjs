import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { findProblems } from "./check-writing.mjs";

describe("escrita", () => {
  it("aponta frase de estoque, gerúndio no fim e símbolo", () => {
    const problems = findProblems("É importante notar que muda.\nO hook roda, garantindo o padrão.\nVeja → aqui \u2014 já.");
    assert.deepEqual(
      problems.map(([line]) => line),
      [1, 2, 3, 3],
    );
  });

  it("não olha código nem citação entre aspas retas", () => {
    assert.deepEqual(findProblems("Rode `echo \u2014`.\n```\nem suma\n```\nO texto diz \"em suma\" no fim."), []);
  });

  it("não confunde palavra maior", () => {
    assert.deepEqual(findProblems("A sinergiaria não existe, e o crucialismo também não."), []);
  });
});
