import { motion } from 'framer-motion';
import type { Lang } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';
import { TiltGlowCard } from './TiltGlowCard';

interface SkillsAndProcessProps {
  lang: Lang;
}

export function SkillsAndProcess({ lang }: SkillsAndProcessProps) {
  return (
    <>
      {/* 5. Skills & Technologies */}
      <section id="skills" className="border-b border-slate-800/70 bg-[#090E18] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="font-mono text-xs font-semibold tracking-wider text-sky-400">
              {pickText(uiText.skills.eyebrow, lang)}
            </div>
            <h2 className="mt-2 max-w-2xl font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {pickText(uiText.skills.title, lang)}
            </h2>
          </motion.div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {uiText.skills.groups.map((group, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <TiltGlowCard
                  maxTilt={3.5}
                  className="h-full rounded-2xl border border-slate-800 bg-[#0E1525]/95 p-5 shadow-lg transition hover:border-sky-500/40"
                >
                  <div className="relative z-10">
                    <h3 className="font-display text-base font-bold text-white">
                      {pickText(group.title, lang)}
                    </h3>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 font-mono text-xs text-slate-200 transition hover:border-sky-400/60 hover:bg-sky-500/10 hover:text-sky-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltGlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Development Process */}
      <section id="process" className="border-b border-slate-800/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="font-mono text-xs font-semibold tracking-wider text-sky-400">
              {pickText(uiText.process.eyebrow, lang)}
            </div>
            <h2 className="mt-2 max-w-2xl font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {pickText(uiText.process.title, lang)}
            </h2>
          </motion.div>

          <div className="relative mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {uiText.process.steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex"
              >
                <TiltGlowCard
                  maxTilt={5}
                  className="flex w-full flex-col rounded-2xl border border-slate-800 bg-[#0D1320]/95 p-5 transition hover:border-sky-500/40"
                >
                  <div className="relative z-10">
                    <span className="inline-flex rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-300">
                      STEP {step.num}
                    </span>
                    <h3 className="mt-3 font-display text-base font-bold text-white">
                      {pickText(step.title, lang)}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {pickText(step.desc, lang)}
                    </p>
                  </div>
                </TiltGlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
