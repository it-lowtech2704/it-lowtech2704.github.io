import { Award, ShieldCheck } from 'lucide-react';
import type { Lang } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  return (
    <section id="about" className="border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="font-mono text-xs font-semibold tracking-wider text-sky-400">
          {pickText(uiText.about.eyebrow, lang)}
        </div>
        <h2 className="mt-2 max-w-3xl font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {pickText(uiText.about.title, lang)}
        </h2>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {uiText.about.paragraphs.map((p, i) => (
              <p key={i} className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {pickText(p, lang)}
              </p>
            ))}

            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4 text-xs leading-relaxed text-emerald-200/90 sm:text-sm">
              <div className="mb-1 flex items-center gap-2 font-semibold text-emerald-300">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>{lang === 'en' ? 'Scope & Attribution Clarity' : 'Minh bạch phạm vi & vai trò'}</span>
              </div>
              {pickText(uiText.about.distinctionNote, lang)}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-[#0D1320] p-5">
              <div className="mb-4 flex items-center gap-2 font-display text-sm font-bold text-white">
                <Award className="h-4 w-4 text-sky-400" />
                <span>{pickText(uiText.about.credentialsTitle, lang)}</span>
              </div>

              <div className="space-y-4">
                {uiText.about.credentials.map((cred, i) => (
                  <div
                    key={i}
                    className="border-l-2 border-sky-500/40 pl-3.5"
                  >
                    <div className="text-sm font-semibold text-slate-100">
                      {pickText(cred.title, lang)}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-400">
                      {pickText(cred.meta, lang)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
