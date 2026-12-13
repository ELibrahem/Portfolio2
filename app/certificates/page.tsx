"use client";

import { Award, ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import { useLanguage } from "@/components/language-provider";
import { asset } from "@/lib/utils";
import { certificates, type Certificate } from "@/lib/content";

function CertificateCard({ cert, featured = false }: { cert: Certificate; featured?: boolean }) {
  const { t } = useLanguage();
  const linkClass = featured
    ? "text-nav-accent hover:text-nav-text"
    : "text-primary hover:text-primary-hover";

  return (
    <div
      className={`flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 ${
        featured
          ? "bg-nav text-nav-text shadow-[0_15px_40px_rgba(0,0,0,0.12)]"
          : "border border-border bg-surface hover:border-primary/30"
      }`}
    >
      {cert.image && (
        <img
          src={asset(cert.image)}
          alt={t(cert.title)}
          loading="lazy"
          className="aspect-[297/210] w-full object-cover object-top"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        {featured && (
          <span className="mb-3 inline-flex w-fit rounded-full border border-nav-accent/40 bg-nav-accent/10 px-3 py-1 text-xs font-medium text-nav-accent">
            {t(certificates.featuredBadge)}
          </span>
        )}
        <p className={`font-mono text-xs ${featured ? "text-nav-accent" : "text-primary"}`}>{cert.date}</p>
        <h3 className={`mt-2 font-semibold ${featured ? "text-xl text-nav-text" : "text-lg text-main"}`}>
          {t(cert.title)}
        </h3>
        <p className={`mt-1 text-sm ${featured ? "text-nav-muted" : "text-muted"}`}>{cert.issuer}</p>
        {cert.url && (
          <a
            href={asset(cert.url)}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-5 inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${linkClass}`}
          >
            {t(certificates.viewCertificate)}
            <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </div>
  );
}

export default function CertificatesPage() {
  const { t } = useLanguage();
  const hasItems = certificates.featured.length + certificates.items.length > 0;

  return (
    <>
      <PageHeader
        eyebrow={certificates.kicker}
        title={t(certificates.title)}
        lead={certificates.lead}
      />

      <section className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8 lg:px-12">
        {hasItems ? (
          <>
            {certificates.featured.length > 0 && (
              <div className="mb-16">
                <Reveal>
                  <p className="mb-6 text-sm font-medium uppercase tracking-[0.18em] text-primary">
                    {t(certificates.featuredLabel)}
                  </p>
                </Reveal>
                <div className="grid gap-6 md:grid-cols-2">
                  {certificates.featured.map((cert, i) => (
                    <Reveal key={i} delay={i * 0.08} className="h-full">
                      <CertificateCard cert={cert} featured />
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {certificates.items.length > 0 && (
              <div>
                <Reveal>
                  <p className="mb-6 text-sm font-medium uppercase tracking-[0.18em] text-primary">
                    {t(certificates.moreLabel)}
                  </p>
                </Reveal>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {certificates.items.map((cert, i) => (
                    <Reveal key={i} delay={(i % 3) * 0.08} className="h-full">
                      <CertificateCard cert={cert} />
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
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
        )}
      </section>
    </>
  );
}
