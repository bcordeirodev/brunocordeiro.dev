import type { AiWorkflow as AiWorkflowData } from "@/domain";

// Fluxo de trabalho com agentes, no lugar das contagens de tokens e sessões:
// mostra julgamento (spec, limites, gates), não volume de uso.
export function AiWorkflow({ workflow }: { workflow: AiWorkflowData }) {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-mono text-sm font-bold tracking-[0.2em] text-muted uppercase">
        {workflow.title}
      </h2>
      <p className="max-w-2xl text-sm text-muted">{workflow.intro}</p>
      <ol className="grid gap-3 sm:grid-cols-2">
        {workflow.steps.map((step, index) => (
          <li
            key={step.title}
            className="flex flex-col gap-1.5 rounded-md border border-border/60 p-4"
          >
            <p className="flex items-baseline gap-2 font-medium">
              <span aria-hidden="true" className="font-mono text-xs text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              {step.title}
            </p>
            <p className="text-sm text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
      <p className="text-xs text-muted">{workflow.tools}</p>
    </div>
  );
}
