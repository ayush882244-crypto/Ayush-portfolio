import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_SECTIONS, PROFILE, type ProjectCase } from './data/portfolioData';
import { NavigationRail } from './components/NavigationRail';
import { EditorialMenu } from './components/EditorialMenu';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WorkSection } from './components/WorkSection';
import { SkillsSection } from './components/SkillsSection';
import { LabSection } from './components/LabSection';
import { ContactSection } from './components/ContactSection';
import { ProjectDrawer } from './components/ProjectDrawer';

const TICKER_ITEMS = [
  'AI & Machine Learning',
  'Full-Stack Systems',
  'Python Tooling',
  'Go Foundations',
  'Open Source',
  'Editorial Design Engineering',
];

function getISTClock() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: PROFILE.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCase | null>(null);
  const [istClock, setIstClock] = useState<string>(() => getISTClock());

  useEffect(() => {
    const id = window.setInterval(() => setIstClock(getISTClock()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.scrollY + window.innerHeight * 0.32;
      let current: string = NAV_SECTIONS[0].id;
      for (const { id } of NAV_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="paper-grain" aria-hidden="true" />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <NavigationRail
        activeSection={activeSection}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <EditorialMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        istClock={istClock}
      />

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <div className="app-shell">
        <main id="main-content">
          <HeroSection istClock={istClock} />

          {/* Kinetic Swiss Ticker Band */}
          <div className="ticker-band" aria-label="Core focus areas">
            <div className="ticker-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="ticker-group" aria-hidden={dup === 1}>
                  {TICKER_ITEMS.map((item) => (
                    <span key={`${dup}-${item}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '2rem' }}>
                      <span className="ticker-item">{item}</span>
                      <span className="ticker-sep">✦</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <AboutSection />
          <WorkSection onSelectProject={setSelectedProject} />
          <SkillsSection />
          <LabSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}
