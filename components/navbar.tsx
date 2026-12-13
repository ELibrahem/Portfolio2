"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Languages, Menu, X } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { GithubIcon } from "@/components/icons";
import { navLinks, site, ui } from "@/lib/content";

const normalize = (path: string) => path.replace(/\/+$/, "") || "/";

export default function Navbar() {
  const { t, toggle } = useLanguage();
  const pathname = normalize(usePathname());
  const [open, setOpen] = useState(false);
  const [first, ...rest] = t(site.name).split(" ");

  return (
    <header className="fixed left-1/2 top-5 z-50 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-nav shadow-[0_10px_35px_rgba(0,0,0,0.12)]">
        <div className="flex h-[68px] items-center justify-between gap-4 px-5 sm:px-6">
          <Link href="/" className="shrink-0 text-[17px] font-semibold tracking-tight text-nav-text">
            {first} <span className="text-nav-accent">{rest.join(" ")}</span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => {
              const active = normalize(link.href) === pathname;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13px] font-medium transition-colors duration-200 ${
                    active ? "text-nav-accent" : "text-nav-muted hover:text-nav-text"
                  }`}
                >
                  {t(link.label)}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              className="flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-[13px] font-medium text-nav-text transition-all duration-200 hover:border-nav-accent hover:text-nav-accent"
            >
              <Languages size={14} aria-hidden="true" />
              {t(ui.langToggle)}
            </button>

            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-[13px] font-medium text-nav-text transition-all duration-200 hover:border-nav-accent hover:text-nav-accent md:flex"
            >
              {t(ui.github)}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <button
              type="button"
              aria-label={t(open ? ui.closeMenu : ui.openMenu)}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-nav-text transition-colors duration-200 hover:border-nav-accent hover:text-nav-accent lg:hidden"
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="px-5 pb-5 pt-2 lg:hidden">
            {navLinks.map((link) => {
              const active = normalize(link.href) === pathname;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-white/10 py-3.5 text-[14px] font-medium transition-colors ${
                    active ? "text-nav-accent" : "text-nav-muted hover:text-nav-text"
                  }`}
                >
                  {t(link.label)}
                </Link>
              );
            })}
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-[13px] font-medium text-nav-text transition-colors hover:border-nav-accent hover:text-nav-accent"
            >
              <GithubIcon className="h-[15px] w-[15px]" />
              {t(ui.github)}
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
