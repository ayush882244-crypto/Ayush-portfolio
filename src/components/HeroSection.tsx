import { type MouseEvent, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  istClock: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ istClock }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    el.style.setProperty('--mx', nx.toFixed(3));
    el.style.setProperty('--my', ny.toFixed(3));
  };

  const handlePointerLeave = () => {
    const el = heroRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '0');
    el.style.setProperty('--my', '0');
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      aria-label="Introduction"
    >
      <div className="hero-grid-bg" aria-hidden="true" />

      {/* Top Editorial Status Bar */}
      <div className="hero-top-strip">
        <div className="hero-top-group">
          <span className="mono-label">
            <span className="status-dot-live" aria-hidden="true" />
            {PROFILE.edition}
          </span>
          <span className="mono-label">
            BENGALURU, IN — {istClock} IST
          </span>
        </div>

        <nav className="hero-top-nav" aria-label="Primary quick links">
          <a href="#work" className="hero-top-link">Work</a>
          <a href="#about" className="hero-top-link">About</a>
          <a href="#lab" className="hero-top-link">Lab</a>
          <a href="#contact" className="hero-top-link">Contact</a>
          <a href={PROFILE.resumePdfUrl} target="_blank" rel="noreferrer" className="hero-top-link" style={{ color: 'var(--cobalt)' }}>
            Resume ↗
          </a>
        </nav>
      </div>

      {/* Main Asymmetrical Stage */}
      <div className="hero-stage">
        <div className="hero-headline-col">
          <motion.div
            className="hero-name-lockup"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <span className="hero-name-tag">{PROFILE.name}</span>
            <span className="hero-name-divider" aria-hidden="true" />
            <span className="mono-label" style={{ color: 'var(--ink-soft)' }}>
              CS · AI/ML · YEAR 01
            </span>
          </motion.div>

          <h1 className="hero-title">
            <motion.span
              className="hero-title-line"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
            >
              <span className="hero-interactive-word">Experimental</span>
            </motion.span>
            <motion.span
              className="hero-title-line offset"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
            >
              <span className="hero-interactive-word">Digital</span>
            </motion.span>
            <motion.span
              className="hero-title-line italic-mix"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
            >
              <span className="serif-accent">engineer</span>
              <span style={{ color: 'var(--vermilion)', fontSize: '0.78em' }}>*</span>
            </motion.span>
          </h1>

          <motion.div
            className="hero-bottom-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
          >
            <p className="hero-intro">
              <strong>{PROFILE.name}</strong> is a first-year Computer Science
              student specializing in <strong>AI &amp; Machine Learning</strong> at
              Newton School of Technology. Building software from first principles,
              experimenting in public, and turning curiosity into sharp digital tools.
            </p>

            <div className="hero-ctas">
              <a href="#work" className="btn-primary">
                <span>Selected Work</span>
                <ArrowDownRight size={16} />
              </a>
              <a href="#contact" className="btn-secondary">
                <span>Get in Touch</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Graphic Plate & Editorial Portrait */}
        <div className="hero-visual-col">
          {/* Custom Geometric Swiss Orbit Dial SVG */}
          <svg
            className="hero-orbit-graphic"
            viewBox="0 0 240 240"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="120" cy="120" r="108" stroke="#143BFF" strokeWidth="1.5" strokeDasharray="6 6" />
            <circle cx="120" cy="120" r="78" stroke="#111110" strokeWidth="1" />
            <line x1="12" y1="120" x2="228" y2="120" stroke="#111110" strokeWidth="0.9" strokeOpacity="0.4" />
            <line x1="120" y1="12" x2="120" y2="228" stroke="#111110" strokeWidth="0.9" strokeOpacity="0.4" />
            <circle cx="196" cy="44" r="12" fill="#E84A27" />
            <rect x="26" y="182" width="24" height="24" stroke="#143BFF" strokeWidth="2" fill="#F4EFE6" />
            <path d="M120 42 L134 120 L120 198 L106 120 Z" stroke="#143BFF" strokeWidth="1.2" fill="none" />
          </svg>

          <motion.figure
            className="hero-portrait-frame"
            initial={{ opacity: 0, y: 28, rotate: 0.8 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
            style={{ margin: 0 }}
          >
            <span className="portrait-cross tl" aria-hidden="true">+</span>
            <span className="portrait-cross br" aria-hidden="true">+</span>
            <div className="portrait-img-wrap">
              <img
                src={PROFILE.portraitPath}
                alt="Portrait of Ayush Raj, first-year Computer Science student specializing in AI and Machine Learning"
                className="portrait-img"
                width={340}
                height={374}
                loading="eager"
              />
              <span className="portrait-stamp">FIG. 01</span>
            </div>
            <figcaption className="portrait-caption">
              <strong>{PROFILE.name}</strong>
              <span>NST · AI/ML · 2026</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>

      {/* Bottom Swiss Metadata Strip + Scroll Cue */}
      <div className="hero-meta-strip">
        <div className="hero-meta-facts">
          <span className="mono-label">FOCUS: AI/ML &amp; FULL-STACK</span>
          <span className="mono-label">STACK: PYTHON · GO · WEB</span>
          <span className="mono-label">STATUS: LEARNING &amp; SHIPPING</span>
        </div>

        <a href="#about" className="hero-scroll-cue">
          <span>Scroll to Explore</span>
          <span className="scroll-cue-line" aria-hidden="true" />
          <span>↓</span>
        </a>
      </div>
    </section>
  );
}
