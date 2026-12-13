"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import { useLanguage } from "@/components/language-provider";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { contact, site, ui } from "@/lib/content";

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={contact.kicker}
        title={
          <>
            {t(contact.titleStart)}
            <span className="text-primary">{t(contact.titleAccent)}</span>
          </>
        }
        lead={contact.lead}
      />

      <section className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full rounded-3xl bg-nav p-8 sm:p-10">
              <p className="text-sm font-medium text-nav-accent">{t(contact.contactLabel)}</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-nav-text">
                {t(contact.emailTitle)}
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-nav-muted">{t(contact.emailText)}</p>

              <a
                href={`mailto:${site.email}`}
                className="group mt-10 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-200 hover:border-nav-accent"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                  <Mail size={19} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-nav-muted">{t(ui.email)}</p>
                  <p className="mt-1 truncate text-sm font-medium text-nav-text group-hover:text-nav-accent">
                    {site.email}
                  </p>
                </div>
                <ArrowUpRight
                  size={17}
                  className="ms-auto shrink-0 text-nav-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-nav-accent"
                />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="h-full">
            <div className="h-full rounded-3xl border border-border bg-surface p-8 sm:p-10">
              <p className="text-sm font-medium text-primary">{t(contact.connectLabel)}</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-main">
                {t(contact.connectTitle)}
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-muted">{t(contact.connectText)}</p>

              <div className="mt-10 space-y-3">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-border bg-background p-4 transition-all duration-200 hover:border-primary"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-nav text-white">
                    <GithubIcon className="h-[19px] w-[19px]" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-main">GitHub</p>
                    <p className="text-xs text-muted">{t(ui.viewMyProjects)}</p>
                  </div>
                  <ArrowUpRight
                    size={17}
                    className="ms-auto text-light transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </a>

                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-border bg-background p-4 transition-all duration-200 hover:border-primary"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-nav text-white">
                    <LinkedinIcon className="h-[19px] w-[19px]" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-main">LinkedIn</p>
                    <p className="text-xs text-muted">{t(contact.linkedinSub)}</p>
                  </div>
                  <ArrowUpRight
                    size={17}
                    className="ms-auto text-light transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-10 border-t border-border pt-8">
            <p className="text-sm text-muted">{t(contact.availability)}</p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
