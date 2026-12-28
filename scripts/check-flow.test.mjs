import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  findBranchProblems,
  findIssueProblems,
  findPushProblems,
  findTextProblems,
  findTitleProblems,
  isProjectsPullRequest,
  readBranchIssue,
  readClosedIssue,
} from "./check-flow.mjs";

const ZERO = "0".repeat(40);
const SOME = "a".repeat(40);

describe("títulos", () => {
  it("aceita tipo, escopo opcional e descrição", () => {
    assert.deepEqual(findTitleProblems("docs(perfil): troca o banner", "x"), []);
    assert.deepEqual(findTitleProblems("fix: corrige o selo", "x"), []);
  });

  it("recusa tipo desconhecido, escopo com acento e falta de descrição", () => {
    assert.equal(findTitleProblems("update: troca o banner", "x").length, 1);
    assert.equal(findTitleProblems("docs(seção): troca o banner", "x").length, 1);
    assert.equal(findTitleProblems("docs: ", "x").length, 1);
  });

  it("recusa título com mais de 110 caracteres", () => {
    assert.match(findTitleProblems(`docs: ${"a".repeat(110)}`, "x").join(), /máximo 110/);
  });
});

describe("branch e Closes", () => {
  it("lê o número da issue na branch", () => {
    assert.equal(readBranchIssue("chore/3-fluxo-de-issues"), 3);
    assert.equal(readBranchIssue("chore/fluxo"), null);
    assert.equal(readBranchIssue("chore/3-Fluxo"), null);
    assert.equal(readBranchIssue("chore/03-fluxo"), null);
  });

  it("só aceita Closes #N na primeira linha", () => {
    assert.equal(readClosedIssue("Closes #3\n\nTexto"), 3);
    assert.equal(readClosedIssue("Texto\n\nCloses #3"), null);
    assert.equal(readClosedIssue("closes #3"), null);
  });

  it("recusa a branch de outra issue", () => {
    assert.match(findBranchProblems("chore/3-fluxo", 4).join(), /issue #3, mas o texto fecha a #4/);
    assert.deepEqual(findBranchProblems("chore/3-fluxo", 3), []);
  });

  it("recusa o pull request sem Closes e com atribuição de IA", () => {
    const problems = findTextProblems({
      title: "docs: troca o banner",
      body: "Texto\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)",
    });
    assert.equal(problems.length, 2);
  });
});

describe("issue", () => {
  it("recusa issue que não existe, pull request e issue fechada", () => {
    assert.match(findIssueProblems(null, 9).join(), /não existe/);
    assert.match(findIssueProblems({ pull_request: {}, title: "docs: x", state: "open" }, 9).join(), /é um pull request/);
    assert.match(findIssueProblems({ title: "docs: x", state: "closed" }, 9).join(), /fechada/);
    assert.deepEqual(findIssueProblems({ title: "docs: x", state: "open" }, 9), []);
  });
});

describe("pull request do workflow dos projetos", () => {
  it("só passa sem issue com o autor, a branch e o repositório certos", () => {
    const pr = { author: "github-actions[bot]", branch: "bot/projetos", isFromFork: false };
    assert.equal(isProjectsPullRequest(pr), true);
    assert.equal(isProjectsPullRequest({ ...pr, author: "murilobarbosa2002" }), false);
    assert.equal(isProjectsPullRequest({ ...pr, branch: "docs/3-projetos" }), false);
    assert.equal(isProjectsPullRequest({ ...pr, isFromFork: true }), false);
  });
});

describe("envio", () => {
  it("recusa enviar para a main, também para apagá-la", () => {
    assert.match(findPushProblems(`refs/heads/main ${SOME} refs/heads/main ${SOME}`).join(), /só recebe pull requests/);
    assert.equal(findPushProblems(`(delete) ${ZERO} refs/heads/main ${SOME}`).length, 1);
  });

  it("recusa branch fora do padrão e deixa apagar uma branch qualquer", () => {
    assert.equal(findPushProblems(`refs/heads/teste ${SOME} refs/heads/teste ${ZERO}`).length, 1);
    assert.deepEqual(findPushProblems(`(delete) ${ZERO} refs/heads/teste ${SOME}`), []);
    assert.deepEqual(findPushProblems(`refs/heads/x ${SOME} refs/heads/chore/3-fluxo ${ZERO}`), []);
  });

  it("deixa passar tags", () => {
    assert.deepEqual(findPushProblems(`refs/tags/v1 ${SOME} refs/tags/v1 ${ZERO}`), []);
  });
});
