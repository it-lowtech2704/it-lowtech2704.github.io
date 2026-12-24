import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import type { Lang } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  onNavigateHome: (sectionId?: string) => void;
  isCaseStudyView: boolean;
}

export function Navbar({ lang, onToggleLang, onNavigateHome }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'about', label: pickText(uiText.nav.about, lang) },
    { id: 'services', label: pickText(uiText.nav.services, lang) },
    { id: 'projects', label: pickText(uiText.nav.projects, lang) },
    { id: 'process', label: pickText(uiText.nav.process, lang) },
    { id: 'contact', label: pickText(uiText.nav.contact, lang) },
  ];

  const handleNavClick = (sectionId?: string) => {
    setMobileOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#F4F2ED]/10 bg-[#090A0B]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-6 sm:px-8">
        {/* Wordmark */}
        <button
          onClick={() => handleNavClick()}
          className="group flex items-center gap-3 text-left cursor-pointer"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#F4F2ED]/18 bg-[#111316] font-mono text-xs font-semibold text-[#F4F2ED] transition-colors group-hover:border-[#D49653]">
            CK
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-[#F4F2ED]">
            Châu Gia Kiệt
          </span>
        </button>

        {/* Primary Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {navLinks.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="m-line text-[15px] font-medium text-[#9C9EA4] transition-colors hover:text-[#F4F2ED] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Language Toggle & Primary Action */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleLang}
            aria-label="Switch language"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#F4F2ED]/15 bg-[#111316] px-3 py-1.5 text-xs font-medium text-[#F4F2ED] transition-colors hover:border-[#F4F2ED]/30 cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-[#9C9EA4]" />
            <span>{lang === 'en' ? 'EN' : 'VI'}</span>
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center rounded-md bg-[#F4F2ED] px-4 py-2 text-sm font-semibold text-[#090A0B] transition-colors hover:bg-[#D49653] cursor-pointer"
          >
            {lang === 'en' ? 'Start a Project' : 'Trao đổi dự án'}
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-md border border-[#F4F2ED]/15 bg-[#111316] text-[#F4F2ED] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#F4F2ED]/10 bg-[#090A0B] px-6 py-5 space-y-3">
          {navLinks.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="block w-full py-2 text-left text-base font-medium text-[#F4F2ED] hover:text-[#D49653] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('contact')}
            className="mt-2 w-full rounded-md bg-[#F4F2ED] px-4 py-2.5 text-center text-sm font-semibold text-[#090A0B] cursor-pointer"
          >
            {lang === 'en' ? 'Start a Project' : 'Trao đổi dự án'}
          </button>
        </div>
      )}
    </header>
  );
}

export default Navbar;
