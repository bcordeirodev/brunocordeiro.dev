import { z } from "zod";

// Seção "How I work with AI agents" da home: o fluxo de trabalho, não o volume
// de uso. Cada passo precisa ser verificável no case Link Charts ou neste repo.
export const aiWorkflowSchema = z.object({
  title: z.string().min(1),
  intro: z.string().min(1),
  steps: z
    .array(z.object({ title: z.string().min(1), body: z.string().min(1) }))
    .min(3)
    .max(5),
  tools: z.string().min(1),
});

export type AiWorkflow = z.infer<typeof aiWorkflowSchema>;
