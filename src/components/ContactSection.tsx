import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1] as const;

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="section-header-strip">
        <span className="section-num-badge">06</span>
        <span className="mono-label">Contact — Open to Collaboration &amp; Learning</span>
        <span className="mono-label strip-right">{PROFILE.location}</span>
      </div>

      <div className="contact-hero">
        <div className="contact-headline-col">
          <motion.div
            initial={{ y: 18 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <p className="mono-label" style={{ color: 'var(--vermilion)', marginBottom: '0.85rem' }}>
              AVAILABLE FOR CONVERSATIONS &amp; COLLABORATION
            </p>
            <h2 id="contact-heading" className="contact-title">
              Let&apos;s build <em>something</em> real.
            </h2>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <p style={{ margin: 0, maxWidth: '48ch', fontSize: '1.02rem', lineHeight: 1.62, color: 'var(--ink-soft)' }}>
              Always happy to connect with fellow students, builders, mentors, and
              open-source maintainers working on AI, software engineering, or thoughtful web products.
            </p>

            <div className="contact-email-box">
              <a
                href={`mailto:${PROFILE.email}`}
                className="contact-email-display"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                className="btn-primary"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'Copied' : 'Copy Email'}</span>
              </button>
              <a href={`mailto:${PROFILE.email}`} className="btn-secondary">
                <Mail size={15} />
                <span>Send Mail</span>
              </a>
            </div>
          </div>
        </div>

        <div className="contact-links-col">
          <div>
            <span className="mono-label" style={{ color: 'rgba(255,255,255,0.8)' }}>
              VERIFIED CHANNELS
            </span>
            <p style={{ margin: '0.6rem 0 0', fontSize: '0.96rem', lineHeight: 1.55, color: 'rgba(255,255,255,0.9)' }}>
              Every link below points to an active, verified profile or live deployment.
            </p>
          </div>

          <div className="contact-channel-list">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-channel"
            >
              <div className="contact-channel-left">
                <span>Source Code · @{PROFILE.githubHandle}</span>
                <strong>GitHub</strong>
              </div>
              <ArrowUpRight size={24} />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-channel"
            >
              <div className="contact-channel-left">
                <span>Professional Profile</span>
                <strong>LinkedIn</strong>
              </div>
              <ArrowUpRight size={24} />
            </a>

            <a
              href={PROFILE.saathiUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-channel"
            >
              <div className="contact-channel-left">
                <span>Live Deployment</span>
                <strong>SAATHI App</strong>
              </div>
              <ArrowUpRight size={24} />
            </a>

            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-channel"
            >
              <div className="contact-channel-left">
                <span>1-Page PDF · 2026</span>
                <strong>Resume PDF</strong>
              </div>
              <ArrowUpRight size={24} />
            </a>

            <a href={PROFILE.phoneHref} className="contact-channel">
              <div className="contact-channel-left">
                <span>Direct Line</span>
                <strong>{PROFILE.phoneDisplay}</strong>
              </div>
              <ArrowUpRight size={24} />
            </a>
          </div>
        </div>
      </div>

      <footer className="site-footer">
        <span>© 2026 {PROFILE.name} — Portfolio V2</span>
        <span>{PROFILE.institution} · {PROFILE.location}</span>
        <a href="#hero" className="footer-back-top">
          <span>Back to Top</span>
          <ArrowUp size={14} />
        </a>
      </footer>
    </section>
  );
}
