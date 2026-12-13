"use client";

import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import { useLanguage } from "@/components/language-provider";
import { education } from "@/lib/content";

export default function EducationPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader eyebrow={education.kicker} title={t(education.title)} />

      <section className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-8 rounded-3xl border border-border bg-surface p-8 sm:p-10 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-main sm:text-2xl">{t(education.degree)}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{t(education.school)}</p>
            </div>
            <div className="w-full md:w-72">
              <div className="mb-3 flex justify-between font-mono text-xs text-muted">
                <span>{t(education.yearLabel)}</span>
                <span>{t(education.progressLabel)}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-surface-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${education.progress}%` }}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8 lg:px-12">
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight text-main sm:text-3xl">
            {t(education.journeyTitle)}
          </h2>
        </Reveal>
        <div className="mt-10 ms-3 space-y-10 border-s border-border ps-8">
          {education.journey.map((step, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="relative">
                <span className="absolute -start-[37px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-primary bg-background" />
                <h3 className="font-semibold text-main">{t(step.title)}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{t(step.text)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8 lg:px-12">
        <Reveal>
          <h2 className="text-xl font-semibold tracking-tight text-main">{t(education.languagesTitle)}</h2>
          <div className="mt-6 flex flex-wrap gap-4">
            {education.languages.map((lang, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-full border border-border bg-surface px-5 py-2.5 text-sm text-main"
              >
                <span>{t(lang.name)}</span>
                <span className="flex items-end gap-0.5">
                  {[1, 2, 3, 4].map((n) => (
                    <i
                      key={n}
                      className={`block w-1 rounded-sm ${n <= lang.level ? "h-3 bg-primary" : "h-3 bg-border"}`}
                    />
                  ))}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
