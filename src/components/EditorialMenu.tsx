import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { NAV_SECTIONS, PROFILE } from '../data/portfolioData';

interface EditorialMenuProps {
  open: boolean;
  activeSection: string;
  onClose: () => void;
}

export function EditorialMenu({ open, activeSection, onClose }: EditorialMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="mobile-menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.22 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="brand-link">
              <span className="amber-sq" aria-hidden="true" />
              <span>{PROFILE.name}</span>
            </span>
            <button type="button" className="nav-chip-btn" onClick={onClose}>
              <X size={14} />
              <span>Close</span>
            </button>
          </div>

          <nav className="mobile-menu-links">
            {NAV_SECTIONS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={onClose}
                style={{
                  color: activeSection === item.id ? 'var(--accent-amber)' : 'var(--fill-cream)',
                }}
              >
                <span>{item.index}</span>
                {item.label}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--ink-soft)' }}>
            <a href={PROFILE.resumePdfUrl} target="_blank" rel="noreferrer" onClick={onClose}>
              Resume <ArrowUpRight size={12} style={{ display: 'inline' }} />
            </a>
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" onClick={onClose}>
              GitHub <ArrowUpRight size={12} style={{ display: 'inline' }} />
            </a>
            <a href={PROFILE.ethglobalUrl} target="_blank" rel="noreferrer" onClick={onClose}>
              ETHGlobal <ArrowUpRight size={12} style={{ display: 'inline' }} />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
