import type { Lang } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';

interface SkillsAndProcessProps {
  lang: Lang;
}

export function SkillsAndProcess({ lang }: SkillsAndProcessProps) {
  return (
    <>
      {/* 5. Skills & Technologies */}
      <section id="skills" className="border-b border-slate-800/70 bg-[#0A0F1A] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="font-mono text-xs font-semibold tracking-wider text-sky-400">
            {pickText(uiText.skills.eyebrow, lang)}
          </div>
          <h2 className="mt-2 max-w-2xl font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {pickText(uiText.skills.title, lang)}
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {uiText.skills.groups.map((group, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-800 bg-[#0E1525] p-5"
              >
                <h3 className="font-display text-base font-bold text-white">
                  {pickText(group.title, lang)}
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Development Process */}
      <section id="process" className="border-b border-slate-800/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="font-mono text-xs font-semibold tracking-wider text-sky-400">
            {pickText(uiText.process.eyebrow, lang)}
          </div>
          <h2 className="mt-2 max-w-2xl font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {pickText(uiText.process.title, lang)}
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {uiText.process.steps.map((step) => (
              <div
                key={step.num}
                className="flex flex-col rounded-2xl border border-slate-800 bg-[#0D1320] p-5"
              >
                <span className="font-mono text-xs font-bold text-sky-400">
                  STEP {step.num}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-white">
                  {pickText(step.title, lang)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {pickText(step.desc, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
