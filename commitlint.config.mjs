// Conventional Commits em português, com cabeçalho curto e corpo obrigatório (ADR-0004).
const ASCII_SCOPE = /^[a-z0-9][a-z0-9-]*$/;

export default {
  extends: ["@commitlint/config-conventional"],
  plugins: [
    {
      rules: {
        "scope-ascii": ({ scope }) => [
          !scope || ASCII_SCOPE.test(scope),
          "o escopo usa letras minúsculas sem acento, números e hífens",
        ],
      },
    },
  ],
  rules: {
    "header-max-length": [2, "always", 72],
    "body-empty": [2, "never"],
    "body-min-length": [2, "always", 100],
    "scope-ascii": [2, "always"],
  },
  // Commits do Dependabot trazem notas de versão com linhas longas e não seguem estas regras (ADR-0004)
  ignores: [(message) => /Signed-off-by: dependabot\[bot\]/.test(message)],
};
