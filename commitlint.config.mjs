// Conventional Commits. Ver https://www.conventionalcommits.org
export default {
  extends: ["@commitlint/config-conventional"],
  // Commits do Dependabot trazem notas de versão com linhas longas
  ignores: [(message) => /Signed-off-by: dependabot\[bot\]/.test(message)],
};
