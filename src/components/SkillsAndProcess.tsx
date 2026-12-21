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
      <section id="skills" className="border-b border-white/10 bg-[#0A0B0A] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C7FF3E]">
              {pickText(uiText.skills.eyebrow, lang)}
            </div>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {pickText(uiText.skills.title, lang)}
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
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
                  className="h-full rounded-2xl border border-white/10 bg-[#0E0F0E] p-6 shadow-xl transition hover:border-[#C7FF3E]/40"
                >
                  <div className="relative z-10">
                    <h3 className="font-display text-base font-bold text-white">
                      {pickText(group.title, lang)}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-white/10 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-200 transition hover:border-[#C7FF3E]/60 hover:bg-[#C7FF3E]/10 hover:text-[#C7FF3E]"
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
      <section id="process" className="border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C7FF3E]">
              {pickText(uiText.process.eyebrow, lang)}
            </div>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {pickText(uiText.process.title, lang)}
            </h2>
          </motion.div>

          <div className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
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
                  className="flex w-full flex-col rounded-2xl border border-white/10 bg-[#0D0E0D] p-5 transition hover:border-[#C7FF3E]/45"
                >
                  <div className="relative z-10">
                    <span className="inline-flex rounded-full border border-[#C7FF3E]/35 bg-[#C7FF3E]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#C7FF3E]">
                      STEP {step.num}
                    </span>
                    <h3 className="mt-3 font-display text-base font-bold text-white">
                      {pickText(step.title, lang)}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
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
