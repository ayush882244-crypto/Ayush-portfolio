import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu } from 'lucide-react';
import { NAV_SECTIONS, PROFILE } from '../data/portfolioData';

interface NavigationRailProps {
  activeSection: string;
  onOpenMenu: () => void;
}

export function NavigationRail({ activeSection, onOpenMenu }: NavigationRailProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const currentItem =
    NAV_SECTIONS.find((s) => s.id === activeSection) ?? NAV_SECTIONS[0];

  return (
    <>
      <aside className="nav-rail" aria-label="Section navigation rail">
        <div className="rail-progress-track" aria-hidden="true">
          <motion.div
            className="rail-progress-fill"
            style={{ scaleY: smoothProgress }}
          />
        </div>

        <a href="#hero" className="rail-brand" aria-label={`${PROFILE.name} Home`}>
          <span className="rail-monogram">{PROFILE.initials}</span>
          <span className="rail-dot" aria-hidden="true" />
        </a>

        <nav className="rail-sections" aria-label="Page sections">
          {NAV_SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`rail-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="rail-active-indicator"
                    className="rail-active-bar"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="rail-link-num">{sec.number}</span>
                <span className="rail-link-label">{sec.label}</span>
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="rail-menu-btn"
          onClick={onOpenMenu}
          aria-label="Open full editorial menu"
        >
          <Menu size={18} strokeWidth={2} />
        </button>
      </aside>

      <header className="mobile-topbar">
        <a href="#hero" className="mobile-brand" aria-label={`${PROFILE.name} Home`}>
          <span>{PROFILE.initials}</span>
          <span className="rail-dot" aria-hidden="true" />
        </a>
        <span className="mobile-section-ind" aria-live="polite">
          {currentItem.number} / {currentItem.label}
        </span>
        <button
          type="button"
          className="mobile-menu-trigger"
          onClick={onOpenMenu}
          aria-label="Open menu"
        >
          <span>Menu</span>
          <Menu size={15} strokeWidth={2.2} />
        </button>
      </header>
    </>
  );
}
