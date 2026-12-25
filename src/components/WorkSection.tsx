import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, Globe, Maximize2, X } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  OPEN_SOURCE_FORKS,
  PROFILE,
  type ProjectCase,
} from '../data/portfolioData';

interface WorkSectionProps {
  onSelectProject: (project: ProjectCase) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

type FilterKey = 'ALL' | 'HACKATHON' | 'PRODUCT' | 'AI_TOOLS' | 'FORKS';
const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'ALL', label: 'All Work' },
  { key: 'HACKATHON', label: 'ETHGlobal Mumbai' },
  { key: 'PRODUCT', label: 'Live Product' },
  { key: 'AI_TOOLS', label: 'AI / LLM Demos' },
  { key: 'FORKS', label: 'OS Forks' },
];

function SaathiCivicGraphic() {
  return (
    <svg viewBox="0 0 420 280" width="100%" style={{ maxWidth: 460 }} fill="none" aria-hidden="true">
      {/* Blueprint grid */}
      <rect x="10" y="10" width="400" height="260" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
      {[80, 150, 220, 290, 360].map((x) => (
        <line key={x} x1={x} y1="10" x2={x} y2="270" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
      ))}
      {[65, 130, 195].map((y) => (
        <line key={y} x1="10" y1={y} x2="410" y2={y} stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
      ))}
      {/* Abstract civic nodes */}
      <path d="M55 215 L145 140 L250 170 L340 85" stroke="#FAF8F3" strokeWidth="2.5" strokeDasharray="6 5" />
      <circle cx="55" cy="215" r="14" fill="#E84A27" stroke="#FAF8F3" strokeWidth="2" />
      <circle cx="145" cy="140" r="18" fill="#FAF8F3" />
      <circle cx="145" cy="140" r="6" fill="#143BFF" />
      <circle cx="250" cy="170" r="12" fill="#E84A27" stroke="#FAF8F3" strokeWidth="2" />
      <circle cx="340" cy="85" r="22" stroke="#FAF8F3" strokeWidth="2.5" fill="#111110" />
      <circle cx="340" cy="85" r="6" fill="#E84A27" />

      {/* Crisp Editorial Labels inside schematic */}
      <text x="26" y="42" fill="#FAF8F3" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1.5">
        SAATHI // CIVIC REPORTING GRAPH
      </text>
      <text x="26" y="250" fill="rgba(255,255,255,0.85)" fontFamily="JetBrains Mono, monospace" fontSize="10">
        ROADS · STREETLIGHTS · SANITATION · INFRASTRUCTURE
      </text>
      <rect x="290" y="24" width="104" height="24" fill="#FAF8F3" />
      <text x="303" y="40" fill="#143BFF" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
        LIVE WEB APP
      </text>
    </svg>
  );
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [filter, setFilter] = useState<FilterKey>('ALL');
  const [certLightboxOpen, setCertLightboxOpen] = useState(false);

  useEffect(() => {
    if (!certLightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certLightboxOpen]);

  const newtonsLobby = FEATURED_PROJECTS[0];
  const saathi = FEATURED_PROJECTS[1];
  const llmPipeline = FEATURED_PROJECTS[2];
  const llmPlayground = FEATURED_PROJECTS[3];

  const showNewtonsLobby = filter === 'ALL' || filter === 'HACKATHON' || filter === 'PRODUCT';
  const showSaathi = filter === 'ALL' || filter === 'PRODUCT';
  const showLlmTools = filter === 'ALL' || filter === 'AI_TOOLS';
  const showForks = filter === 'ALL' || filter === 'FORKS';

  return (
    <section id="work" className="work-section" aria-labelledby="work-heading">
      <div className="section-header-strip">
        <span className="section-num-badge vermilion">03</span>
        <span className="mono-label">Selected Work — Case Studies &amp; Public Archive</span>
        <span className="mono-label strip-right">4 CASE STUDIES · ETHGLOBAL MUMBAI · 2 LIVE DEMOS</span>
      </div>

      <div className="work-intro">
        <div>
          <h2 id="work-heading" className="section-mega-heading">
            Selected <em>Work</em>
          </h2>
          <p className="mono-label" style={{ marginTop: '0.85rem' }}>
            Original builds separated honestly from community forks. Zero fabricated metrics.
          </p>
        </div>

        <div className="work-filter-row" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={active}
                className={`filter-tab ${active ? 'is-active' : ''}`}
                onClick={() => setFilter(f.key)}
              >
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* CASE 01: Highlighted — ETHGlobal Mumbai 2026 (Newton's Lobby + Verified Certificate) */}
      {showNewtonsLobby && (
        <motion.article
          className="case-eth-spread"
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <div className="eth-highlight-banner">
            <strong>★ FEATURED HACKATHON HIGHLIGHT — ETHGLOBAL MUMBAI 2026</strong>
            <span>VERIFIED CERTIFICATE · NOV 5–7, 2026</span>
          </div>

          <div className="case-content-panel">
            <div>
              <div className="case-meta-top">
                <span className="case-index-big">{newtonsLobby.index}</span>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <span className="case-status-pill cobalt">{newtonsLobby.statusLabel}</span>
                  <span className="case-status-pill">NOV 5–7, 2026</span>
                </div>
              </div>

              <div style={{ marginTop: '1.25rem' }}>
                <h3 className="case-title">{newtonsLobby.title}</h3>
                <p className="case-subtitle">{newtonsLobby.subtitle}</p>
              </div>

              <p className="case-summary" style={{ marginTop: '1rem' }}>
                {newtonsLobby.summary}
              </p>

              <div className="stack-tag-row" style={{ marginTop: '1.15rem' }}>
                {newtonsLobby.stack.map((t) => (
                  <span key={t} className="stack-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="case-actions">
              <a
                href={newtonsLobby.links[0].url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <Globe size={15} />
                <span>ETHGlobal Showcase</span>
                <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setCertLightboxOpen(true)}
              >
                <Maximize2 size={15} />
                <span>View Certificate</span>
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onSelectProject(newtonsLobby)}
              >
                <FileText size={15} />
                <span>Case Breakdown</span>
              </button>
            </div>
          </div>

          <div className="case-cert-panel">
            <button
              type="button"
              className="cert-plate-btn"
              onClick={() => setCertLightboxOpen(true)}
              aria-label="Enlarge ETHGlobal Mumbai Certificate of Participation"
            >
              <div className="cert-plate-meta">
                <span className="mono-label">CERT. 01 — VERIFIED PARTICIPATION</span>
                <span className="mono-label" style={{ color: 'var(--cobalt)' }}>CLICK TO ENLARGE ↗</span>
              </div>
              <div className="cert-img-frame">
                <img
                  src={PROFILE.ethglobalCertPath}
                  alt="ETHGlobal Mumbai Certificate of Participation awarded to Ayush Raj for submitting Newton's Lobby"
                  className="cert-img"
                />
              </div>
              <div className="cert-plate-foot">
                <strong>Signed: Kartik Talwar — Co-founder, ETHGlobal</strong>
                <span className="mono-label">NOV 5–7, 2026</span>
              </div>
            </button>
          </div>
        </motion.article>
      )}

      {/* CASE 02: Full-Width Hero Spread (SAATHI — Cobalt) */}
      {showSaathi && (
        <motion.article
          className="case-hero-spread"
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <div className="case-visual-panel cobalt">
            <SaathiCivicGraphic />
          </div>

          <div className="case-content-panel">
            <div>
              <div className="case-meta-top">
                <span className="case-index-big">{saathi.index}</span>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <span className="case-status-pill cobalt">{saathi.statusLabel}</span>
                  <span className="case-status-pill">{saathi.year}</span>
                </div>
              </div>

              <div style={{ marginTop: '1.25rem' }}>
                <h3 className="case-title">{saathi.title}</h3>
                <p className="case-subtitle">{saathi.subtitle}</p>
              </div>

              <p className="case-summary" style={{ marginTop: '1rem' }}>
                {saathi.summary}
              </p>

              <div className="stack-tag-row" style={{ marginTop: '1.15rem' }}>
                {saathi.stack.map((t) => (
                  <span key={t} className="stack-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="case-actions">
              <a
                href={saathi.links[0].url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <Globe size={15} />
                <span>Open Live Site</span>
                <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onSelectProject(saathi)}
              >
                <FileText size={15} />
                <span>Case Breakdown</span>
              </button>
            </div>
          </div>
        </motion.article>
      )}

      {/* CASES 03 & 04: Interactive AI / LLM Engineering Double Spread */}
      {showLlmTools && (
        <div className="case-llm-spread">
          <motion.article
            className="llm-card llm-card-pipeline"
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div>
              <div className="case-meta-top">
                <span className="case-index-big">{llmPipeline.index}</span>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <span className="case-status-pill cobalt">{llmPipeline.statusLabel}</span>
                  <span className="case-status-pill">PLOTLY 3D</span>
                </div>
              </div>

              <div className="llm-mini-graphic" aria-hidden="true">
                <svg viewBox="0 0 420 96" width="100%" fill="none">
                  <rect x="4" y="14" width="102" height="68" fill="#FAF8F3" stroke="#111110" strokeWidth="1.5" />
                  <text x="55" y="45" textAnchor="middle" fill="#111110" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">RAW TEXT</text>
                  <text x="55" y="63" textAnchor="middle" fill="#5D5B55" fontFamily="JetBrains Mono, monospace" fontSize="9">input string</text>
                  <line x1="106" y1="48" x2="152" y2="48" stroke="#143BFF" strokeWidth="2" />
                  <polygon points="152,43 162,48 152,53" fill="#143BFF" />
                  <rect x="162" y="14" width="102" height="68" fill="#143BFF" />
                  <text x="213" y="45" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">TOKENS</text>
                  <text x="213" y="63" textAnchor="middle" fill="rgba(255,255,255,0.85)" fontFamily="JetBrains Mono, monospace" fontSize="9">IDs &amp; splits</text>
                  <line x1="264" y1="48" x2="310" y2="48" stroke="#E84A27" strokeWidth="2" />
                  <polygon points="310,43 320,48 310,53" fill="#E84A27" />
                  <rect x="320" y="14" width="96" height="68" fill="#111110" />
                  <circle cx="352" cy="40" r="6" fill="#E84A27" />
                  <circle cx="382" cy="34" r="5" fill="#143BFF" />
                  <circle cx="370" cy="60" r="5" fill="#F4EFE6" />
                  <line x1="352" y1="40" x2="382" y2="34" stroke="rgba(244,239,230,0.45)" strokeWidth="1" />
                  <line x1="352" y1="40" x2="370" y2="60" stroke="rgba(244,239,230,0.45)" strokeWidth="1" />
                </svg>
              </div>

              <h3 className="case-title" style={{ fontSize: 'clamp(2.3rem, 4vw, 3.4rem)' }}>
                {llmPipeline.title}
              </h3>
              <p className="case-subtitle">{llmPipeline.subtitle}</p>
              <p className="case-summary" style={{ marginTop: '0.85rem' }}>
                {llmPipeline.summary}
              </p>

              <div className="stack-tag-row" style={{ marginTop: '1.1rem' }}>
                {llmPipeline.stack.map((t) => (
                  <span key={t} className="stack-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="case-actions">
              <a
                href={llmPipeline.links[0].url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <Globe size={15} />
                <span>Launch Demo</span>
                <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onSelectProject(llmPipeline)}
              >
                <FileText size={15} />
                <span>Case Breakdown</span>
              </button>
            </div>
          </motion.article>

          <motion.article
            className="llm-card llm-card-playground"
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
          >
            <div>
              <div className="case-meta-top" style={{ borderBottomColor: 'rgba(244,239,230,0.22)' }}>
                <span className="case-index-big" style={{ color: 'var(--bg-ivory)' }}>
                  {llmPlayground.index}
                </span>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <span className="case-status-pill" style={{ background: 'var(--vermilion)', borderColor: 'var(--vermilion)', color: '#fff' }}>
                    {llmPlayground.statusLabel}
                  </span>
                  <span className="case-status-pill" style={{ background: 'transparent', borderColor: 'rgba(244,239,230,0.4)', color: 'var(--bg-ivory)' }}>
                    GROQ API
                  </span>
                </div>
              </div>

              <div className="llm-mini-graphic is-dark" aria-hidden="true">
                <svg viewBox="0 0 420 96" width="100%" fill="none">
                  <rect x="4" y="10" width="128" height="76" stroke="rgba(244,239,230,0.35)" fill="rgba(255,255,255,0.03)" />
                  <text x="16" y="32" fill="#E84A27" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">CONTROLS</text>
                  <rect x="16" y="42" width="100" height="8" fill="rgba(244,239,230,0.2)" />
                  <rect x="16" y="56" width="76" height="8" fill="#143BFF" />
                  <rect x="16" y="70" width="88" height="6" fill="rgba(244,239,230,0.14)" />

                  <rect x="144" y="10" width="144" height="76" stroke="rgba(244,239,230,0.35)" fill="rgba(255,255,255,0.05)" />
                  <text x="156" y="32" fill="#F4EFE6" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">gpt-oss-120b</text>
                  <text x="156" y="50" fill="rgba(244,239,230,0.72)" fontFamily="JetBrains Mono, monospace" fontSize="8">prompt → completion</text>
                  <rect x="156" y="62" width="60" height="14" fill="#E84A27" />
                  <text x="186" y="72" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">SUBMIT</text>

                  <rect x="300" y="10" width="116" height="76" stroke="rgba(244,239,230,0.35)" fill="rgba(255,255,255,0.03)" />
                  <text x="312" y="32" fill="#143BFF" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">INSIGHTS</text>
                  <text x="312" y="48" fill="rgba(244,239,230,0.8)" fontFamily="JetBrains Mono, monospace" fontSize="8">• Analysis</text>
                  <text x="312" y="62" fill="rgba(244,239,230,0.8)" fontFamily="JetBrains Mono, monospace" fontSize="8">• Speed / Tok</text>
                  <text x="312" y="76" fill="rgba(244,239,230,0.8)" fontFamily="JetBrains Mono, monospace" fontSize="8">• curl / Py</text>
                </svg>
              </div>

              <h3 className="case-title" style={{ fontSize: 'clamp(2.3rem, 4vw, 3.4rem)', color: 'var(--bg-ivory)' }}>
                {llmPlayground.title}
              </h3>
              <p className="case-subtitle" style={{ color: 'rgba(244,239,230,0.78)' }}>
                {llmPlayground.subtitle}
              </p>
              <p className="case-summary" style={{ marginTop: '0.85rem', color: 'rgba(244,239,230,0.8)' }}>
                {llmPlayground.summary}
              </p>

              <div className="stack-tag-row" style={{ marginTop: '1.1rem' }}>
                {llmPlayground.stack.map((t) => (
                  <span key={t} className="stack-tag" style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(244,239,230,0.28)', color: 'var(--bg-ivory)' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="case-actions">
              <a
                href={llmPlayground.links[0].url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                style={{ background: 'var(--vermilion)', borderColor: 'var(--bg-ivory)', color: '#fff', boxShadow: '4px 4px 0 var(--bg-ivory)' }}
              >
                <Globe size={15} />
                <span>Launch Demo</span>
                <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                className="btn-secondary"
                style={{ background: 'transparent', borderColor: 'rgba(244,239,230,0.5)', color: 'var(--bg-ivory)', boxShadow: '4px 4px 0 var(--cobalt)' }}
                onClick={() => onSelectProject(llmPlayground)}
              >
                <FileText size={15} />
                <span>Case Breakdown</span>
              </button>
            </div>
          </motion.article>
        </div>
      )}

      {/* Open-Source Forks Archive */}
      {showForks && (
        <div className="case-bottom-spread" style={{ gridTemplateColumns: '1fr' }}>
          <motion.div
            className="forks-archive"
            initial={{ y: 18 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.04, ease: EASE }}
          >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', flexWrap: 'wrap' }}>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3.4vw, 2.8rem)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.9 }}>
                  Open-Source <span className="serif-italic" style={{ color: 'var(--cobalt)' }}>Forks</span>
                </h3>
                <span className="mono-label">LABELED HONESTLY · NOT CLAIMED AS ORIGINAL</span>
              </div>

              <div className="forks-list">
                {OPEN_SOURCE_FORKS.map((fork) => (
                  <a
                    key={fork.id}
                    href={fork.url}
                    target="_blank"
                    rel="noreferrer"
                    className="fork-row"
                  >
                    <span className="fork-idx">{fork.index}</span>
                    <div>
                      <div className="fork-head">
                        <strong>{fork.name}</strong>
                        <span className="fork-badge">FORK</span>
                        <span className="mono-label" style={{ fontSize: '0.64rem' }}>{fork.language}</span>
                      </div>
                      <p>{fork.description}</p>
                    </div>
                    <span className="fork-arrow" aria-hidden="true">
                      <ArrowUpRight size={15} />
                    </span>
                  </a>
                ))}
              </div>
            </motion.div>
        </div>
      )}
      <AnimatePresence>
        {certLightboxOpen && (
          <motion.div
            className="cert-lightbox-scrim"
            role="dialog"
            aria-modal="true"
            aria-label="ETHGlobal Mumbai Certificate of Participation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setCertLightboxOpen(false)}
          >
            <motion.div
              className="cert-lightbox-frame"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cert-lightbox-bar">
                <span className="mono-label" style={{ color: 'var(--ink)' }}>
                  ETHGLOBAL MUMBAI — CERTIFICATE OF PARTICIPATION (NOV 5–7, 2026)
                </span>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ padding: '0.4rem 0.75rem', boxShadow: '2px 2px 0 var(--rule)' }}
                  onClick={() => setCertLightboxOpen(false)}
                >
                  <X size={15} />
                  <span>Close</span>
                </button>
              </div>
              <img
                src={PROFILE.ethglobalCertPath}
                alt="Full resolution ETHGlobal Mumbai Certificate of Participation for Ayush Raj"
                className="cert-lightbox-img"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
