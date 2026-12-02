import { getTranslations, setRequestLocale } from "next-intl/server";
import { getContent, type Locale } from "@/content";
import { getGithubShowcase } from "@/services/github";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/sections/hero";
import { SkillMatrix } from "@/components/sections/skill-matrix";
import { CaseStudyCard } from "@/components/sections/case-study-card";
import { Timeline } from "@/components/sections/timeline";
import { Certifications } from "@/components/sections/certifications";
import { AiWorkflow } from "@/components/sections/ai-workflow";
import { RepoGrid } from "@/components/sections/repo-grid";
import { Contact } from "@/components/sections/contact";
import { Reveal } from "@/components/motion/reveal";

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const content = getContent(locale);
  const showcase = await getGithubShowcase();

  const tNav = await getTranslations({ locale, namespace: "nav" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-5xl flex-col gap-24 px-6">
        <Hero profile={content.profile} />
        {/* A prova para as vagas-alvo está na trajetória,
            então ela abre a página; o case Link Charts fica compacto depois
            da stack — continua a um clique, sem dominar a home. */}
        <Reveal>
          <section id="experience" className="scroll-mt-24">
            <Timeline
              experiences={content.experiences}
              locale={locale}
              nowYm={content.profile.asOfYm}
              highlights={content.profile.stackHighlights.flatMap((item) => item.split(" · "))}
            />
          </section>
        </Reveal>
        <Reveal>
          <section id="projects" className="scroll-mt-24">
            <RepoGrid showcase={showcase} />
          </section>
        </Reveal>
        <Reveal>
          <section id="stack" className="flex scroll-mt-24 flex-col gap-8">
            <h2 className="font-mono text-sm font-bold tracking-[0.2em] text-muted uppercase">
              {tNav("stack")}
            </h2>
            <SkillMatrix
              categories={content.skillCategories}
              officialSiteLabel={tCommon("officialSite")}
            />
          </section>
        </Reveal>
        <Reveal>
          <CaseStudyCard release={showcase.latestRelease} locale={locale} />
        </Reveal>
        <Reveal>
          <Certifications
            items={content.certifications}
            education={content.education}
            locale={locale}
          />
        </Reveal>
        <Reveal>
          <section id="ai" className="scroll-mt-24">
            <AiWorkflow workflow={content.aiWorkflow} />
          </section>
        </Reveal>
        <Reveal>
          <section id="contact" className="scroll-mt-24">
            <Contact profile={content.profile} />
          </section>
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
