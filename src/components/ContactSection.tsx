import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="editorial-section section-wrap" aria-labelledby="contact-heading">
      <div className="contact-split">
        <div className="contact-left">
          <p className="section-eyebrow">05 / Contact</p>
          <h2 id="contact-heading">
            Let&apos;s build <span className="serif-amber">something useful.</span>
          </h2>
          <p>
            Open to collaborating on student projects, learning alongside fellow developers, and
            thoughtful conversations about AI and software engineering.
          </p>
          <div className="hero-actions">
            <a href={`mailto:${PROFILE.email}`} className="action-bar action-bar-primary">
              <Mail size={14} />
              <span>Email Me</span>
              <ArrowUpRight size={13} />
            </a>
            <button type="button" className="action-bar" onClick={handleCopy}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied Email' : 'Copy Email'}</span>
            </button>
          </div>
        </div>

        <div className="contact-right">
          <a href={`mailto:${PROFILE.email}`} className="contact-link-row">
            <div>
              <span>Direct Email</span>
              <strong>{PROFILE.email}</strong>
            </div>
            <ArrowUpRight size={17} style={{ color: 'var(--accent-amber)' }} />
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="contact-link-row"
          >
            <div>
              <span>GitHub</span>
              <strong>github.com/ayush882244-crypto</strong>
            </div>
            <ArrowUpRight size={17} style={{ color: 'var(--accent-amber)' }} />
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="contact-link-row"
          >
            <div>
              <span>LinkedIn</span>
              <strong>linkedin.com/in/ayush-raj-b7b3522b4</strong>
            </div>
            <ArrowUpRight size={17} style={{ color: 'var(--accent-amber)' }} />
          </a>

          <a
            href={PROFILE.ethglobalUrl}
            target="_blank"
            rel="noreferrer"
            className="contact-link-row"
          >
            <div>
              <span>ETHGlobal Mumbai 2026</span>
              <strong>ethglobal.com/showcase/newtons-lobby-d1rc8</strong>
            </div>
            <ArrowUpRight size={17} style={{ color: 'var(--accent-amber)' }} />
          </a>
        </div>
      </div>
    </section>
  );
}
