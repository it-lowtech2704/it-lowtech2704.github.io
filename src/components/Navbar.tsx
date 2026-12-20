import { useState } from 'react';
import { Globe, Menu, X, Terminal } from 'lucide-react';
import type { Lang } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  onNavigateHome: (sectionId?: string) => void;
  isCaseStudyView: boolean;
}

export function Navbar({ lang, onToggleLang, onNavigateHome, isCaseStudyView }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: string; label: { en: string; vi: string } }[] = [
    { id: 'about', label: uiText.nav.about },
    { id: 'services', label: uiText.nav.services },
    { id: 'projects', label: uiText.nav.projects },
    { id: 'skills', label: uiText.nav.skills },
    { id: 'process', label: uiText.nav.process },
    { id: 'contact', label: uiText.nav.contact },
  ];

  const handleLink = (id?: string) => {
    setMobileOpen(false);
    onNavigateHome(id);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#080C14]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => handleLink()}
          className="group flex items-center gap-2.5 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400 transition group-hover:border-sky-400/60 group-hover:bg-sky-500/20">
            <Terminal className="h-4 w-4" />
          </span>
          <div>
            <span className="block font-display text-sm font-bold tracking-tight text-slate-100">
              Châu Gia Kiệt
            </span>
            <span className="block font-mono text-[11px] text-slate-400">
              {isCaseStudyView
                ? lang === 'en'
                  ? 'Case Study View'
                  : 'Chi tiết Dự án'
                : 'Full-stack Developer'}
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLink(item.id)}
              className="text-sm font-medium text-slate-300 transition hover:text-sky-400"
            >
              {pickText(item.label, lang)}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle Language"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1.5 font-mono text-xs font-medium text-slate-200 transition hover:border-sky-500/50 hover:text-sky-300"
          >
            <Globe className="h-3.5 w-3.5 text-sky-400" />
            <span>{lang === 'en' ? 'EN / vi' : 'VI / en'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleLink('contact')}
            className="hidden rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-sky-400 sm:inline-flex"
          >
            {pickText(uiText.nav.contact, lang)}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex rounded-lg border border-slate-800 p-2 text-slate-300 hover:border-slate-700 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#0B111E] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLink(item.id)}
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/70 hover:text-sky-400"
              >
                {pickText(item.label, lang)}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
