import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, ExternalLink, Github } from 'lucide-react';
import type { Lang, ProjectItem } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';

interface CaseStudyPageProps {
  lang: Lang;
  project: ProjectItem;
  onBack: () => void;
  onHaveSimilarProject: (categoryName: string) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function CaseStudyPage({
  lang,
  project,
  onBack,
  onHaveSimilarProject,
}: CaseStudyPageProps) {
  const cs = project.caseStudy;
  const s = uiText.caseStudy.sections;

  const inquireCategory = project.serviceCategories.includes('website-dev')
    ? 'Website Development'
    : project.serviceCategories.includes('business-apps')
      ? 'Business Web Applications'
      : 'Custom Full-stack Applications';

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="min-h-screen bg-[#090A0B] py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1040px] px-6 sm:px-8">
        {/* Back button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#9C9EA4] transition-colors hover:text-[#F4F2ED] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{pickText(uiText.caseStudy.backToProjects, lang)}</span>
        </button>

        {/* Case Study Header */}
        <header className="mt-8 pb-8 border-b border-[#F4F2ED]/10">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#9C9EA4]">
            <span className="font-semibold text-[#D49653]">
              {pickText(project.categoryLabel, lang)}
            </span>
            <span>·</span>
            <span className="font-mono">{project.period}</span>
            <span>·</span>
            <span>
              {project.ownershipType === 'team'
                ? pickText(uiText.projects.ownership.team, lang)
                : pickText(uiText.projects.ownership.personal, lang)}
            </span>
          </div>

          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F4F2ED]">
            {project.name}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-[#9C9EA4]">
            {pickText(project.tagline, lang)}
          </p>

          <p className="mt-3 text-sm font-medium text-[#D4D2CD]">
            {pickText(project.roleLabel, lang)}
          </p>

          {/* Links */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.githubRepos.map((repo) => (
              <a
                key={repo.url}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#F4F2ED]/15 bg-[#111316] px-3.5 py-2 text-xs font-medium text-[#F4F2ED] transition-colors hover:border-[#F4F2ED]/35"
              >
                <Github className="h-3.5 w-3.5 text-[#9C9EA4]" />
                <span>{pickText(repo.label, lang)}</span>
              </a>
            ))}

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#F4F2ED] px-4 py-2 text-xs font-semibold text-[#090A0B] transition-colors hover:bg-[#D49653]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{pickText(uiText.projects.liveDemo, lang)}</span>
              </a>
            )}
          </div>

          {project.liveDemoStatusNote && (
            <p className="mt-4 text-xs text-[#9C9EA4]">
              {pickText(project.liveDemoStatusNote, lang)}
            </p>
          )}
        </header>

        {/* Primary Screenshot Showcase */}
        <figure className="mt-10 rounded-xl border border-[#F4F2ED]/12 bg-[#111316] p-2.5">
          <div className="overflow-hidden rounded-lg border border-[#F4F2ED]/8 bg-[#090A0B]">
            <img
              src={project.screenshot}
              alt={project.name}
              className="w-full h-auto object-cover"
            />
          </div>
          <figcaption className="px-2 pt-3 pb-1 text-xs leading-relaxed text-[#9C9EA4]">
            {pickText(project.screenshotCaption, lang)}
          </figcaption>
        </figure>

        {/* Secondary Screenshot if available */}
        {project.secondaryScreenshot && (
          <figure className="mt-6 rounded-xl border border-[#F4F2ED]/12 bg-[#111316] p-2.5">
            <div className="overflow-hidden rounded-lg border border-[#F4F2ED]/8 bg-[#090A0B]">
              <img
                src={project.secondaryScreenshot}
                alt={`${project.name} secondary view`}
                className="w-full h-auto object-cover"
              />
            </div>
          </figure>
        )}

        {/* Tech Stack */}
        <div className="mt-8 pb-8 border-b border-[#F4F2ED]/10">
          <p className="font-mono text-xs leading-relaxed text-[#9C9EA4]">
            {project.techStack.join(' · ')}
          </p>
        </div>

        {/* 11-Part Structured Case Study */}
        <div className="mt-12 space-y-12">
          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-[#F4F2ED]">{pickText(s[1], lang)}</h2>
            <p className="text-base leading-relaxed text-[#D4D2CD]">
              {pickText(cs.businessProblem, lang)}
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-[#F4F2ED]">{pickText(s[2], lang)}</h2>
            <p className="text-base leading-relaxed text-[#D4D2CD]">
              {pickText(cs.targetUsers, lang)}
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-xl font-bold text-[#F4F2ED]">{pickText(s[3], lang)}</h2>
            <p className="text-base leading-relaxed text-[#D4D2CD]">
              {pickText(cs.solutionOverview, lang)}
            </p>
          </section>

          <section className="rounded-xl border border-[#F4F2ED]/12 bg-[#111316] p-6 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-[#F4F2ED]">{pickText(s[4], lang)}</h2>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D49653]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{pickText(uiText.caseStudy.implementedBadge, lang)}</span>
              </span>
            </div>
            <ul className="space-y-2.5">
              {cs.implementedFunctionality.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#D4D2CD]">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D49653] shrink-0" />
                  <span>{pickText(item, lang)}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            <section className="border-t border-[#F4F2ED]/10 pt-5 space-y-2.5">
              <h2 className="text-lg font-bold text-[#F4F2ED]">{pickText(s[5], lang)}</h2>
              <p className="text-sm leading-relaxed text-[#9C9EA4]">
                {pickText(cs.frontendImplementation, lang)}
              </p>
            </section>

            <section className="border-t border-[#F4F2ED]/10 pt-5 space-y-2.5">
              <h2 className="text-lg font-bold text-[#F4F2ED]">{pickText(s[6], lang)}</h2>
              <p className="text-sm leading-relaxed text-[#9C9EA4]">
                {pickText(cs.backendImplementation, lang)}
              </p>
            </section>

            <section className="border-t border-[#F4F2ED]/10 pt-5 space-y-2.5">
              <h2 className="text-lg font-bold text-[#F4F2ED]">{pickText(s[7], lang)}</h2>
              <p className="text-sm leading-relaxed text-[#9C9EA4]">
                {pickText(cs.databaseDesign, lang)}
              </p>
            </section>

            <section className="border-t border-[#F4F2ED]/10 pt-5 space-y-2.5">
              <h2 className="text-lg font-bold text-[#F4F2ED]">{pickText(s[8], lang)}</h2>
              <p className="text-sm leading-relaxed text-[#9C9EA4]">
                {pickText(cs.architecture, lang)}
              </p>
            </section>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#F4F2ED]">{pickText(s[9], lang)}</h2>
            <ul className="space-y-2.5 border-l border-[#F4F2ED]/15 pl-4">
              {cs.technicalDecisions.map((dec, idx) => (
                <li key={idx} className="text-[15px] leading-relaxed text-[#D4D2CD]">
                  {pickText(dec, lang)}
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#F4F2ED]">{pickText(s[10], lang)}</h2>
            <div className="divide-y divide-[#F4F2ED]/10 border-t border-b border-[#F4F2ED]/10">
              {cs.challengesAndSolutions.map((pair, idx) => (
                <div key={idx} className="py-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs font-semibold text-[#D49653] mb-1.5">
                      {pickText(uiText.caseStudy.challengeLabel, lang)}
                    </p>
                    <p className="text-sm leading-relaxed text-[#D4D2CD]">
                      {pickText(pair.challenge, lang)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#F4F2ED] mb-1.5">
                      {pickText(uiText.caseStudy.solutionLabel, lang)}
                    </p>
                    <p className="text-sm leading-relaxed text-[#9C9EA4]">
                      {pickText(pair.solution, lang)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-dashed border-[#F4F2ED]/18 bg-[#111316]/60 p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#F4F2ED]">{pickText(s[11], lang)}</h2>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#9C9EA4]">
                <Clock className="h-3.5 w-3.5" />
                <span>{pickText(uiText.caseStudy.proposedBadge, lang)}</span>
              </span>
            </div>
            <ul className="space-y-2">
              {cs.proposedFutureImprovements.map((imp, idx) => (
                <li key={idx} className="text-sm leading-relaxed text-[#9C9EA4]">
                  • {pickText(imp, lang)}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Bottom Case Study CTA */}
        <div className="mt-14 pt-8 border-t border-[#F4F2ED]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#F4F2ED]">
              {pickText(uiText.caseStudy.ctaSimilar, lang)}
            </h2>
            <p className="mt-1 text-sm text-[#9C9EA4]">
              {lang === 'en'
                ? 'Discuss requirements for a similar business application or website.'
                : 'Trao đổi yêu cầu cho một ứng dụng hoặc website tương tự.'}
            </p>
          </div>

          <button
            onClick={() => onHaveSimilarProject(inquireCategory)}
            className="m-nudge shrink-0 inline-flex items-center gap-2 rounded-md bg-[#F4F2ED] px-5 py-3 text-sm font-semibold text-[#090A0B] transition-colors hover:bg-[#D49653] cursor-pointer"
          >
            <span>{pickText(uiText.caseStudy.ctaSimilar, lang)}</span>
            <ArrowRight className="m-arrow h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default CaseStudyPage;
