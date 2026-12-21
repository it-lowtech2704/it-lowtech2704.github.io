import { motion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';
import type { Lang } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';
import { TiltGlowCard } from './TiltGlowCard';

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  return (
    <section id="about" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C7FF3E]">
            {pickText(uiText.about.eyebrow, lang)}
          </div>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {pickText(uiText.about.title, lang)}
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="space-y-4 lg:col-span-7"
          >
            {uiText.about.paragraphs.map((p, i) => (
              <p key={i} className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                {pickText(p, lang)}
              </p>
            ))}

            <div className="rounded-2xl border border-[#C7FF3E]/25 bg-[#C7FF3E]/5 p-4 text-xs leading-relaxed text-zinc-200 sm:text-sm">
              <div className="mb-1 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#C7FF3E]">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>{lang === 'en' ? 'Scope & Attribution Clarity' : 'Minh bạch phạm vi & vai trò'}</span>
              </div>
              {pickText(uiText.about.distinctionNote, lang)}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="lg:col-span-5"
          >
            <TiltGlowCard
              maxTilt={4}
              className="rounded-2xl border border-white/10 bg-[#0D0E0D] p-6 shadow-2xl transition hover:border-[#C7FF3E]/40"
            >
              <div className="relative z-10">
                <div className="mb-5 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#C7FF3E]">
                  <Award className="h-4 w-4" />
                  <span>{pickText(uiText.about.credentialsTitle, lang)}</span>
                </div>

                <div className="space-y-4">
                  {uiText.about.credentials.map((cred, i) => (
                    <div
                      key={i}
                      className="border-l-2 border-[#C7FF3E]/40 pl-3.5 transition hover:border-[#C7FF3E]"
                    >
                      <div className="text-sm font-semibold text-white">
                        {pickText(cred.title, lang)}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-zinc-400">
                        {pickText(cred.meta, lang)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TiltGlowCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
