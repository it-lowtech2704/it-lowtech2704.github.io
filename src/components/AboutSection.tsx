import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import type { Lang } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';

interface AboutSectionProps {
  lang: Lang;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function AboutSection({ lang }: AboutSectionProps) {
  return (
    <section id="about" className="border-b border-[#F4F2ED]/10 bg-[#090A0B] py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Biography */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-7 space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#F4F2ED]">
              {pickText(uiText.about.title, lang)}
            </h2>

            <div className="space-y-4 text-base leading-relaxed text-[#9C9EA4]">
              {uiText.about.paragraphs.map((p, idx) => (
                <p key={idx}>{pickText(p, lang)}</p>
              ))}
            </div>

            <div className="border-l-2 border-[#D49653] pl-4 py-1 flex items-start gap-3">
              <Info className="h-4 w-4 text-[#D49653] shrink-0 mt-1" />
              <p className="text-sm leading-relaxed text-[#9C9EA4]">
                {pickText(uiText.about.distinctionNote, lang)}
              </p>
            </div>
          </motion.div>

          {/* Verified Background List */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="lg:col-span-5"
          >
            <h3 className="text-sm font-semibold text-[#F4F2ED] pb-4 border-b border-[#F4F2ED]/12">
              {pickText(uiText.about.credentialsTitle, lang)}
            </h3>

            <ul className="divide-y divide-[#F4F2ED]/10">
              {uiText.about.credentials.map((cred, idx) => (
                <li key={idx} className="py-5 first:pt-5 last:pb-0">
                  <p className="text-[15px] font-semibold text-[#F4F2ED]">
                    {pickText(cred.title, lang)}
                  </p>
                  <p className="mt-1 text-sm text-[#9C9EA4]">
                    {pickText(cred.meta, lang)}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
