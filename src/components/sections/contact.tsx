import { getTranslations } from "next-intl/server";
import type { Profile } from "@/domain";
import { CopyEmailButton } from "@/components/sections/copy-email-button";
import { SocialLinks } from "@/components/sections/social-links";

export async function Contact({ profile }: { profile: Profile }) {
  const t = await getTranslations();

  return (
    <div className="flex flex-col items-start gap-6 pb-24">
      {/* Same mono-eyebrow recipe as the other home-page section headings
          (AiStats, RepoGrid, Certifications) instead of a one-off text-3xl
          treatment, for a consistent h2 hierarchy across the page. */}
      <h2 className="font-mono text-sm font-bold tracking-[0.2em] text-muted uppercase">
        {t("nav.contact")}
      </h2>
      <p className="font-mono text-lg text-accent">{profile.email}</p>
      {/* Hiring details: o que o recrutador perguntaria no primeiro e-mail
          (fuso, vínculo, início, idiomas). Substitui a linha de idiomas aqui;
          o CV continua com `profile.languages`. */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium">{t("common.hiringDetails")}</h3>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
          {profile.hiring.map((row) => (
            <div key={row.label} className="contents">
              <dt className="font-mono text-xs tracking-wide text-muted uppercase sm:pt-0.5">
                {row.label}
              </dt>
              <dd className="mb-2 sm:mb-0">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <CopyEmailButton
          email={profile.email}
          copyLabel={t("common.copyEmail")}
          copiedLabel={t("common.copied")}
        />
        <SocialLinks github={profile.github} linkedin={profile.linkedin} />
      </div>
    </div>
  );
}
