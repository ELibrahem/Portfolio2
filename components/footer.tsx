"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { footer, site } from "@/lib/content";

export default function Footer() {
  const { t } = useLanguage();
  const [first, ...rest] = t(site.name).split(" ");

  return (
    <footer className="bg-nav px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-3 md:items-center">
          <div className="text-center md:text-start">
            <Link href="/" className="text-lg font-semibold tracking-tight text-nav-text">
              {first} <span className="text-nav-accent">{rest.join(" ")}</span>
            </Link>
            <p className="mt-2 text-sm text-nav-muted">{t(footer.role)}</p>
          </div>

          <div className="text-center">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 text-sm text-nav-muted transition-colors hover:text-nav-accent"
            >
              <Mail size={15} aria-hidden="true" />
              {site.email}
            </a>
          </div>

          <div className="flex justify-center gap-3 md:justify-end">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-sm text-nav-muted transition-colors duration-200 hover:border-nav-accent hover:text-nav-accent"
            >
              <GithubIcon className="h-[17px] w-[17px]" />
              GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-sm text-nav-muted transition-colors duration-200 hover:border-nav-accent hover:text-nav-accent"
            >
              <LinkedinIcon className="h-[17px] w-[17px]" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="my-6 h-px bg-white/10" />

        <div className="flex flex-col gap-2 text-center text-xs text-nav-muted sm:flex-row sm:items-center sm:justify-between sm:text-start">
          <p>{t(footer.rights)}</p>
          <p>{t(footer.built)}</p>
        </div>
      </div>
    </footer>
  );
}
