"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/reveal";
import { useLanguage } from "@/components/language-provider";
import { home, ui } from "@/lib/content";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="relative overflow-hidden pb-24 pt-44 sm:pb-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 h-[520px] w-[520px] rounded-full bg-primary/10 blur-3xl end-[-10%]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {t(home.eyebrow)}
            </span>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-main sm:text-5xl lg:text-6xl">
              {t(home.titleStart)}
              <span className="text-primary">
                <bdi>{home.titleAccent}</bdi>
              </span>
              {t(home.titleEnd)}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
              {t(home.lead)}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/projects/"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover"
              >
                {t(ui.viewProjects)}
                <ArrowRight size={16} className="rtl:rotate-180" />
              </Link>
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-medium text-main transition-all duration-200 hover:-translate-y-0.5 hover:border-primary"
              >
                {t(ui.getInTouch)}
              </Link>
            </div>
          </Reveal>

          <div className="flex flex-col gap-4">
            {home.layers.map((layer, i) => (
              <Reveal key={i} delay={0.15 + i * 0.15}>
                <div
                  className="rounded-2xl bg-nav p-6 text-nav-text shadow-[0_10px_35px_rgba(0,0,0,0.12)]"
                  style={{ marginInlineStart: `${i * 24}px` }}
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-nav-muted">
                    {t(layer.label)}
                  </p>
                  <p className="mt-2 text-xl font-semibold text-nav-accent">{t(layer.name)}</p>
                  <p className="mt-1 text-sm text-nav-muted">{t(layer.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="mx-auto grid w-full max-w-6xl gap-16 px-5 sm:px-8 lg:grid-cols-[1.3fr_0.7fr] lg:px-12">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
              {t(home.aboutKicker)}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-main sm:text-4xl">
              {t(home.aboutTitle)}
            </h2>
            <div className="mt-8 space-y-5">
              {home.aboutParagraphs.map((p, i) => (
                <p key={i} className="text-base leading-7 text-muted">
                  {t(p)}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="overflow-hidden rounded-3xl border border-border bg-surface">
              {home.facts.map((fact, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-4 border-b border-border px-6 py-4 text-sm last:border-b-0"
                >
                  <span className="text-muted">{t(fact.label)}</span>
                  <span className="text-end font-medium text-main">{t(fact.value)}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-nav p-8 sm:flex-row sm:items-center sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-nav-text sm:text-3xl">
              {t(home.ctaTitle)}
            </h2>
            <Link
              href="/projects/"
              className="inline-flex items-center gap-2 rounded-full bg-nav-accent px-6 py-3 text-sm font-medium text-nav transition-all duration-200 hover:-translate-y-0.5"
            >
              {t(home.ctaButton)}
              <ArrowRight size={16} className="rtl:rotate-180" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
