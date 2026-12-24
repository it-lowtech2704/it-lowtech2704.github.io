import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Lang, ProjectCategoryKey } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';
import { projectsData } from '../data/projects';
import { Hero3DCanvas } from './Hero3DCanvas';

interface HeroProps {
  lang: Lang;
  onPrimaryCta: () => void;
  onSecondaryCta: () => void;
  onQuickCategory: (category: ProjectCategoryKey) => void;
  onOpenProject?: (slug: string) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const FEATURED_SLUGS = ['capnong', 'pet-eye', 'hai-san-co-tien'] as const;

export function Hero({
  lang,
  onPrimaryCta,
  onSecondaryCta,
  onQuickCategory,
  onOpenProject,
}: HeroProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(FEATURED_SLUGS[0]);
  const showcaseProjects = FEATURED_SLUGS.map(
    (slug) => projectsData.find((p) => p.slug === slug) ?? projectsData[0],
  );
  const currentProject =
    showcaseProjects.find((p) => p.slug === selectedSlug) ?? showcaseProjects[0];

  const domainItems: { key: ProjectCategoryKey; title: string; detail: string }[] = [
    {
      key: 'business-apps',
      title: lang === 'en' ? 'Business Web Applications' : 'Ứng dụng Quản lý Doanh nghiệp',
      detail:
        lang === 'en'
          ? 'Order dispatch, dashboards, role-based access & exports'
          : 'Điều phối đơn hàng, dashboard, phân quyền & xuất báo cáo',
    },
    {
      key: 'website-dev',
      title: lang === 'en' ? 'Website Development' : 'Phát triển Website',
      detail:
        lang === 'en'
          ? 'Responsive brand sites, showcases & inquiry conversion'
          : 'Website thương hiệu, giới thiệu sản phẩm & thu thập khách hàng',
    },
    {
      key: 'custom-fullstack',
      title: lang === 'en' ? 'Custom Full-stack Applications' : 'Ứng dụng Full-stack Theo Yêu Cầu',
      detail:
        lang === 'en'
          ? 'Bookings, wallets, real-time sockets & cloud deployment'
          : 'Đặt dịch vụ, ví đối soát, real-time & triển khai Cloud',
    },
  ];

  return (
    <section className="relative overflow-hidden border-b border-[#F4F2ED]/10 bg-[#090A0B]">
      {/* Architectural WebGL topological ground, kept soft on the right side behind the stage */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[68%] opacity-75"
        aria-hidden="true"
      >
        <Hero3DCanvas />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090A0B] via-[#090A0B]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B] via-transparent to-[#090A0B]/40" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Crisp Editorial Positioning & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-sm font-medium text-[#D49653]">
              {pickText(uiText.hero.badge, lang)}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.03em] leading-[1.04] text-[#F4F2ED]">
              {pickText(uiText.hero.headline, lang)}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#9C9EA4] max-w-xl">
              {pickText(uiText.hero.subheadline, lang)}
            </p>

            {/* Primary & Secondary CTAs (required verbatim wording) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={onPrimaryCta}
                className="m-nudge inline-flex items-center gap-2 rounded-md bg-[#F4F2ED] px-5 py-3 text-sm font-semibold text-[#090A0B] transition-colors hover:bg-[#D49653] cursor-pointer"
              >
                <span>{pickText(uiText.hero.primaryCta, lang)}</span>
                <ArrowRight className="m-arrow h-4 w-4" />
              </button>

              <button
                onClick={onSecondaryCta}
                className="inline-flex items-center gap-2 rounded-md border border-[#F4F2ED]/18 bg-[#111316] px-5 py-3 text-sm font-medium text-[#F4F2ED] transition-colors hover:border-[#F4F2ED]/40 cursor-pointer"
              >
                <span>{pickText(uiText.hero.secondaryCta, lang)}</span>
              </button>

              <a
                href="https://github.com/it-lowtech2704"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#9C9EA4] transition-colors hover:text-[#F4F2ED]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#9C9EA4]">
              <span className="whitespace-nowrap">chaukiet2704@gmail.com</span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">+84 836 769 459</span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">
                {lang === 'en' ? 'Ho Chi Minh City, Vietnam' : 'TP. Hồ Chí Minh'}
              </span>
            </div>
          </motion.div>

          {/* Right Column: Live Work Stage (real shipped UI screenshots, nested radii, no floating toy pills) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="rounded-xl border border-[#F4F2ED]/14 bg-[#111316] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              {/* Quiet project selector bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 pt-1.5 pb-2.5 border-b border-[#F4F2ED]/8">
                <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Featured work preview">
                  {showcaseProjects.map((proj) => {
                    const isSelected = proj.slug === currentProject.slug;
                    const shortTitle = proj.name.split('—')[0].trim();
                    return (
                      <button
                        key={proj.slug}
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedSlug(proj.slug)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#F4F2ED] text-[#090A0B]'
                            : 'text-[#9C9EA4] hover:text-[#F4F2ED]'
                        }`}
                      >
                        {shortTitle}
                      </button>
                    );
                  })}
                </div>

                <span className="font-mono text-[11px] text-[#9C9EA4]">
                  {currentProject.period}
                </span>
              </div>

              {/* Screenshot Surface */}
              <div className="mt-2 overflow-hidden rounded-lg border border-[#F4F2ED]/8 bg-[#090A0B] aspect-[16/10]">
                <img
                  src={currentProject.screenshot}
                  alt={currentProject.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* Grounded Work Caption & Direct Action */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2.5 pt-3 pb-1.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#F4F2ED]">
                    {currentProject.name}
                  </p>
                  <p className="truncate text-xs text-[#9C9EA4]">
                    {pickText(currentProject.roleLabel, lang)}
                  </p>
                </div>

                {onOpenProject && (
                  <button
                    onClick={() => onOpenProject(currentProject.slug)}
                    className="m-nudge shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D49653] hover:text-[#F4F2ED] transition-colors cursor-pointer"
                  >
                    <span>{pickText(uiText.projects.viewCaseStudy, lang)}</span>
                    <ArrowRight className="m-arrow h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Three Service Pillars Strip — calm architectural hairline divider */}
        <div className="mt-14 pt-8 border-t border-[#F4F2ED]/10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {domainItems.map((item) => (
            <button
              key={item.key}
              onClick={() => onQuickCategory(item.key)}
              className="group text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#F4F2ED] group-hover:text-[#D49653] transition-colors">
                  {item.title}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[#9C9EA4] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#D49653]" />
              </div>
              <p className="mt-1 text-sm text-[#9C9EA4] leading-relaxed">
                {item.detail}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
