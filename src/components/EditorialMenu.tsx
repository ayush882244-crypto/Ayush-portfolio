import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { NAV_SECTIONS, PROFILE } from '../data/portfolioData';

interface EditorialMenuProps {
  open: boolean;
  onClose: () => void;
  istClock: string;
}

export function EditorialMenu({ open, onClose, istClock }: EditorialMenuProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="menu-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
          exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="menu-top">
            <span className="menu-eyebrow">
              {PROFILE.name} — {PROFILE.edition}
            </span>
            <button
              type="button"
              className="menu-close-btn"
              onClick={onClose}
              aria-label="Close menu"
            >
              <span>Close</span>
              <X size={15} />
            </button>
          </div>

          <div className="menu-grid">
            <nav className="menu-nav-list" aria-label="Full index navigation">
              {NAV_SECTIONS.map((sec, i) => (
                <motion.a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="menu-nav-item"
                  onClick={onClose}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.08 + i * 0.045,
                    duration: 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="menu-nav-item-left">
                    <span className="menu-num">{sec.number}</span>
                    <span className="menu-title">{sec.label}</span>
                  </div>
                  <ArrowUpRight size={24} />
                </motion.a>
              ))}
            </nav>

            <motion.div
              className="menu-aside"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="menu-aside-block">
                <span className="menu-eyebrow">Current Role</span>
                <p>
                  {PROFILE.degree} ({PROFILE.year})
                  <br />
                  {PROFILE.institution}
                  <br />
                  Specialization: {PROFILE.specialization}
                </p>
              </div>
              <div className="menu-aside-block">
                <span className="menu-eyebrow">Direct Channels</span>
                <div className="menu-social-row" style={{ marginTop: '0.6rem' }}>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="menu-social-chip"
                  >
                    Email <ArrowUpRight size={13} />
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="menu-social-chip"
                  >
                    GitHub <ArrowUpRight size={13} />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="menu-social-chip"
                  >
                    LinkedIn <ArrowUpRight size={13} />
                  </a>
                  <a
                    href={PROFILE.saathiUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="menu-social-chip"
                  >
                    SAATHI Live <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="menu-footer">
            <span>{PROFILE.location}</span>
            <span>IST {istClock}</span>
            <span>{PROFILE.email}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
