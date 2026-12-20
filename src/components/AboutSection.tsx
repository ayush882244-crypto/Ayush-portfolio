import { motion } from 'framer-motion';
import { ABOUT_PILLARS, PROFILE } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutSection() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <div className="section-header-strip">
        <span className="section-num-badge">02</span>
        <span className="mono-label">About — The Person Behind the Code</span>
        <span className="mono-label strip-right">FIRST PRINCIPLES / 2026</span>
      </div>

      <div className="about-layout">
        <div className="about-index-col">
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="oversized-num cobalt" aria-hidden="true">02</div>
            <p className="mono-label" style={{ marginTop: '0.6rem' }}>
              Profile Specification
            </p>
          </motion.div>

          <motion.aside
            className="edu-spec-card"
            aria-label="Education and identity facts"
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
          >
            <div className="edu-spec-row">
              <span className="mono-label">Degree</span>
              <strong>{PROFILE.degree}</strong>
            </div>
            <div className="edu-spec-row">
              <span className="mono-label">Institution</span>
              <strong>{PROFILE.institution} ({PROFILE.year})</strong>
            </div>
            <div className="edu-spec-row">
              <span className="mono-label">Specialization</span>
              <strong>{PROFILE.specialization}</strong>
            </div>
            <div className="edu-spec-row">
              <span className="mono-label">Base</span>
              <strong>{PROFILE.location}</strong>
            </div>
            <div className="edu-spec-row">
              <span className="mono-label">Hackathon</span>
              <strong>ETHGlobal Mumbai · Nov 2026</strong>
            </div>
          </motion.aside>
        </div>

        <div className="about-body-col">
          <motion.h2
            id="about-heading"
            className="about-lead"
            initial={{ y: 18 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.48, ease: EASE }}
          >
            Learning from <em>first principles.</em> Building things that actually hold up.
          </motion.h2>

          <motion.div
            className="about-copy-grid"
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
          >
            {PROFILE.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </motion.div>

          <motion.div
            className="about-pillars"
            initial={{ y: 18 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
          >
            {ABOUT_PILLARS.map((pillar) => (
              <article key={pillar.index} className="pillar-cell">
                <span className="pillar-num">P.{pillar.index}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
