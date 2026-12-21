import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, Lock } from 'lucide-react';
import type { Lang, ProjectCategoryKey } from '../types/portfolio';
import { projectsData } from '../data/projects';
import { uiText, pickText } from '../data/translations';
import { TiltGlowCard } from './TiltGlowCard';

interface ProjectsSectionProps {
  lang: Lang;
  activeFilter: 'all' | ProjectCategoryKey;
  onChangeFilter: (filter: 'all' | ProjectCategoryKey) => void;
  onOpenCaseStudy: (slug: string) => void;
}

export function ProjectsSection({
  lang,
  activeFilter,
  onChangeFilter,
  onOpenCaseStudy,
}: ProjectsSectionProps) {
  const filterTabs: ('all' | ProjectCategoryKey)[] = [
    'all',
    'business-apps',
    'website-dev',
    'custom-fullstack',
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projectsData
      : projectsData.filter((p) => p.serviceCategories.includes(activeFilter));

  return (
    <section id="projects" className="border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className="font-mono text-xs font-semibold tracking-wider text-sky-400">
            {pickText(uiText.projects.eyebrow, lang)}
          </div>
          <h2 className="mt-2 max-w-2xl font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {pickText(uiText.projects.title, lang)}
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300">
            {pickText(uiText.projects.subtitle, lang)}
          </p>
        </motion.div>

        {/* Animated Category Filter Pills */}
        <div className="mt-7 flex flex-wrap gap-2">
          {filterTabs.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onChangeFilter(tab)}
                className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'text-slate-950'
                    : 'border border-slate-800 bg-[#0D1320] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 shadow-[0_0_20px_rgba(56,189,248,0.28)]"
                  />
                )}
                <span className="relative z-10">{pickText(uiText.projects.filters[tab], lang)}</span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="flex"
              >
                <TiltGlowCard
                  maxTilt={4}
                  className="group flex w-full flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0D1320]/95 shadow-xl transition hover:border-sky-500/45"
                >
                  {/* Real Project Screenshot */}
                  <div
                    onClick={() => onOpenCaseStudy(project.slug)}
                    className="relative aspect-[16/9] cursor-pointer overflow-hidden border-b border-slate-800 bg-slate-950"
                  >
                    <img
                      src={project.screenshot}
                      alt={project.name}
                      className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080C14]/85 via-transparent to-transparent" />
                    <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
                      <span className="rounded-md border border-slate-700/80 bg-slate-950/85 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-300 backdrop-blur">
                        {pickText(project.categoryLabel, lang)}
                      </span>
                      <span
                        className={`rounded-md border px-2 py-1 font-mono text-[11px] backdrop-blur ${
                          project.ownershipType === 'personal'
                            ? 'border-emerald-500/40 bg-emerald-950/85 text-emerald-300'
                            : 'border-slate-700/80 bg-slate-950/85 text-slate-300'
                        }`}
                      >
                        {pickText(uiText.projects.ownership[project.ownershipType], lang)}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                          {project.name}
                        </h3>
                        <span className="shrink-0 font-mono text-[11px] text-slate-400">
                          {project.period}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {pickText(project.shortDescription, lang)}
                      </p>

                      <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
                        {project.mainFeatures.slice(0, 3).map((feat, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                            <span>{pickText(feat, lang)}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 7).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-800 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.techStack.length > 7 && (
                          <span className="rounded-md border border-slate-800 bg-slate-900/60 px-2 py-0.5 font-mono text-[11px] text-slate-400">
                            +{project.techStack.length - 7}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4">
                      <div className="flex flex-wrap items-center gap-2">
                        {project.githubRepos[0] && (
                          <a
                            href={project.githubRepos[0].url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:text-white"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>{pickText(uiText.projects.sourceCode, lang)}</span>
                          </a>
                        )}

                        {project.liveDemoUrl ? (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{pickText(uiText.projects.liveDemo, lang)}</span>
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1.5 text-[11px] text-slate-400">
                            <Lock className="h-3 w-3" />
                            <span>{pickText(uiText.projects.noDemoLabel, lang)}</span>
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(project.slug)}
                        className="group/btn inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-sky-400 to-cyan-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950 shadow-sm transition hover:from-sky-300 hover:to-cyan-300"
                      >
                        <span>{pickText(uiText.projects.viewCaseStudy, lang)}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </TiltGlowCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
