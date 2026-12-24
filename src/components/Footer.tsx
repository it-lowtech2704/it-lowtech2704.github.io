import { Github, Mail } from 'lucide-react';
import type { Lang } from '../types/portfolio';
import { uiText, pickText } from '../data/translations';

interface FooterProps {
  lang: Lang;
  onNavigateHome: (sectionId?: string) => void;
}

export function Footer({ lang, onNavigateHome }: FooterProps) {
  return (
    <footer className="border-t border-[#F4F2ED]/10 bg-[#090A0B] py-12">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="text-sm font-semibold text-[#F4F2ED]">Châu Gia Kiệt</p>
          <p className="mt-1 text-xs text-[#9C9EA4]">
            {pickText(uiText.footer.builtBy, lang)}
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs text-[#9C9EA4]" aria-label="Footer">
          <button onClick={() => onNavigateHome('about')} className="hover:text-[#F4F2ED] cursor-pointer">
            {pickText(uiText.nav.about, lang)}
          </button>
          <button onClick={() => onNavigateHome('services')} className="hover:text-[#F4F2ED] cursor-pointer">
            {pickText(uiText.nav.services, lang)}
          </button>
          <button onClick={() => onNavigateHome('projects')} className="hover:text-[#F4F2ED] cursor-pointer">
            {pickText(uiText.nav.projects, lang)}
          </button>
          <button onClick={() => onNavigateHome('contact')} className="hover:text-[#F4F2ED] cursor-pointer">
            {pickText(uiText.nav.contact, lang)}
          </button>
          <a
            href="https://github.com/it-lowtech2704"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#F4F2ED]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href="mailto:chaukiet2704@gmail.com"
            className="inline-flex items-center gap-1 hover:text-[#F4F2ED]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>
        </nav>

        <p className="font-mono text-xs text-[#9C9EA4]">© 2026 Châu Gia Kiệt</p>
      </div>
    </footer>
  );
}

export default Footer;
