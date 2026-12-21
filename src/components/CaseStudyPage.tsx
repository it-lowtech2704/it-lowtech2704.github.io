import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, ExternalLink, Github, Info } from 'lucide-react';
import type { Lang, ProjectCategoryKey, ProjectItem } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';

interface CaseStudyPageProps {
  lang: Lang;
  project: ProjectItem;
  onBack: () => void;
  onHaveSimilarProject: (category: string) => void;
}

const categoryToInquiry: Record<ProjectCategoryKey, string> = {
  'business-apps': 'Business Web Applications',
  'website-dev': 'Website Development',
  'custom-fullstack': 'Custom Full-stack Applications',
};

export function CaseStudyPage({
  lang,
  project,
  onBack,
  onHaveSimilarProject,
}: CaseStudyPageProps) {
  const cs = project.caseStudy;
  const primaryCategory = project.serviceCategories[0] ?? 'custom-fullstack';

  return (
    <motion.main
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-[#070808] pb-20 pt-8 sm:pt-12"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0D0E0D] px-4 py-2 font-mono text-xs font-semibold text-zinc-200 transition hover:border-[#C7FF3E]/50 hover:text-[#C7FF3E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{pickText(uiText.caseStudy.backToProjects, lang)}</span>
        </button>

        {/* Header */}
        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#C7FF3E]/35 bg-[#C7FF3E]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#C7FF3E]">
              {pickText(project.categoryLabel, lang)}
            </span>
            <span className="rounded-full border border-white/15 bg-zinc-950 px-3 py-1 font-mono text-[11px] text-zinc-300">
              {pickText(project.roleLabel, lang)}
            </span>
            <span className="font-mono text-xs text-zinc-500">{project.period}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {project.name}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-zinc-300">
            {pickText(project.tagline, lang)}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {project.githubRepos.map((repo) => (
              <a
                key={repo.url}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0E0F0E] px-3.5 py-2 font-mono text-xs font-semibold text-zinc-200 transition hover:border-[#C7FF3E]/50 hover:text-white"
              >
                <Github className="h-3.5 w-3.5 text-[#C7FF3E]" />
                <span>{pickText(repo.label, lang)}</span>
              </a>
            ))}

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#C7FF3E] px-4 py-2 font-mono text-xs font-bold text-black transition hover:bg-[#d8ff72]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{pickText(uiText.projects.liveDemo, lang)}</span>
              </a>
            )}
          </div>

          {project.liveDemoStatusNote && (
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-white/10 bg-[#0D0E0D] px-4 py-3 text-xs text-zinc-300">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C7FF3E]" />
              <span>{pickText(project.liveDemoStatusNote, lang)}</span>
            </div>
          )}
        </div>

        {/* Real Screenshots */}
        <div className="mt-8 space-y-4">
          <figure className="overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl">
            <img
              src={project.screenshot}
              alt={project.name}
              className="w-full object-cover"
            />
            <figcaption className="border-t border-white/10 bg-[#0D0E0D] px-4 py-2.5 font-mono text-[11px] text-zinc-400">
              {pickText(project.screenshotCaption, lang)}
            </figcaption>
          </figure>

          {project.secondaryScreenshot && (
            <figure className="overflow-hidden rounded-2xl border border-white/15 bg-black shadow-xl">
              <img
                src={project.secondaryScreenshot}
                alt={`${project.name} configuration`}
                className="w-full object-cover"
              />
            </figure>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-white/10 bg-[#0D0E0D] px-2.5 py-1 font-mono text-xs text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* 11-Section Case Study */}
        <div className="mt-10 space-y-6">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#0D0E0D] p-5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#C7FF3E]">
                {pickText(uiText.caseStudy.sections[1], lang)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {pickText(cs.businessProblem, lang)}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0D0E0D] p-5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#C7FF3E]">
                {pickText(uiText.caseStudy.sections[2], lang)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {pickText(cs.targetUsers, lang)}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D0E0D] p-5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#C7FF3E]">
              {pickText(uiText.caseStudy.sections[3], lang)}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              {pickText(cs.solutionOverview, lang)}
            </p>
          </div>

          <div className="rounded-2xl border border-[#C7FF3E]/25 bg-[#0D0E0D] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#C7FF3E]">
                {pickText(uiText.caseStudy.sections[4], lang)}
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#C7FF3E]/30 bg-[#C7FF3E]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#C7FF3E]">
                <CheckCircle2 className="h-3 w-3" />
                <span>{pickText(uiText.caseStudy.implementedBadge, lang)}</span>
              </span>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-zinc-200">
              {cs.implementedFunctionality.map((item, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C7FF3E]" />
                  <span>{pickText(item, lang)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#0D0E0D] p-5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
                {pickText(uiText.caseStudy.sections[5], lang)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {pickText(cs.frontendImplementation, lang)}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0D0E0D] p-5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
                {pickText(uiText.caseStudy.sections[6], lang)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {pickText(cs.backendImplementation, lang)}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0D0E0D] p-5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
                {pickText(uiText.caseStudy.sections[7], lang)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {pickText(cs.databaseDesign, lang)}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0D0E0D] p-5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
                {pickText(uiText.caseStudy.sections[8], lang)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {pickText(cs.architecture, lang)}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D0E0D] p-5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#C7FF3E]">
              {pickText(uiText.caseStudy.sections[9], lang)}
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              {cs.technicalDecisions.map((dec, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7FF3E]" />
                  <span>{pickText(dec, lang)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D0E0D] p-5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#C7FF3E]">
              {pickText(uiText.caseStudy.sections[10], lang)}
            </h2>
            <div className="mt-3 space-y-4">
              {cs.challengesAndSolutions.map((pair, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/10 bg-black/70 p-4 text-sm"
                >
                  <div className="text-amber-300">
                    <span className="font-mono text-xs font-bold uppercase">
                      {pickText(uiText.caseStudy.challengeLabel, lang)}:{' '}
                    </span>
                    <span className="text-zinc-200">{pickText(pair.challenge, lang)}</span>
                  </div>
                  <div className="mt-2 text-[#C7FF3E]">
                    <span className="font-mono text-xs font-bold uppercase">
                      {pickText(uiText.caseStudy.solutionLabel, lang)}:{' '}
                    </span>
                    <span className="text-zinc-200">{pickText(pair.solution, lang)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-500/25 bg-[#0D0E0D] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
                {pickText(uiText.caseStudy.sections[11], lang)}
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-300">
                <Clock className="h-3 w-3" />
                <span>{pickText(uiText.caseStudy.proposedBadge, lang)}</span>
              </span>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              {cs.proposedFutureImprovements.map((imp, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="text-amber-300">›</span>
                  <span>{pickText(imp, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#C7FF3E]/30 bg-gradient-to-r from-[#C7FF3E]/10 via-[#0D0E0D] to-sky-500/10 p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-lg font-bold text-white">
              {pickText(uiText.caseStudy.ctaSimilar, lang)}
            </h3>
            <p className="mt-1 text-sm text-zinc-300">
              {lang === 'en'
                ? 'Let us discuss your requirements, architecture options, and timeline.'
                : 'Hãy chia sẻ yêu cầu của bạn để cùng trao đổi giải pháp kỹ thuật phù hợp.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onHaveSimilarProject(categoryToInquiry[primaryCategory])}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C7FF3E] px-6 py-3 text-sm font-bold text-black shadow-lg transition hover:bg-[#d8ff72]"
          >
            <span>{pickText(uiText.caseStudy.ctaSimilar, lang)}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.main>
  );
}
