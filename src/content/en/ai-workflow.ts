import type { AiWorkflow } from "@/domain";

export const aiWorkflow: AiWorkflow = {
  title: "How I work with AI agents",
  intro:
    "On my own projects, agents write most of the code. The judgment stays with me: what gets built, what the agent can see, when it has to stop, and what counts as done.",
  steps: [
    {
      title: "Spec before code",
      body: "Every feature goes brainstorm → design doc → plan → execution. The agent implements a plan I approved, not a prompt.",
    },
    {
      title: "Context lives in the repo",
      body: "A versioned architecture file (CLAUDE.md / AGENTS.md) onboards the agent; ADRs and postmortems keep feeding it.",
    },
    {
      title: "Bounded autonomy",
      body: "My /ship command goes from commit to deploy with at most two self-correction attempts per step, then stops and hands control back.",
    },
    {
      title: "Rules become tests",
      body: "A rule that has to hold is a CI test, not a wiki page — on this site, tests block confidential client names and keep both languages in sync.",
    },
  ],
  tools:
    "Claude Code, Cursor and GitHub Copilot · MCP servers (Playwright, PostgreSQL, GitHub, Vercel, Grafana) · git worktrees",
};
