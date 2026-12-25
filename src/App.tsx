import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowUpRight, Menu } from 'lucide-react';
import { NAV_SECTIONS, PROFILE, type ProjectCase } from './data/portfolioData';
import { ConstellationCanvas } from './components/ConstellationCanvas';
import { EditorialMenu } from './components/EditorialMenu';
import { HeroSection } from './components/HeroSection';
import { WorkSection } from './components/WorkSection';
import { SkillsSection } from './components/SkillsSection';
import { AboutSection } from './components/AboutSection';
import { LabSection } from './components/LabSection';
import { ContactSection } from './components/ContactSection';
import { ProjectDrawer } from './components/ProjectDrawer';

const TICKER_ITEMS = [
  'ETHGlobal Mumbai 2026',
  "Newton's Lobby",
  'AI & Machine Learning',
  'SAATHI',
  'LLM Pipeline Explorer',
  'LLM Playground',
  'Python & Go',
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
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [istClock, setIstClock] = useState<string>(() => getISTClock());

  useEffect(() => {
    const timer = window.setInterval(() => setIstClock(getISTClock()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0.05, 0.2, 0.5] }
    );

    const targets = document.querySelectorAll('main section[id]');
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const topNavItems = NAV_SECTIONS.filter((s) => s.id !== 'hero');

  return (
    <MotionConfig reducedMotion="user">
      <div className="editorial-root">
        {/* Atmospheric obsidian background layers */}
        <div className="editorial-grid-lines" aria-hidden="true" />
        <div className="editorial-ambient-glow" aria-hidden="true" />
        <ConstellationCanvas />
        <div className="editorial-grain" aria-hidden="true" />
        <div className="chrome-vignette-top" aria-hidden="true" />

        {/* Fixed Full-Width Top Navigation */}
        <header className="top-nav">
          <div className="top-nav-inner">
            <a href="#hero" className="brand-link">
              <span className="amber-sq" aria-hidden="true" />
              <span>{PROFILE.name}</span>
            </a>

            <nav className="nav-center" aria-label="Primary navigation">
              {topNavItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-item ${activeSection === item.id ? 'is-active' : ''}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="nav-right">
              <a
                href={PROFILE.ethglobalUrl}
                target="_blank"
                rel="noreferrer"
                className="nav-eth-badge"
              >
                <span>ETH</span>
                <strong>2026</strong>
                <ArrowUpRight size={13} />
              </a>
              <a
                href={PROFILE.resumePdfUrl}
                target="_blank"
                rel="noreferrer"
                className="nav-chip-btn"
              >
                <span>Resume</span>
                <ArrowUpRight size={12} />
              </a>
            </div>

            <button
              type="button"
              className="nav-mobile-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={14} />
              <span>Menu</span>
            </button>
          </div>
        </header>

        <main className="page-main">
          <HeroSection istClock={istClock} />

          {/* Amber Marquee Ticker */}
          <div
            className={`marquee-band ${marqueePaused ? 'is-paused' : ''}`}
            aria-label="Focus areas"
          >
            <div className="marquee-viewport">
              <div className="marquee-track">
                {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                  <span key={`${item}-${idx}`} className="marquee-item">
                    <span>{item}</span>
                    <span className="marquee-sep" aria-hidden="true">/</span>
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              className="marquee-toggle"
              onClick={() => setMarqueePaused((p) => !p)}
            >
              {marqueePaused ? 'Play' : 'Pause'}
            </button>
          </div>

          <div className="section-divider" aria-hidden="true">
            <span className="amber-sq" />
          </div>
          <WorkSection onSelectProject={setSelectedProject} />

          <div className="section-divider" aria-hidden="true">
            <span className="amber-sq" />
          </div>
          <SkillsSection />

          <div className="section-divider" aria-hidden="true">
            <span className="amber-sq" />
          </div>
          <AboutSection />

          <div className="section-divider" aria-hidden="true">
            <span className="amber-sq" />
          </div>
          <LabSection />

          <div className="section-divider" aria-hidden="true">
            <span className="amber-sq" />
          </div>
          <ContactSection />
        </main>

        <footer className="site-footer">
          <div className="footer-top">
            <span>© 2026 {PROFILE.name} · Bengaluru, India</span>
            <div className="footer-links">
              <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={PROFILE.ethglobalUrl} target="_blank" rel="noreferrer">ETHGlobal ↗</a>
              <a href="#hero">Top ↑</a>
            </div>
          </div>
          <div className="footer-watermark" aria-hidden="true">
            {PROFILE.name}
          </div>
        </footer>

        <EditorialMenu
          open={menuOpen}
          activeSection={activeSection}
          onClose={() => setMenuOpen(false)}
        />

        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
