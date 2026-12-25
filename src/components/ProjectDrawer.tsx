import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectCase } from '../data/portfolioData';

interface ProjectDrawerProps {
  project: ProjectCase | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="overlay-scrim drawer-scrim"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case breakdown`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.aside
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-head">
              <span className="project-index-num">
                CASE {project.index} · {project.year}
              </span>
              <button type="button" className="nav-chip-btn" onClick={onClose}>
                <X size={13} />
                <span>Close</span>
              </button>
            </div>

            <div>
              <h2>{project.title}</h2>
              <p className="eth-sub" style={{ marginTop: '0.4rem' }}>{project.subtitle}</p>
            </div>

            <div className="drawer-block">
              <h4>What It Does</h4>
              <p>{project.whatItDoes}</p>
            </div>

            <div className="drawer-block">
              <h4>Why It Was Built</h4>
              <p>{project.whyBuilt}</p>
            </div>

            <div className="drawer-block">
              <h4>Implementation Notes</h4>
              <ul>
                {project.implementationNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>

            <div className="drawer-block">
              <h4>Stack</h4>
              <div className="index-row-tags" style={{ marginTop: '0.5rem' }}>
                {project.stack.map((t) => (
                  <span key={t} className="tag-dark">{t}</span>
                ))}
              </div>
            </div>

            <div className="hero-actions" style={{ marginTop: 'auto', paddingTop: '1rem' }}>
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className={link.kind === 'live' ? 'action-bar action-bar-primary' : 'action-bar'}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
