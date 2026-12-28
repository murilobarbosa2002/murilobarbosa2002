import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { findBlocked, fold, parseTerms, readBothWays } from "./block-client-terms.mjs";

describe("nomes bloqueados", () => {
  it("ignora acento, maiúscula, espaço repetido e caractere invisível", () => {
    assert.equal(fold("  Prefeitura   de\u200B São  Paulo "), "prefeitura de sao paulo");
  });

  it("lê a lista sem comentários nem linhas vazias", () => {
    assert.deepEqual(parseTerms("Cliente Um # contrato 2026\n\n# só comentário\nCLIENTE-DOIS\r\n"), [
      "cliente um",
      "cliente-dois",
    ]);
  });

  it("acha o nome no meio do texto e não repete", () => {
    const terms = parseTerms("cliente um\noutro");
    assert.deepEqual(findBlocked("Pentest do CLIENTE  um e do cliente um", terms), ["cliente um"]);
    assert.deepEqual(findBlocked("nada aqui", terms), []);
  });

  it("acha o nome escrito com hífen, sublinhado ou ponto, como num nome de branch", () => {
    const terms = parseTerms("cliente exemplo\nloja-dois");
    assert.deepEqual(findBlocked("refs/heads/docs/1-cliente-exemplo", terms), ["cliente exemplo"]);
    assert.deepEqual(findBlocked("relatorio_cliente.exemplo.pdf", terms), ["cliente exemplo"]);
    assert.deepEqual(findBlocked("a loja dois abriu", terms), ["loja-dois"]);
    assert.deepEqual(findBlocked("clienteexemplo", terms), []);
  });

  it("lê um arquivo em UTF-16 e em Windows-1252", () => {
    assert.match(readBothWays(Buffer.from("Ção", "utf16le")), /Ção/);
    assert.match(fold(readBothWays(Buffer.from("Ção", "latin1"))), /cao/);
  });
});
