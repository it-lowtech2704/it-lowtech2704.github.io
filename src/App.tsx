import { useEffect, useState } from 'react';
import type { Lang, ProjectCategoryKey } from './types/portfolio';
import { projectsData } from './data/projects';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsAndProcess } from './components/SkillsAndProcess';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyPage } from './components/CaseStudyPage';

function parseHashSlug(): string | null {
  const hash = window.location.hash;
  const match = hash.match(/^#\/projects\/([a-z0-9-]+)$/i);
  return match ? match[1] : null;
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategoryKey>('all');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => parseHashSlug());
  const [preselectedInquiryCategory, setPreselectedInquiryCategory] = useState<string>('');

  useEffect(() => {
    const onHashChange = () => {
      setSelectedSlug(parseHashSlug());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const scrollToElement = (id: string) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  const navigateHome = (sectionId?: string) => {
    if (selectedSlug) {
      window.location.hash = '';
      setSelectedSlug(null);
    }
    if (sectionId) {
      scrollToElement(sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openCaseStudy = (slug: string) => {
    window.location.hash = `/projects/${slug}`;
    setSelectedSlug(slug);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSelectServiceProjects = (category: ProjectCategoryKey) => {
    setActiveFilter(category);
    navigateHome('projects');
  };

  const handleDiscussCategory = (categoryName: string) => {
    setPreselectedInquiryCategory(categoryName);
    navigateHome('contact');
  };

  const activeProject = selectedSlug
    ? projectsData.find((p) => p.slug === selectedSlug) ?? null
    : null;

  return (
    <div className="min-h-screen bg-[#080C14] text-slate-100">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'vi' : 'en'))}
        onNavigateHome={navigateHome}
        isCaseStudyView={Boolean(activeProject)}
      />

      {activeProject ? (
        <CaseStudyPage
          lang={lang}
          project={activeProject}
          onBack={() => navigateHome('projects')}
          onHaveSimilarProject={handleDiscussCategory}
        />
      ) : (
        <main>
          <Hero
            lang={lang}
            onPrimaryCta={() => navigateHome('contact')}
            onSecondaryCta={() => navigateHome('services')}
          />
          <AboutSection lang={lang} />
          <ServicesSection
            lang={lang}
            onSelectServiceProjects={handleSelectServiceProjects}
            onOpenProject={openCaseStudy}
            onDiscussService={handleDiscussCategory}
          />
          <ProjectsSection
            lang={lang}
            activeFilter={activeFilter}
            onChangeFilter={setActiveFilter}
            onOpenCaseStudy={openCaseStudy}
          />
          <SkillsAndProcess lang={lang} />
          <ContactSection lang={lang} preselectedCategory={preselectedInquiryCategory} />
        </main>
      )}

      <Footer lang={lang} onNavigateHome={navigateHome} />
    </div>
  );
}
