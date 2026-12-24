import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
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
import { CustomCursor } from './components/CustomCursor';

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

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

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
    }, 80);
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
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#090A0B] text-[#F4F2ED]">
        {/* Quiet 3% surface grain */}
        <div className="film-grain pointer-events-none fixed inset-0 z-[70]" aria-hidden="true" />

        <CustomCursor />

        {/* Subtle Top Scroll Progress Line */}
        <motion.div
          style={{ scaleX }}
          className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-[#D49653]"
        />

        <Navbar
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'en' ? 'vi' : 'en'))}
          onNavigateHome={navigateHome}
          isCaseStudyView={Boolean(activeProject)}
        />

        <AnimatePresence mode="wait">
          {activeProject ? (
            <CaseStudyPage
              key={`cs-${activeProject.slug}`}
              lang={lang}
              project={activeProject}
              onBack={() => navigateHome('projects')}
              onHaveSimilarProject={handleDiscussCategory}
            />
          ) : (
            <motion.main
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Hero
                lang={lang}
                onPrimaryCta={() => navigateHome('contact')}
                onSecondaryCta={() => navigateHome('services')}
                onQuickCategory={handleSelectServiceProjects}
                onOpenProject={openCaseStudy}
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
            </motion.main>
          )}
        </AnimatePresence>

        <Footer lang={lang} onNavigateHome={navigateHome} />
      </div>
    </MotionConfig>
  );
}
