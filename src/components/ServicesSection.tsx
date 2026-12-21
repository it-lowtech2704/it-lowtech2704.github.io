import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Briefcase, Code2, Globe } from 'lucide-react';
import type { Lang, ProjectCategoryKey, ServiceId } from '../types/portfolio';
import { servicesData } from '../data/services';
import { projectsData } from '../data/projects';
import { uiText, pickText } from '../data/translations';
import { TiltGlowCard } from './TiltGlowCard';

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
    <section id="services" className="relative border-b border-slate-800/70 bg-[#090E18] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className="font-mono text-xs font-semibold tracking-wider text-sky-400">
            {pickText(uiText.services.eyebrow, lang)}
          </div>
          <h2 className="mt-2 max-w-3xl font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {pickText(uiText.services.title, lang)}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {pickText(uiText.services.subtitle, lang)}
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.id];
            const relatedProjects = projectsData.filter((p) =>
              service.relatedProjectSlugs.includes(p.slug)
            );

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="flex"
              >
                <TiltGlowCard
                  maxTilt={5}
                  className="flex w-full flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0D1424]/95 p-6 shadow-xl transition hover:border-sky-500/45"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-500/35 bg-sky-500/10 text-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.18)]">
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

                  <div className="relative z-10 mt-6 flex flex-col gap-2 border-t border-slate-800/80 pt-4 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => onSelectServiceProjects(service.id)}
                      className="group/btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-sky-500/15 px-3.5 py-2.5 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/25"
                    >
                      <span>{pickText(service.ctaLabel, lang)}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDiscussService(serviceInquiryMap[service.id])}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-sky-500/50 hover:text-white"
                    >
                      {pickText(uiText.services.labels.inquireBtn, lang)}
                    </button>
                  </div>
                </TiltGlowCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
