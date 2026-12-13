"use client";

import { Award, ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import { useLanguage } from "@/components/language-provider";
import { asset } from "@/lib/utils";
import { certificates } from "@/lib/content";

export default function CertificatesPage() {
  const { t } = useLanguage();
  const hasItems = certificates.items.length > 0;

  return (
    <>
      <PageHeader
        eyebrow={certificates.kicker}
        title={t(certificates.title)}
        lead={certificates.lead}
      />

      <section className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8 lg:px-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {hasItems
            ? certificates.items.map((item, i) => (
                <Reveal key={i} delay={(i % 3) * 0.08} className="h-full">
                  <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
                    {item.image && (
                      <img
                        src={asset(item.image)}
                        alt={t(item.title)}
                        className="aspect-[16/10] w-full object-cover"
                      />
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <p className="font-mono text-xs text-primary">{item.date}</p>
                      <h2 className="mt-2 text-lg font-semibold text-main">{t(item.title)}</h2>
                      <p className="mt-1 text-sm text-muted">{item.issuer}</p>
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-hover"
                        >
                          {t(certificates.viewCertificate)}
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))
            : [0, 1, 2].map((i) => (
                <Reveal key={i} delay={i * 0.08} className="h-full">
                  <div className="flex aspect-[4/3] h-full flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-border bg-surface/60 p-6 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Award size={22} />
                    </span>
                    <p className="text-sm font-medium text-main">{t(certificates.slot)}</p>
                    <p className="font-mono text-xs text-muted">{t(certificates.comingSoon)}</p>
                  </div>
                </Reveal>
              ))}
        </div>
      </section>
    </>
  );
}
