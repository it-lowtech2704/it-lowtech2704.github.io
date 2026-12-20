import { Github, Mail } from 'lucide-react';
import type { Lang } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';

interface FooterProps {
  lang: Lang;
  onNavigateHome: (sectionId?: string) => void;
}

export function Footer({ lang, onNavigateHome }: FooterProps) {
  return (
    <footer className="bg-[#080C14] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="text-xs text-slate-400">{pickText(uiText.footer.builtBy, lang)}</p>
          <p className="mt-1 font-mono text-[11px] text-slate-500">
            © 2026 Châu Gia Kiệt · React, TypeScript &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <button
            type="button"
            onClick={() => onNavigateHome('services')}
            className="hover:text-sky-400"
          >
            {pickText(uiText.nav.services, lang)}
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('projects')}
            className="hover:text-sky-400"
          >
            {pickText(uiText.nav.projects, lang)}
          </button>
          <a
            href="https://github.com/it-lowtech2704"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href="mailto:chaukiet2704@gmail.com"
            className="inline-flex items-center gap-1 hover:text-white"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
