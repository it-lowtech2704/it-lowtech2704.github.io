import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import type { Lang, ProjectCategoryKey } from '../types/portfolio';
import { servicesData } from '../data/services';
import { projectsData } from '../data/projects';
import { uiText, pickText } from '../data/translations';
import { TiltGlowCard } from './TiltGlowCard';

interface ServicesSectionProps {
  lang: Lang;
  onSelectServiceProjects: (category: ProjectCategoryKey) => void;
  onOpenProject: (slug: string) => void;
  onDiscussService: (categoryName: string) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function ServicesSection({
  lang,
  onSelectServiceProjects,
  onOpenProject,
  onDiscussService,
}: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-[#F4F2ED]/10 bg-[#090A0B] py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (no eyebrow badge) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-2xl"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#F4F2ED]">
            {pickText(uiText.services.title, lang)}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#9C9EA4]">
            {pickText(uiText.services.subtitle, lang)}
          </p>
        </motion.div>

        {/* Three Service Cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {servicesData.map((service, idx) => {
            const relatedProjects = projectsData.filter((p) =>
              service.relatedProjectSlugs.includes(p.slug),
            );
            const inquireCategoryValue =
              service.id === 'business-apps'
                ? 'Business Web Applications'
                : service.id === 'website-dev'
                  ? 'Website Development'
                  : 'Custom Full-stack Applications';

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: EASE }}
                className="flex"
              >
                <TiltGlowCard className="flex w-full flex-col justify-between p-7">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-[#F4F2ED]">
                        {pickText(service.name, lang)}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[#9C9EA4]">
                        {pickText(service.shortDescription, lang)}
                      </p>
                    </div>

                    {/* Business Problems */}
                    <div className="pt-4 border-t border-[#F4F2ED]/8">
                      <h4 className="text-xs font-semibold text-[#F4F2ED] mb-2.5">
                        {pickText(uiText.services.labels.problems, lang)}
                      </h4>
                      <ul className="space-y-2">
                        {service.businessProblems.map((prob, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9C9EA4]"
                          >
                            <span className="mt-2 h-1 w-1 rounded-full bg-[#D49653] shrink-0" />
                            <span>{pickText(prob, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Use Cases */}
                    <div className="pt-4 border-t border-[#F4F2ED]/8">
                      <h4 className="text-xs font-semibold text-[#F4F2ED] mb-2.5">
                        {pickText(uiText.services.labels.useCases, lang)}
                      </h4>
                      <ul className="space-y-2">
                        {service.useCases.map((uc, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D4D2CD]"
                          >
                            <Check className="h-4 w-4 text-[#D49653] shrink-0 mt-0.5" />
                            <span>{pickText(uc, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies (plain separated mono tokens, zero pill clutter) */}
                    <div className="pt-4 border-t border-[#F4F2ED]/8">
                      <h4 className="text-xs font-semibold text-[#F4F2ED] mb-2">
                        {pickText(uiText.services.labels.tech, lang)}
                      </h4>
                      <p className="font-mono text-xs leading-relaxed text-[#9C9EA4]">
                        {service.technologies.join(' · ')}
                      </p>
                    </div>

                    {/* Related Projects */}
                    <div className="pt-4 border-t border-[#F4F2ED]/8">
                      <h4 className="text-xs font-semibold text-[#F4F2ED] mb-2.5">
                        {pickText(uiText.services.labels.related, lang)}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {relatedProjects.map((proj) => (
                          <button
                            key={proj.slug}
                            onClick={() => onOpenProject(proj.slug)}
                            className="inline-flex items-center gap-1 rounded-md border border-[#F4F2ED]/14 bg-[#090A0B] px-2.5 py-1 text-xs font-medium text-[#F4F2ED] transition-colors hover:border-[#D49653] hover:text-[#D49653] cursor-pointer"
                          >
                            <span>{proj.name.split('—')[0].trim()}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer CTAs */}
                  <div className="mt-7 pt-5 border-t border-[#F4F2ED]/10 flex flex-col gap-2.5">
                    <button
                      onClick={() => onSelectServiceProjects(service.id)}
                      className="m-nudge flex w-full items-center justify-between rounded-md bg-[#F4F2ED] px-4 py-2.5 text-sm font-semibold text-[#090A0B] transition-colors hover:bg-[#D49653] cursor-pointer"
                    >
                      <span>{pickText(uiText.services.labels.exploreBtn, lang)}</span>
                      <ArrowRight className="m-arrow h-4 w-4" />
                    </button>

                    <button
                      onClick={() => onDiscussService(inquireCategoryValue)}
                      className="flex w-full items-center justify-center rounded-md border border-[#F4F2ED]/15 bg-transparent px-4 py-2 text-xs font-medium text-[#9C9EA4] transition-colors hover:border-[#F4F2ED]/35 hover:text-[#F4F2ED] cursor-pointer"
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

export default ServicesSection;
