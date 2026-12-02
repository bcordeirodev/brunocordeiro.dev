import type { Locale } from "@/content";
import type { Experience } from "@/domain";

// Rótulo de vínculo exibido ao lado do cargo. Explica as sobreposições de
// datas (um contrato rodando junto com outro emprego) para quem lê de fora.
// Tempo integral é o padrão implícito e não ganha rótulo.
const labels: Record<Locale, Record<Experience["employmentType"], string | null>> = {
  en: { "full-time": null, freelance: "Contract", "part-time": "Part-time" },
  pt: { "full-time": null, freelance: "Freelance", "part-time": "Meio período" },
};

export function employmentLabel(type: Experience["employmentType"], locale: Locale): string | null {
  return labels[locale][type];
}
