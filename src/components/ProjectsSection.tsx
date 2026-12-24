import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, LayoutGrid, List } from 'lucide-react';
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

const EASE = [0.16, 1, 0.3, 1] as const;

export function ProjectsSection({
  lang,
  activeFilter,
  onChangeFilter,
  onOpenCaseStudy,
}: ProjectsSectionProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const filterKeys: ('all' | ProjectCategoryKey)[] = [
    'all',
    'business-apps',
    'website-dev',
    'custom-fullstack',
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projectsData
      : projectsData.filter((p) => p.serviceCategories.includes(activeFilter));

  const previewProject: ProjectItem | undefined =
    filteredProjects.find((p) => p.slug === hoveredSlug) ?? filteredProjects[0];

  return (
    <section id="projects" className="border-b border-[#F4F2ED]/10 bg-[#090A0B] py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Header & Controls */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#F4F2ED]">
              {pickText(uiText.projects.title, lang)}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#9C9EA4]">
              {pickText(uiText.projects.subtitle, lang)}
            </p>
          </div>

          {/* Grid / List View Switcher */}
          <div className="inline-flex self-start rounded-md border border-[#F4F2ED]/12 bg-[#111316] p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#F4F2ED] text-[#090A0B]'
                  : 'text-[#9C9EA4] hover:text-[#F4F2ED]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Grid</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-[#F4F2ED] text-[#090A0B]'
                  : 'text-[#9C9EA4] hover:text-[#F4F2ED]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>Index</span>
            </button>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mt-9 flex flex-wrap items-center gap-2">
          {filterKeys.map((key) => {
            const isActive = activeFilter === key;
            return (
              <button
                key={key}
                onClick={() => onChangeFilter(key)}
                className={`relative rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#F4F2ED] text-[#090A0B]'
                    : 'border border-[#F4F2ED]/12 bg-[#111316] text-[#9C9EA4] hover:border-[#F4F2ED]/28 hover:text-[#F4F2ED]'
                }`}
              >
                {pickText(uiText.projects.filters[key], lang)}
              </button>
            );
          })}
        </div>

        {/* View Output */}
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            <motion.div
              key={`grid-${activeFilter}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {filteredProjects.map((project, idx) => (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.55, delay: (idx % 2) * 0.06, ease: EASE }}
                  className="group flex"
                >
                  <TiltGlowCard className="flex w-full flex-col overflow-hidden">
                    {/* Screenshot Media Frame */}
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(project.slug)}
                      className="m-zoom-trigger relative block w-full overflow-hidden border-b border-[#F4F2ED]/10 bg-[#090A0B] text-left cursor-pointer aspect-[16/10]"
                    >
                      <img
                        src={project.screenshot}
                        alt={project.name}
                        loading="lazy"
                        className="m-zoom h-full w-full object-cover object-top"
                      />
                    </button>

                    {/* Content */}
                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9C9EA4]">
                          <span className="font-medium text-[#D49653]">
                            {pickText(project.categoryLabel, lang)}
                          </span>
                          <span className="font-mono">{project.period}</span>
                        </div>

                        <h3 className="mt-2.5 text-xl font-bold tracking-tight text-[#F4F2ED]">
                          <button
                            type="button"
                            onClick={() => onOpenCaseStudy(project.slug)}
                            className="text-left transition-colors hover:text-[#D49653] cursor-pointer"
                          >
                            {project.name}
                          </button>
                        </h3>

                        <p className="mt-2 text-xs font-medium text-[#9C9EA4]">
                          {pickText(project.roleLabel, lang)} ·{' '}
                          {project.ownershipType === 'team'
                            ? pickText(uiText.projects.ownership.team, lang)
                            : pickText(uiText.projects.ownership.personal, lang)}
                        </p>

                        <p className="mt-3 text-[15px] leading-relaxed text-[#9C9EA4]">
                          {pickText(project.shortDescription, lang)}
                        </p>

                        <p className="mt-4 font-mono text-xs text-[#9C9EA4]">
                          {project.techStack.slice(0, 5).join(' · ')}
                        </p>
                      </div>

                      {/* Card Footer Links */}
                      <div className="mt-6 pt-4 border-t border-[#F4F2ED]/8 flex flex-wrap items-center justify-between gap-3">
                        <button
                          onClick={() => onOpenCaseStudy(project.slug)}
                          className="m-nudge inline-flex items-center gap-1.5 text-sm font-semibold text-[#F4F2ED] transition-colors hover:text-[#D49653] cursor-pointer"
                        >
                          <span>{pickText(uiText.projects.viewCaseStudy, lang)}</span>
                          <ArrowRight className="m-arrow h-4 w-4" />
                        </button>

                        <div className="flex items-center gap-4">
                          {project.githubRepos[0] && (
                            <a
                              href={project.githubRepos[0].url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9C9EA4] hover:text-[#F4F2ED] transition-colors"
                            >
                              <Github className="h-3.5 w-3.5" />
                              <span>GitHub</span>
                            </a>
                          )}

                          {project.liveDemoUrl && (
                            <a
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D49653] hover:text-[#F4F2ED] transition-colors"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              <span>{pickText(uiText.projects.liveDemo, lang)}</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </TiltGlowCard>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            /* Editorial Split Index + Sticky Preview (never covers row text!) */
            <motion.div
              key={`list-${activeFilter}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              {/* Left: Clean Index Rows */}
              <div className="lg:col-span-7 m-rows divide-y divide-[#F4F2ED]/10 border-t border-b border-[#F4F2ED]/10">
                {filteredProjects.map((project) => (
                  <div
                    key={project.slug}
                    onMouseEnter={() => setHoveredSlug(project.slug)}
                    onFocus={() => setHoveredSlug(project.slug)}
                    className="m-row py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#9C9EA4]">
                        <span className="text-[#D49653] font-medium">
                          {pickText(project.categoryLabel, lang)}
                        </span>
                        <span className="font-mono">{project.period}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(project.slug)}
                        className="mt-1.5 block text-left text-lg sm:text-xl font-bold text-[#F4F2ED] hover:text-[#D49653] transition-colors cursor-pointer"
                      >
                        {project.name}
                      </button>
                      <p className="mt-1 text-sm text-[#9C9EA4] line-clamp-1">
                        {pickText(project.shortDescription, lang)}
                      </p>
                    </div>

                    <button
                      onClick={() => onOpenCaseStudy(project.slug)}
                      className="m-nudge shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 rounded-md border border-[#F4F2ED]/16 px-3.5 py-2 text-xs font-semibold text-[#F4F2ED] transition-colors hover:border-[#F4F2ED]/40 hover:bg-[#17191D] cursor-pointer"
                    >
                      <span>{pickText(uiText.projects.viewCaseStudy, lang)}</span>
                      <ArrowRight className="m-arrow h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Right: Dedicated Sticky Preview Frame (never obscures titles) */}
              {previewProject && (
                <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
                  <div className="rounded-xl border border-[#F4F2ED]/12 bg-[#111316] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                    <div className="overflow-hidden rounded-lg border border-[#F4F2ED]/8 bg-[#090A0B] aspect-[16/10]">
                      <img
                        src={previewProject.screenshot}
                        alt={previewProject.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="px-2 pt-3 pb-1.5">
                      <p className="text-sm font-semibold text-[#F4F2ED]">
                        {previewProject.name}
                      </p>
                      <p className="mt-1 font-mono text-xs text-[#9C9EA4]">
                        {previewProject.techStack.slice(0, 5).join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default ProjectsSection;
