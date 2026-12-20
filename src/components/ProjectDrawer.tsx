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
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="drawer-scrim"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.div
            className="drawer-sheet"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <span className={`section-num-badge ${project.accent === 'cobalt' ? 'cobalt' : project.accent === 'vermilion' ? 'vermilion' : ''}`}>
                  CASE {project.index}
                </span>
                <span className="mono-label">{project.statusLabel}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary"
                style={{ padding: '0.45rem 0.75rem', boxShadow: '2px 2px 0 var(--rule)' }}
                aria-label="Close case study"
              >
                <X size={15} />
                <span>Close</span>
              </button>
            </div>

            <div className="drawer-body">
              <div>
                <h3 id="drawer-project-title" className="drawer-title">
                  {project.title}
                </h3>
                <p className="case-subtitle">{project.subtitle}</p>
              </div>

              <div className="drawer-block">
                <h4>01 / What It Does</h4>
                <p>{project.whatItDoes}</p>
              </div>

              <div className="drawer-block">
                <h4>02 / Why It Was Built</h4>
                <p>{project.whyBuilt}</p>
              </div>

              <div className="drawer-block">
                <h4>03 / Actual Contribution</h4>
                <p>{project.contribution}</p>
              </div>

              <div className="drawer-block">
                <h4>04 / Implementation Notes</h4>
                <ul>
                  {project.implementationNotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              </div>

              <div className="drawer-block">
                <h4>05 / Technologies Used</h4>
                <div className="stack-tag-row" style={{ marginTop: '0.5rem' }}>
                  {project.stack.map((tech) => (
                    <span key={tech} className="stack-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.links.length > 0 && (
                <div className="case-actions" style={{ borderTop: '1px solid var(--rule-soft)', paddingTop: '1.25rem' }}>
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight size={16} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
