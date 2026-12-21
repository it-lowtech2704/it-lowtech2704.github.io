import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, LayoutGrid, List, Lock } from 'lucide-react';
import type { Lang, ProjectCategoryKey, ProjectItem } from '../types/portfolio';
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
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [previewPos, setPreviewPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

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

  const handleRowMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    setPreviewPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section id="projects" className="relative border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C7FF3E]">
              {pickText(uiText.projects.eyebrow, lang)}
            </div>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {pickText(uiText.projects.title, lang)}
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-zinc-400">
              {pickText(uiText.projects.subtitle, lang)}
            </p>
          </div>

          {/* SPH!NX-inspired Grid / List Switcher */}
          <div className="inline-flex w-fit items-center gap-1 rounded-full border border-white/15 bg-[#0C0D0C] p-1 font-mono text-xs">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition ${
                viewMode === 'grid' ? 'text-black' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {viewMode === 'grid' && (
                <motion.span
                  layoutId="project-view-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#C7FF3E]"
                />
              )}
              <LayoutGrid className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10 font-semibold uppercase">Grid</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition ${
                viewMode === 'list' ? 'text-black' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {viewMode === 'list' && (
                <motion.span
                  layoutId="project-view-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#C7FF3E]"
                />
              )}
              <List className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10 font-semibold uppercase">List</span>
            </button>
          </div>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {filterTabs.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onChangeFilter(tab)}
                className={`relative rounded-full px-4 py-2 font-mono text-xs font-semibold transition ${
                  active
                    ? 'text-black'
                    : 'border border-white/15 bg-[#0C0D0C] text-zinc-300 hover:border-white/30 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#C7FF3E] shadow-[0_0_20px_rgba(199,255,62,0.22)]"
                  />
                )}
                <span className="relative z-10">{pickText(uiText.projects.filters[tab], lang)}</span>
              </button>
            );
          })}
        </div>

        {/* GRID VIEW */}
        {viewMode === 'grid' ? (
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
                    className="group flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D0E0D] shadow-2xl transition hover:border-[#C7FF3E]/50"
                  >
                    <div
                      onClick={() => onOpenCaseStudy(project.slug)}
                      className="relative aspect-[16/9] cursor-pointer overflow-hidden border-b border-white/10 bg-black"
                    >
                      <img
                        src={project.screenshot}
                        alt={project.name}
                        className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                      <div className="absolute left-3.5 top-3.5 z-10 flex flex-wrap gap-1.5">
                        <span className="rounded-full border border-white/15 bg-black/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C7FF3E] backdrop-blur">
                          {pickText(project.categoryLabel, lang)}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider backdrop-blur ${
                            project.ownershipType === 'personal'
                              ? 'border-sky-400/40 bg-sky-950/80 text-sky-300'
                              : 'border-white/15 bg-black/80 text-zinc-300'
                          }`}
                        >
                          {pickText(uiText.projects.ownership[project.ownershipType], lang)}
                        </span>
                      </div>
                      <span className="absolute bottom-3 right-3.5 z-10 font-mono text-[11px] text-zinc-300">
                        0{index + 1} // {project.period}
                      </span>
                    </div>

                    <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <h3 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                          {project.name}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                          {pickText(project.shortDescription, lang)}
                        </p>

                        <ul className="mt-4 space-y-1.5 text-xs text-zinc-300">
                          {project.mainFeatures.slice(0, 3).map((feat, idx) => (
                            <li key={idx} className="flex gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7FF3E]" />
                              <span>{pickText(feat, lang)}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 7).map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-white/10 bg-zinc-950 px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.techStack.length > 7 && (
                            <span className="rounded border border-white/10 bg-zinc-950/60 px-2 py-0.5 font-mono text-[10px] text-zinc-500">
                              +{project.techStack.length - 7}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
                        <div className="flex flex-wrap items-center gap-2">
                          {project.githubRepos[0] && (
                            <a
                              href={project.githubRepos[0].url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-950 px-3 py-1.5 font-mono text-[11px] text-zinc-200 transition hover:border-white/35 hover:text-white"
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
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#C7FF3E]/35 bg-[#C7FF3E]/10 px-3 py-1.5 font-mono text-[11px] font-medium text-[#C7FF3E] transition hover:bg-[#C7FF3E]/20"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              <span>{pickText(uiText.projects.liveDemo, lang)}</span>
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-950/60 px-3 py-1.5 font-mono text-[11px] text-zinc-500">
                              <Lock className="h-3 w-3" />
                              <span>{pickText(uiText.projects.noDemoLabel, lang)}</span>
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(project.slug)}
                          className="group/btn inline-flex items-center gap-1.5 rounded-full bg-[#C7FF3E] px-4 py-1.5 font-mono text-xs font-bold text-black transition hover:bg-[#d8ff72]"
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
        ) : (
          /* LIST VIEW (Eli Zapa / SPH!NX Editorial Index + Floating Hover Preview) */
          <div className="mt-8 border-t border-white/15">
            {filteredProjects.map((project, index) => (
              <div
                key={project.slug}
                onMouseEnter={() => setHoveredProject(project)}
                onMouseLeave={() => setHoveredProject(null)}
                onMouseMove={handleRowMouseMove}
                onClick={() => onOpenCaseStudy(project.slug)}
                data-cursor="interactive"
                className="group flex cursor-pointer flex-col justify-between gap-4 border-b border-white/10 px-2 py-5 transition hover:border-[#C7FF3E]/50 hover:bg-white/[0.025] md:flex-row md:items-center"
              >
                <div className="flex items-start gap-4 md:items-center">
                  <span className="font-mono text-xs text-[#C7FF3E]">0{index + 1}</span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white transition group-hover:text-[#C7FF3E] sm:text-xl">
                      {project.name}
                    </h3>
                    <p className="mt-1 max-w-xl text-xs text-zinc-400">
                      {pickText(project.shortDescription, lang)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 md:justify-end">
                  <span className="rounded-full border border-white/10 bg-zinc-950 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                    {pickText(project.categoryLabel, lang)}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">{project.period}</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#C7FF3E] px-3 py-1 font-mono text-[11px] font-bold text-black opacity-90 transition group-hover:opacity-100">
                    <span>{pickText(uiText.projects.viewCaseStudy, lang)}</span>
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            ))}

            {/* Floating Hover Preview Card */}
            <AnimatePresence>
              {hoveredProject && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.16 }}
                  style={{
                    left: Math.min(previewPos.x + 24, window.innerWidth - 360),
                    top: Math.max(80, Math.min(previewPos.y - 110, window.innerHeight - 240)),
                  }}
                  className="pointer-events-none fixed z-50 hidden w-[320px] overflow-hidden rounded-2xl border border-[#C7FF3E]/50 bg-[#0B0C0B] shadow-[0_24px_60px_rgba(0,0,0,0.85)] lg:block"
                >
                  <img
                    src={hoveredProject.screenshot}
                    alt={hoveredProject.name}
                    className="aspect-[16/9] w-full object-cover object-top"
                  />
                  <div className="border-t border-white/10 px-3 py-2 font-mono text-[10px] text-[#C7FF3E]">
                    {hoveredProject.techStack.slice(0, 4).join(' · ')}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
