import { ArrowRight, ArrowUpRight, Briefcase, Code2, Globe } from 'lucide-react';
import type { Lang, ProjectCategoryKey, ServiceId } from '../types/portfolio';
import { servicesData } from '../data/services';
import { projectsData } from '../data/projects';
import { uiText, pickText } from '../data/translations';

interface ServicesSectionProps {
  lang: Lang;
  onSelectServiceProjects: (category: ProjectCategoryKey) => void;
  onOpenProject: (slug: string) => void;
  onDiscussService: (categoryLabel: string) => void;
}

const iconMap: Record<ServiceId, typeof Briefcase> = {
  'business-apps': Briefcase,
  'website-dev': Globe,
  'custom-fullstack': Code2,
};

const serviceInquiryMap: Record<ServiceId, string> = {
  'business-apps': 'Business Web Applications',
  'website-dev': 'Website Development',
  'custom-fullstack': 'Custom Full-stack Applications',
};

export function ServicesSection({
  lang,
  onSelectServiceProjects,
  onOpenProject,
  onDiscussService,
}: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-slate-800/70 bg-[#0A0F1A] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="font-mono text-xs font-semibold tracking-wider text-sky-400">
          {pickText(uiText.services.eyebrow, lang)}
        </div>
        <h2 className="mt-2 max-w-3xl font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {pickText(uiText.services.title, lang)}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {pickText(uiText.services.subtitle, lang)}
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {servicesData.map((service) => {
            const Icon = iconMap[service.id];
            const relatedProjects = projectsData.filter((p) =>
              service.relatedProjectSlugs.includes(p.slug)
            );

            return (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0E1525] p-6 transition hover:border-sky-500/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      SERVICE {service.code}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    {pickText(service.name, lang)}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {pickText(service.shortDescription, lang)}
                  </p>

                  {/* Business Problems */}
                  <div className="mt-5">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                      {pickText(uiText.services.labels.problems, lang)}
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-300">
                      {service.businessProblems.map((prob, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/80" />
                          <span>{pickText(prob, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Use Cases */}
                  <div className="mt-5">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                      {pickText(uiText.services.labels.useCases, lang)}
                    </div>
                    <ul className="mt-2 space-y-1 text-xs text-slate-300">
                      {service.useCases.map((uc, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="text-emerald-400">›</span>
                          <span>{pickText(uc, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mt-5">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {pickText(uiText.services.labels.tech, lang)}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-700/80 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Related Projects */}
                  <div className="mt-5">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {pickText(uiText.services.labels.related, lang)}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {relatedProjects.map((proj) => (
                        <button
                          key={proj.slug}
                          type="button"
                          onClick={() => onOpenProject(proj.slug)}
                          className="inline-flex items-center gap-1 rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-xs font-medium text-sky-300 transition hover:bg-sky-500/20"
                        >
                          <span>{proj.name.split(' — ')[0]}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTAs */}
                <div className="mt-6 flex flex-col gap-2 border-t border-slate-800/80 pt-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => onSelectServiceProjects(service.id)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-sky-500/15 px-3.5 py-2.5 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/25"
                  >
                    <span>{pickText(service.ctaLabel, lang)}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDiscussService(serviceInquiryMap[service.id])}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-sky-500/50 hover:text-white"
                  >
                    {pickText(uiText.services.labels.inquireBtn, lang)}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
