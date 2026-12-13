"use client";

import type { ReactNode } from "react";
import Reveal from "@/components/reveal";
import { useLanguage } from "@/components/language-provider";
import type { Bi } from "@/lib/content";

export default function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: Bi;
  title: ReactNode;
  lead?: Bi;
}) {
  const { t } = useLanguage();
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pt-36 sm:px-8 lg:px-12">
      <Reveal className="max-w-3xl">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-primary">
          {t(eyebrow)}
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-main sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {lead && (
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">{t(lead)}</p>
        )}
      </Reveal>
    </section>
  );
}
