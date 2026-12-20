import { ArrowRight, ExternalLink, Github, Lock } from 'lucide-react';
import type { Lang, ProjectCategoryKey } from '../types/portfolio';
import { projectsData } from '../data/projects';
import { uiText, pickText } from '../data/translations';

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
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-xs font-semibold tracking-wider text-sky-400">
              {pickText(uiText.projects.eyebrow, lang)}
            </div>
            <h2 className="mt-2 max-w-2xl font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {pickText(uiText.projects.title, lang)}
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300">
              {pickText(uiText.projects.subtitle, lang)}
            </p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mt-7 flex flex-wrap gap-2">
          {filterTabs.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onChangeFilter(tab)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-sky-500 text-slate-950 shadow-sm shadow-sky-500/25'
                    : 'border border-slate-800 bg-[#0D1320] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {pickText(uiText.projects.filters[tab], lang)}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0D1320] transition hover:border-sky-500/40"
            >
              {/* Real Project Screenshot */}
              <div
                onClick={() => onOpenCaseStudy(project.slug)}
                className="relative aspect-[16/9] cursor-pointer overflow-hidden border-b border-slate-800 bg-slate-950"
              >
                <img
                  src={project.screenshot}
                  alt={project.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C14]/80 via-transparent to-transparent" />
                <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                  <span className="rounded-md border border-slate-700/80 bg-slate-950/85 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-300 backdrop-blur">
                    {pickText(project.categoryLabel, lang)}
                  </span>
                  <span
                    className={`rounded-md border px-2 py-1 font-mono text-[11px] backdrop-blur ${
                      project.ownershipType === 'personal'
                        ? 'border-emerald-500/40 bg-emerald-950/80 text-emerald-300'
                        : 'border-slate-700/80 bg-slate-950/85 text-slate-300'
                    }`}
                  >
                    {pickText(uiText.projects.ownership[project.ownershipType], lang)}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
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
                        className="rounded-md border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-300"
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
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
                  >
                    <span>{pickText(uiText.projects.viewCaseStudy, lang)}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
