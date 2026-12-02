import { z } from "zod";

export const metricSchema = z.object({
  id: z.string().min(1),
  value: z.number(),
  prefix: z.string().optional(),
  suffix: z.string().optional(),
  label: z.string().min(1),
});

export const profileSchema = z.object({
  name: z.string().min(1),
  headline: z.string().min(1),
  pitch: z.string().min(1), // uma frase de posicionamento (hero + resumo do CV)
  availability: z.string().min(1), // ex.: "10+ anos · Brasília, Brasil (UTC−3) · Aberto a vagas remotas internacionais"
  metaDescription: z.string().min(80).max(170), // description SERP/OG — alvo ~150 chars, com keywords da stack
  stackHighlights: z.array(z.string().min(1).max(18)).min(3).max(6), // chips da OG image (≤18 chars cabem no card)
  role: z.string().min(1), // ex.: "Full Stack Engineer" — cargo indexável, sem marcador de senioridade
  languages: z.string().min(1), // ex.: "Português — nativo · Inglês — B1, quase B2"
  // Bloco "Hiring details" do contato: fuso, vínculo, início e idiomas, para
  // o recrutador não precisar perguntar por e-mail.
  hiring: z
    .array(z.object({ label: z.string().min(1), value: z.string().min(1) }))
    .min(3)
    .max(5),
  location: z.string().min(1), // "Brasília-DF, Brasil" — NUNCA endereço completo
  email: z.string().email(),
  github: z.string().url(),
  linkedin: z.string().url(),
  metricsAsOf: z.string().min(1),
  asOfYm: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/), // mês de referência, ex.: "2026-08"
  metrics: z.array(metricSchema).min(3).max(4),
});

export type Profile = z.infer<typeof profileSchema>;
export type Metric = z.infer<typeof metricSchema>;
