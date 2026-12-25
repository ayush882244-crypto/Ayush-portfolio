import { motion } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  istClock: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ istClock }: HeroSectionProps) {
  return (
    <section id="hero" className="hero section-wrap" aria-label="Introduction">
      {/* Top Status Strip */}
      <div className="hero-status-row">
        <div className="hero-status-left">
          <span className="amber-sq-md" aria-hidden="true" />
          <span>First-Year CS (AI &amp; ML) · Open to Collaborations</span>
        </div>
        <div className="hero-status-right">
          Newton School of Technology / {istClock} IST
        </div>
      </div>

      {/* Main Mixed-Typeface Centerpiece */}
      <div className="hero-centerpiece">
        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          {PROFILE.name} — B.Tech 2026 · Bengaluru, India
        </motion.p>

        <motion.h1
          className="hero-h1"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
        >
          Building useful AI
          <span className="hero-h1-line2">&amp; clean software.</span>
        </motion.h1>

        <div className="hero-scroll-cue-row">
          <a href="#work" className="hero-scroll-cue">
            <span>View Work</span>
            <ArrowDown size={13} />
          </a>
        </div>
      </div>

      {/* Bottom 12-Column Identity & Actions Row */}
      <div className="hero-bottom-grid">
        <div className="hero-identity">
          <div className="hero-portrait-frame">
            <img
              src={PROFILE.portraitPath}
              alt="Portrait of Ayush Raj"
              className="hero-portrait"
              width={96}
              height={96}
            />
          </div>
          <div className="hero-telemetry">
            <span className="hero-telemetry-label">Hackathon Highlight</span>
            <a
              href={PROFILE.ethglobalUrl}
              target="_blank"
              rel="noreferrer"
              className="hero-telemetry-main"
            >
              <span>Newton&apos;s Lobby</span>
              <ArrowUpRight size={13} style={{ color: 'var(--accent-amber)' }} />
            </a>
            <span className="hero-telemetry-sub">ETHGlobal Mumbai · Nov 2026</span>
          </div>
        </div>

        <div className="hero-bio-col">
          <p className="hero-bio">
            Hi! I&apos;m {PROFILE.name}, a first-year Computer Science student specializing in
            Artificial Intelligence &amp; Machine Learning at Newton School of Technology. I learn
            from first principles and share real projects publicly — from ETHGlobal Mumbai to
            civic web apps and interactive LLM tools.
          </p>

          <div className="hero-actions">
            <a href="#work" className="action-bar action-bar-primary">
              <span>View Work</span>
              <ArrowDownRight size={14} />
            </a>
            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noreferrer"
              className="action-bar"
            >
              <FileText size={13} />
              <span>Resume PDF</span>
              <ArrowUpRight size={13} />
            </a>
            <a href="#contact" className="action-bar">
              <span>Contact</span>
              <ArrowRight size={13} />
            </a>
          </div>

          <div className="hero-socials">
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={PROFILE.ethglobalUrl} target="_blank" rel="noreferrer">ETHGlobal</a>
            <a href={PROFILE.saathiUrl} target="_blank" rel="noreferrer">SAATHI</a>
            <a href={`mailto:${PROFILE.email}`}>Email</a>
          </div>
        </div>
      </div>
    </section>
  );
}
