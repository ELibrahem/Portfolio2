"use client";

import PageHeader from "@/components/page-header";
import Reveal from "@/components/reveal";
import { useLanguage } from "@/components/language-provider";
import { asset } from "@/lib/utils";
import { layerNames, projects, ui } from "@/lib/content";

export default function ProjectsPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader eyebrow={projects.kicker} title={t(projects.title)} lead={projects.lead} />

      <section className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8 lg:px-12">
        {projects.items.map((project, i) => {
          const flip = i % 2 === 1;
          const layers = [
            { key: "presentation", active: project.layers.presentation, label: layerNames.presentation },
            { key: "business", active: project.layers.business, label: layerNames.business },
            { key: "data", active: project.layers.data, label: layerNames.data },
          ];

          return (
            <Reveal key={i}>
              <article className="grid items-center gap-12 border-b border-border py-14 first:pt-0 last:border-b-0 lg:grid-cols-2">
                <div className={flip ? "lg:order-2" : ""}>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
                    ● {t(ui.completed)}
                  </span>
                  <h2 className="mt-4 text-2xl font-semibold tracking-tight text-main sm:text-3xl">
                    {t(project.title)}
                  </h2>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-muted"
                      >
                        <bdi>{s}</bdi>
                      </span>
                    ))}
                  </div>

                  <ul className="mt-6 space-y-3">
                    {project.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3 text-sm leading-6 text-muted">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {t(b)}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {layers.map((layer) => (
                      <span
                        key={layer.key}
                        className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                          layer.active
                            ? "border-primary/40 bg-primary/5 text-primary"
                            : "border-border text-light opacity-50"
                        }`}
                      >
                        {t(layer.label)}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`rounded-[1.75rem] border border-border bg-surface p-5 transition-transform duration-500 hover:-translate-y-1.5 ${
                    flip ? "lg:order-1" : ""
                  }`}
                >
                  <img src={asset(project.image)} alt={t(project.title)} className="block h-auto w-full" />
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>
    </>
  );
}
