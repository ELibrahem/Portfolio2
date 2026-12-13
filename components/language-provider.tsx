"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Bi, Lang } from "@/lib/content";
import { isolateLatin } from "@/lib/utils";

type LanguageContextValue = {
  lang: Lang;
  dir: "ltr" | "rtl";
  toggle: () => void;
  t: (text: Bi) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "ar") setLang(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const toggle = () => {
    const next: Lang = lang === "en" ? "ar" : "en";
    localStorage.setItem("lang", next);
    setLang(next);
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        dir: lang === "ar" ? "rtl" : "ltr",
        toggle,
        t: (text) => (lang === "ar" ? isolateLatin(text.ar) : text.en),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
