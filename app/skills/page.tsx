"use client";

import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import { useLanguage } from "@/components/language-provider";
import { skills } from "@/lib/content";

export default function SkillsPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={skills.kicker}
        title={t(skills.title)}
        lead={skills.lead}
      />

      <section className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8 lg:px-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.groups.map((group, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08} className="h-full">
              <div
                className={`h-full rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 ${
                  group.highlight
                    ? "bg-nav text-nav-text"
                    : "border border-border bg-surface hover:border-primary/30 hover:shadow-[0_15px_40px_rgba(0,0,0,0.07)]"
                }`}
              >
                <h2
                  className={`text-sm font-semibold uppercase tracking-[0.14em] ${
                    group.highlight ? "text-nav-accent" : "text-primary"
                  }`}
                >
                  {t(group.title)}
                </h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`rounded-lg px-3 py-1.5 text-sm ${
                        group.highlight
                          ? "border border-white/10 bg-white/5 text-nav-text"
                          : "border border-border bg-background text-main"
                      }`}
                    >
                      <bdi>{item}</bdi>
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
