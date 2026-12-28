# Registros de decisões (ADRs)

Um arquivo por decisão importante: o problema, o que foi decidido, o que isso custa e o que faria rever. Leia o ADR do
assunto antes de propor uma mudança que vá contra ele.

- **Só entra uma decisão confirmada** pelo dono do repositório. O que está em aberto fica numa issue.
- **O número é sequencial e nunca é reaproveitado.** Um ADR não é apagado nem reescrito para dizer outra coisa: uma
  decisão nova ganha um ADR novo, e o status do antigo passa a ser `Substituído pelo ADR-NNNN`. Um ajuste que mantém a
  decisão muda o status para `Emendado (data)`.
- **O texto é em português, e o nome do arquivo, em inglês**
  ([ADR-0002](0002-documentation-is-in-portuguese-and-the-profile-is-in-english.md)).
- O modelo está no [ADR-0001](0001-record-architecture-decisions.md). A linha neste índice entra no mesmo commit.

| # | Decisão | Status | Data |
| --- | --- | --- | --- |
| [0001](0001-record-architecture-decisions.md) | Registrar as decisões | Aceito | 2026-12-28 |
| [0002](0002-documentation-is-in-portuguese-and-the-profile-is-in-english.md) | A documentação é em português, e o perfil, em inglês | Emendado (2026-12-28) | 2026-12-28 |
| [0003](0003-every-change-starts-as-an-issue-and-reaches-main-through-a-pull-request.md) | Toda mudança começa numa issue e entra na `main` por um pull request | Aceito | 2026-12-28 |
| [0004](0004-commit-messages-are-in-portuguese-detailed-and-checked.md) | As mensagens de commit são em português, detalhadas e conferidas | Aceito | 2026-12-28 |
| [0005](0005-every-fixed-bug-is-recorded-with-its-root-cause.md) | Todo bug corrigido é registrado com a causa raiz | Aceito | 2026-12-28 |
| [0006](0006-the-projects-workflow-proposes-its-change-in-a-pull-request.md) | O workflow dos projetos em destaque propõe a mudança num pull request | Emendado (2026-12-28) | 2026-12-28 |
| [0007](0007-client-data-never-enters-the-repository.md) | Dados de clientes nunca entram no repositório | Aceito | 2026-12-28 |
| [0008](0008-the-bot-pull-request-checks-run-after-the-owner-approves-them.md) | Os checks do pull request do bot rodam depois que o dono os aprova | Aceito | 2026-12-28 |
