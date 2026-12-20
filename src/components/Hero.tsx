import { ArrowRight, Github, Mail, Layers } from 'lucide-react';
import type { Lang } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';

interface HeroProps {
  lang: Lang;
  onPrimaryCta: () => void;
  onSecondaryCta: () => void;
}

export function Hero({ lang, onPrimaryCta, onSecondaryCta }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800/70 bg-grid-pattern">
      <div className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-sky-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>{pickText(uiText.hero.badge, lang)}</span>
          </div>

          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
            {pickText(uiText.hero.headline, lang)}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {pickText(uiText.hero.subheadline, lang)}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onPrimaryCta}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400"
            >
              <span>{pickText(uiText.hero.primaryCta, lang)}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onSecondaryCta}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-500/50 hover:text-sky-300"
            >
              <Layers className="h-4 w-4 text-sky-400" />
              <span>{pickText(uiText.hero.secondaryCta, lang)}</span>
            </button>

            <a
              href="https://github.com/it-lowtech2704"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs text-slate-400 sm:text-sm">
            <Mail className="h-3.5 w-3.5 shrink-0 text-sky-400" />
            <span>{pickText(uiText.hero.contactLine, lang)}</span>
          </div>
        </div>

        {/* 3 capability pillars */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {uiText.hero.highlights.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-800/90 bg-[#0D1320]/90 p-4 backdrop-blur"
            >
              <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
                {pickText(item.label, lang)}
              </div>
              <div className="mt-1.5 font-mono text-sm font-semibold text-sky-300">
                {pickText(item.value, lang)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
