import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import type { Lang } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  onNavigateHome: (sectionId?: string) => void;
  isCaseStudyView: boolean;
}

function getHcmcTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export function Navbar({ lang, onToggleLang, onNavigateHome, isCaseStudyView }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [clock, setClock] = useState<string>(() => getHcmcTime());

  useEffect(() => {
    const id = setInterval(() => setClock(getHcmcTime()), 1000);
    return () => clearInterval(id);
  }, []);

  const navItems: { id: string; num: string; label: { en: string; vi: string } }[] = [
    { id: 'about', num: '01', label: uiText.nav.about },
    { id: 'services', num: '02', label: uiText.nav.services },
    { id: 'projects', num: '03', label: uiText.nav.projects },
    { id: 'skills', num: '04', label: uiText.nav.skills },
    { id: 'process', num: '05', label: uiText.nav.process },
    { id: 'contact', num: '06', label: uiText.nav.contact },
  ];

  const handleLink = (id?: string) => {
    setMobileOpen(false);
    onNavigateHome(id);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070808]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Left: Editorial Monogram + Live HCMC Telemetry */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => handleLink()}
            className="group flex items-center gap-2.5 text-left"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#C7FF3E]/50 bg-[#C7FF3E]/10 font-mono text-xs font-bold text-[#C7FF3E] transition group-hover:bg-[#C7FF3E] group-hover:text-black">
              CK
            </span>
            <div>
              <span className="block font-display text-sm font-bold tracking-tight text-white">
                CHÂU GIA KIỆT
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                {isCaseStudyView
                  ? lang === 'en'
                    ? 'CASE STUDY // 11-PART'
                    : 'CHI TIẾT // CASE STUDY'
                  : 'FULL-STACK.DEV'}
              </span>
            </div>
          </button>

          <div className="hidden items-center gap-2 border-l border-white/10 pl-4 font-mono text-[11px] text-zinc-400 xl:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C7FF3E]" />
            <span>[HCMC, VN]</span>
            <span className="text-zinc-200">{clock}</span>
          </div>
        </div>

        {/* Center: Numbered Awwwards-style index nav */}
        <nav className="hidden items-center gap-5 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLink(item.id)}
              className="group flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition hover:text-white"
            >
              <span className="text-[10px] text-[#C7FF3E]/70 transition group-hover:text-[#C7FF3E]">
                {item.num}
              </span>
              <span className="uppercase tracking-wider">{pickText(item.label, lang)}</span>
            </button>
          ))}
        </nav>

        {/* Right: Lang switcher & CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle Language"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-950 px-3 py-1.5 font-mono text-[11px] font-medium text-zinc-200 transition hover:border-[#C7FF3E]/60 hover:text-[#C7FF3E]"
          >
            <Globe className="h-3 w-3 text-[#C7FF3E]" />
            <span>{lang === 'en' ? 'EN / vi' : 'VI / en'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleLink('contact')}
            className="hidden rounded-full bg-[#C7FF3E] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wide text-black transition hover:bg-[#d8ff72] sm:inline-flex"
          >
            {pickText(uiText.nav.contact, lang)}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex rounded-lg border border-white/15 p-2 text-zinc-300 hover:border-white/30 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0B0C0B] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLink(item.id)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-left font-mono text-xs uppercase tracking-wider text-zinc-200 hover:bg-white/5 hover:text-[#C7FF3E]"
              >
                <span className="text-[#C7FF3E]">{item.num}</span>
                <span>{pickText(item.label, lang)}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
