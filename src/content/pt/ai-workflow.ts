import type { AiWorkflow } from "@/domain";

export const aiWorkflow: AiWorkflow = {
  title: "Como trabalho com agentes de IA",
  intro:
    "Nos meus projetos próprios, agentes escrevem a maior parte do código. O julgamento fica comigo: o que é construído, o que o agente enxerga, quando ele precisa parar e o que conta como pronto.",
  steps: [
    {
      title: "Spec antes do código",
      body: "Toda feature passa por brainstorm → design doc → plano → execução. O agente implementa um plano que eu aprovei, não um prompt.",
    },
    {
      title: "Contexto vive no repositório",
      body: "Um arquivo de arquitetura versionado (CLAUDE.md / AGENTS.md) orienta o agente; ADRs e postmortems continuam alimentando esse contexto.",
    },
    {
      title: "Autonomia com limite",
      body: "Meu comando /ship vai do commit ao deploy com no máximo duas tentativas de autocorreção por etapa; depois disso, para e devolve o controle.",
    },
    {
      title: "Regra vira teste",
      body: "Regra que precisa valer é teste de CI, não página de wiki — neste site, testes bloqueiam nomes de clientes confidenciais e mantêm os dois idiomas em paridade.",
    },
  ],
  tools:
    "Claude Code, Cursor e GitHub Copilot · servidores MCP (Playwright, PostgreSQL, GitHub, Vercel, Grafana) · git worktrees",
};
