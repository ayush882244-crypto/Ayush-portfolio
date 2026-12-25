import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  OPEN_SOURCE_FORKS,
  PROFILE,
  type ProjectCase,
} from '../data/portfolioData';

interface WorkSectionProps {
  onSelectProject: (project: ProjectCase) => void;
}

type FilterKey = 'ALL' | 'HACKATHON' | 'PRODUCT' | 'AI_TOOLS';
const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'ALL', label: 'All Work' },
  { key: 'HACKATHON', label: 'ETHGlobal' },
  { key: 'PRODUCT', label: 'Live App' },
  { key: 'AI_TOOLS', label: 'LLM Demos' },
];

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [filter, setFilter] = useState<FilterKey>('ALL');
  const [certOpen, setCertOpen] = useState(false);

  useEffect(() => {
    if (!certOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certOpen]);

  const ethProject = FEATURED_PROJECTS[0];
  const restProjects = FEATURED_PROJECTS.slice(1).filter((p) => {
    if (filter === 'ALL') return true;
    if (filter === 'PRODUCT') return p.id === 'saathi';
    if (filter === 'AI_TOOLS') return p.category === 'AI_TOOLS';
    return false;
  });

  const showEth = filter === 'ALL' || filter === 'HACKATHON' || filter === 'PRODUCT';

  return (
    <section id="work" className="editorial-section section-wrap" aria-labelledby="work-heading">
      <div className="section-head-row">
        <div>
          <p className="section-eyebrow">01 / Selected Work</p>
          <h2 id="work-heading" className="section-heading">
            Selected <span className="serif-amber">Projects.</span>
          </h2>
          <p className="section-sub">
            ETHGlobal Mumbai submission, live civic app, and standalone LLM tools — with zero fabricated metrics.
          </p>
        </div>

        <div className="underline-tabs" role="tablist" aria-label="Filter projects">
          {FILTERS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={filter === tab.key}
              className={`underline-tab ${filter === tab.key ? 'is-active' : ''}`}
              onClick={() => setFilter(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Highlight: ETHGlobal Mumbai 2026 */}
      {showEth && (
        <motion.article
          className="eth-highlight-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="eth-banner">
            <strong>★ Featured Hackathon Highlight — ETHGlobal Mumbai 2026</strong>
            <span>Verified Certificate · Nov 5–7, 2026</span>
          </div>

          <div className="eth-grid">
            <div>
              <div className="eth-meta">
                <span className="project-index-num">{ethProject.index}</span>
                <span className="tag-dark tag-amber">{ethProject.statusLabel}</span>
                <span className="tag-dark">Nov 5–7, 2026</span>
              </div>

              <h3 className="eth-title">{ethProject.title}</h3>
              <p className="eth-sub">{ethProject.subtitle}</p>
              <p className="eth-desc">{ethProject.summary}</p>

              <div className="hero-actions">
                <a
                  href={ethProject.links[0].url}
                  target="_blank"
                  rel="noreferrer"
                  className="action-bar action-bar-primary"
                >
                  <span>ETHGlobal Showcase</span>
                  <ArrowUpRight size={13} />
                </a>
                <button
                  type="button"
                  className="action-bar"
                  onClick={() => setCertOpen(true)}
                >
                  <Maximize2 size={13} />
                  <span>View Certificate</span>
                </button>
                <button
                  type="button"
                  className="text-action-link"
                  onClick={() => onSelectProject(ethProject)}
                >
                  <span>Case Study</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              className="eth-cert-btn"
              onClick={() => setCertOpen(true)}
              aria-label="Enlarge ETHGlobal Mumbai Certificate of Participation"
            >
              <div className="eth-cert-meta">
                <span>Signed: Kartik Talwar, Co-founder</span>
                <span>Click to Enlarge ↗</span>
              </div>
              <img
                src={PROFILE.ethglobalCertPath}
                alt="ETHGlobal Mumbai Certificate of Participation awarded to Ayush Raj for submitting Newton's Lobby"
              />
            </button>
          </div>
        </motion.article>
      )}

      {/* Editorial Index Rows */}
      {restProjects.length > 0 && (
        <div className="index-list">
          {restProjects.map((project) => (
            <article key={project.id} className="index-row">
              <div className="index-row-meta">
                <span className="project-index-num">{project.index}</span>
                <span className="tag-dark">{project.statusLabel}</span>
              </div>

              <div>
                <h3 className="index-row-title">{project.title}</h3>
                <p className="index-row-desc">{project.summary}</p>
                <div className="index-row-tags">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span key={tech} className="tag-dark">{tech}</span>
                  ))}
                </div>
              </div>

              <div className="index-row-actions">
                <button
                  type="button"
                  className="text-action-link"
                  onClick={() => onSelectProject(project)}
                >
                  [Case Study]
                </button>
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-action-link"
                  >
                    <span>{link.kind === 'live' ? 'Live' : 'GitHub'}</span>
                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Honest Community Forks */}
      {filter === 'ALL' && (
        <div className="forks-block">
          <div className="forks-head">
            <h3>
              Community <span className="serif-amber">Forks</span>
            </h3>
            <span className="mono" style={{ fontSize: '0.64rem', letterSpacing: '0.18em', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
              Labeled honestly · Not claimed as original builds
            </span>
          </div>

          <div>
            {OPEN_SOURCE_FORKS.map((fork) => (
              <a
                key={fork.id}
                href={fork.url}
                target="_blank"
                rel="noreferrer"
                className="fork-row"
              >
                <span className="project-index-num">{fork.index}</span>
                <div>
                  <strong>{fork.name}</strong>
                  <p>{fork.description}</p>
                </div>
                <ArrowUpRight size={15} style={{ color: 'var(--ink-soft)' }} />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Certificate Lightbox */}
      <AnimatePresence>
        {certOpen && (
          <motion.div
            className="overlay-scrim"
            role="dialog"
            aria-modal="true"
            aria-label="ETHGlobal Mumbai Certificate of Participation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCertOpen(false)}
          >
            <motion.div
              className="lightbox-box"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lightbox-bar">
                <span>ETHGlobal Mumbai — Certificate of Participation</span>
                <button
                  type="button"
                  className="nav-chip-btn"
                  onClick={() => setCertOpen(false)}
                >
                  <X size={13} />
                  <span>Close</span>
                </button>
              </div>
              <img
                src={PROFILE.ethglobalCertPath}
                alt="ETHGlobal Mumbai Certificate of Participation awarded to Ayush Raj"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
