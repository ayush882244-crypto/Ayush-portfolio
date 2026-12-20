import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, Globe, Maximize2, X } from 'lucide-react';
import {
  DIGITAL_DETECTIVE_MISSIONS,
  FEATURED_PROJECTS,
  OPEN_SOURCE_FORKS,
  PROFILE,
  SYSTEM_AI_PRS,
  type ProjectCase,
} from '../data/portfolioData';

interface WorkSectionProps {
  onSelectProject: (project: ProjectCase) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

type FilterKey = 'ALL' | 'PRODUCT' | 'AI_TOOLS' | 'ORIGINAL' | 'FOUNDATIONS' | 'CONTRIBUTIONS' | 'FORKS';
const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'ALL', label: 'All Work' },
  { key: 'PRODUCT', label: 'Live Product' },
  { key: 'AI_TOOLS', label: 'AI / LLM Demos' },
  { key: 'ORIGINAL', label: 'Original Builds' },
  { key: 'CONTRIBUTIONS', label: 'System & AI PRs' },
  { key: 'FOUNDATIONS', label: 'Systems Log' },
  { key: 'FORKS', label: 'OS Forks' },
];

const PYTHON_MODULES = [
  {
    id: 'pillow',
    label: 'v0_1_pillow',
    title: 'v0_1_pillow.py — Canvas Synthesis',
    desc: 'Generates a crisp raster banner via Pillow with explicit font rendering and script-relative output (pillow_output.png).',
    svgType: 'pillow' as const,
  },
  {
    id: 'qrcode',
    label: 'v0_2_qrcode',
    title: 'v0_2_qrcode.py — Repo QR Matrix',
    desc: 'Encodes the GitHub repository URL into a high-contrast scannable QR image using qrcode backed by Pillow.',
    svgType: 'qr' as const,
  },
  {
    id: 'combined',
    label: 'v0_3_combined',
    title: 'v0_3_combined.py — Composite Poster',
    desc: 'Merges the generated QR matrix and caption text into one clean card (combined_output.png), orchestrated via run_all.py.',
    svgType: 'combined' as const,
  },
];

function PythonModuleSvg({ type }: { type: 'pillow' | 'qr' | 'combined' }) {
  if (type === 'pillow') {
    return (
      <svg viewBox="0 0 96 96" width="96" height="96" aria-hidden="true">
        <rect x="2" y="2" width="92" height="92" fill="#FAF8F3" stroke="#111110" strokeWidth="2" />
        <rect x="12" y="14" width="72" height="44" fill="#143BFF" />
        <circle cx="32" cy="34" r="10" fill="#E84A27" />
        <polygon points="48,50 62,24 76,50" fill="#FAF8F3" />
        <rect x="12" y="68" width="48" height="6" fill="#111110" />
        <rect x="12" y="79" width="32" height="4" fill="#5D5B55" />
      </svg>
    );
  }
  if (type === 'qr') {
    return (
      <svg viewBox="0 0 96 96" width="96" height="96" aria-hidden="true">
        <rect x="2" y="2" width="92" height="92" fill="#FAF8F3" stroke="#111110" strokeWidth="2" />
        <rect x="12" y="12" width="24" height="24" stroke="#111110" strokeWidth="5" fill="none" />
        <rect x="19" y="19" width="10" height="10" fill="#111110" />
        <rect x="60" y="12" width="24" height="24" stroke="#111110" strokeWidth="5" fill="none" />
        <rect x="67" y="19" width="10" height="10" fill="#111110" />
        <rect x="12" y="60" width="24" height="24" stroke="#111110" strokeWidth="5" fill="none" />
        <rect x="19" y="67" width="10" height="10" fill="#111110" />
        <rect x="44" y="14" width="8" height="8" fill="#111110" />
        <rect x="44" y="30" width="8" height="8" fill="#143BFF" />
        <rect x="44" y="46" width="12" height="12" fill="#E84A27" />
        <rect x="64" y="46" width="8" height="8" fill="#111110" />
        <rect x="76" y="46" width="8" height="16" fill="#111110" />
        <rect x="46" y="68" width="16" height="8" fill="#111110" />
        <rect x="68" y="68" width="16" height="16" fill="#111110" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 96 96" width="96" height="96" aria-hidden="true">
      <rect x="2" y="2" width="92" height="92" fill="#FAF8F3" stroke="#111110" strokeWidth="2" />
      <rect x="16" y="10" width="64" height="54" fill="#111110" />
      <rect x="22" y="16" width="18" height="18" fill="#FAF8F3" />
      <rect x="56" y="16" width="18" height="18" fill="#FAF8F3" />
      <rect x="42" y="38" width="12" height="12" fill="#E84A27" />
      <rect x="22" y="40" width="14" height="14" fill="#143BFF" />
      <rect x="16" y="72" width="64" height="6" fill="#111110" />
      <rect x="26" y="82" width="44" height="4" fill="#E84A27" />
    </svg>
  );
}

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
  const [activePyModule, setActivePyModule] = useState(PYTHON_MODULES[0].id);
  const [decimalInput, setDecimalInput] = useState('42');
  const [certLightboxOpen, setCertLightboxOpen] = useState(false);

  useEffect(() => {
    if (!certLightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certLightboxOpen]);

  const parsedDec = /^\d+$/.test(decimalInput.trim())
    ? Math.min(Number(decimalInput.trim()), 999999999)
    : null;
  const binOut = parsedDec !== null && parsedDec > 0 ? parsedDec.toString(2) : '—';
  const hexOut = parsedDec !== null && parsedDec > 0 ? parsedDec.toString(16) : '—';

  const saathi = FEATURED_PROJECTS[0];
  const newtonsLobby = FEATURED_PROJECTS[1];
  const llmPipeline = FEATURED_PROJECTS[2];
  const llmPlayground = FEATURED_PROJECTS[3];
  const ayush8092 = FEATURED_PROJECTS[4];
  const detective = FEATURED_PROJECTS[5];
  const systemAi = FEATURED_PROJECTS[6];
  const guessing = FEATURED_PROJECTS[7];

  const showSaathi = filter === 'ALL' || filter === 'PRODUCT';
  const showNewtonsLobby = filter === 'ALL' || filter === 'PRODUCT';
  const showLlmTools = filter === 'ALL' || filter === 'AI_TOOLS';
  const showAyush8092 = filter === 'ALL' || filter === 'ORIGINAL';
  const showDetective = filter === 'ALL' || filter === 'FOUNDATIONS';
  const showSystemAi = filter === 'ALL' || filter === 'CONTRIBUTIONS';
  const showGuessing = filter === 'ALL' || filter === 'ORIGINAL';
  const showForks = filter === 'ALL' || filter === 'FORKS';

  const currentPy =
    PYTHON_MODULES.find((m) => m.id === activePyModule) ?? PYTHON_MODULES[0];

  return (
    <section id="work" className="work-section" aria-labelledby="work-heading">
      <div className="section-header-strip">
        <span className="section-num-badge vermilion">03</span>
        <span className="mono-label">Selected Work — Case Studies &amp; Public Archive</span>
        <span className="mono-label strip-right">8 CASE STUDIES · 2 LIVE DEMOS · 5 PRS</span>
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

      {/* CASE 01: Full-Width Hero Spread (SAATHI — Cobalt) */}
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

      {/* CASE 02: ETHGlobal Mumbai 2026 — Newton's Lobby + Verified Certificate */}
      {showNewtonsLobby && (
        <motion.article
          className="case-eth-spread"
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: EASE }}
        >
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

      {/* CASE 05: Reversed Split Visual (Ayush-8092 — Vermilion + Interactive Module Switcher) */}
      {showAyush8092 && (
        <motion.article
          className="case-split-reversed"
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <div className="case-content-panel">
            <div>
              <div className="case-meta-top">
                <span className="case-index-big">{ayush8092.index}</span>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <span className="case-status-pill vermilion">{ayush8092.statusLabel}</span>
                  <span className="case-status-pill">PYTHON</span>
                </div>
              </div>

              <div style={{ marginTop: '1.25rem' }}>
                <h3 className="case-title">{ayush8092.title}</h3>
                <p className="case-subtitle">{ayush8092.subtitle}</p>
              </div>

              <p className="case-summary" style={{ marginTop: '1rem' }}>
                {ayush8092.summary}
              </p>

              <div className="stack-tag-row" style={{ marginTop: '1.15rem' }}>
                {ayush8092.stack.map((t) => (
                  <span key={t} className="stack-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="case-actions">
              <a
                href={ayush8092.links[0].url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <span>GitHub Repo</span>
                <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onSelectProject(ayush8092)}
              >
                <FileText size={15} />
                <span>Case Breakdown</span>
              </button>
            </div>
          </div>

          <div className="case-visual-panel vermilion">
            <div className="py-module-board">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.1em' }}>
                  INTERACTIVE MODULE PREVIEW
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', opacity: 0.85 }}>
                  run_all.py
                </span>
              </div>

              <div className="py-module-tabs" role="tablist" aria-label="Ayush-8092 Python modules">
                {PYTHON_MODULES.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={activePyModule === mod.id}
                    className={`py-module-tab ${activePyModule === mod.id ? 'is-active' : ''}`}
                    onClick={() => setActivePyModule(mod.id)}
                  >
                    {mod.label}
                  </button>
                ))}
              </div>

              <div className="py-module-preview">
                <PythonModuleSvg type={currentPy.svgType} />
                <div className="py-module-caption">
                  <h4>{currentPy.title}</h4>
                  <p>{currentPy.desc}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.article>
      )}

      {/* CASE 03: Horizontal Band (Digital Detective — Ink + 9-Mission Grid) */}
      {showDetective && (
        <motion.article
          className="case-horizontal-band"
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <div className="case-visual-panel ink" style={{ flexDirection: 'column', gap: '1rem', alignItems: 'stretch' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mono-label" style={{ color: 'rgba(244,239,230,0.75)' }}>
                9-MISSION ARCHITECTURE
              </span>
              <span className="mono-label" style={{ color: 'var(--vermilion)' }}>
                M00 → M08
              </span>
            </div>
            <div className="mission-grid-visual">
              {DIGITAL_DETECTIVE_MISSIONS.map((m) => (
                <div key={m.code} className="mission-tile">
                  <span>{m.code}</span>
                  <strong>{m.label}</strong>
                </div>
              ))}
            </div>

            <div className="m05-converter" aria-label="Interactive mirror of Mission 05 number converter">
              <div className="m05-converter-head">
                <span className="mono-label" style={{ color: 'rgba(244,239,230,0.7)' }}>
                  M05 · number_converter.sh
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={decimalInput}
                  onChange={(e) => setDecimalInput(e.target.value.replace(/[^\d]/g, '').slice(0, 9))}
                  placeholder="42"
                  aria-label="Positive decimal integer"
                  className="m05-input"
                />
              </div>
              <div className="m05-outputs">
                <div className="m05-out-box">
                  <span>BIN</span>
                  <code>{binOut}</code>
                </div>
                <div className="m05-out-box">
                  <span>HEX</span>
                  <code>{hexOut}</code>
                </div>
              </div>
            </div>
          </div>

          <div className="case-content-panel">
            <div>
              <div className="case-meta-top">
                <span className="case-index-big">{detective.index}</span>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  <span className="case-status-pill">{detective.statusLabel}</span>
                  <span className="case-status-pill">CS FOUNDATIONS</span>
                </div>
              </div>

              <div style={{ marginTop: '1.25rem' }}>
                <h3 className="case-title">{detective.title}</h3>
                <p className="case-subtitle">{detective.subtitle}</p>
              </div>

              <p className="case-summary" style={{ marginTop: '1rem' }}>
                {detective.summary}
              </p>

              <div className="stack-tag-row" style={{ marginTop: '1.15rem' }}>
                {detective.stack.map((t) => (
                  <span key={t} className="stack-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="case-actions">
              <a
                href={detective.links[0].url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <span>GitHub Repo</span>
                <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onSelectProject(detective)}
              >
                <FileText size={15} />
                <span>Case Breakdown</span>
              </button>
            </div>
          </div>
        </motion.article>
      )}

      {/* CASE 04: System & AI — Open-Source Go PR Ledger (nst-org/exercism-go) */}
      {showSystemAi && (
        <motion.article
          className="case-pr-band"
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <div className="case-pr-header">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                <span className="case-index-big">{systemAi.index}</span>
                <span className="case-status-pill cobalt">{systemAi.statusLabel}</span>
                <span className="case-status-pill">S250 · GO</span>
                <span className="mono-label" style={{ color: 'var(--ink-soft)' }}>+208 / −5 LINES</span>
              </div>
              <h3 className="case-title">{systemAi.title}</h3>
              <p className="case-subtitle">{systemAi.subtitle}</p>
              <p className="case-summary" style={{ marginTop: '0.85rem' }}>
                {systemAi.summary}
              </p>
            </div>

            <div className="case-actions" style={{ alignItems: 'flex-start' }}>
              <a
                href="https://github.com/nst-org/exercism-go/pulls/ayush882244-crypto"
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <span>All My PRs</span>
                <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onSelectProject(systemAi)}
              >
                <FileText size={15} />
                <span>Case Breakdown</span>
              </button>
            </div>
          </div>

          <div className="pr-ledger" role="list" aria-label="Pull requests to nst-org/exercism-go">
            {SYSTEM_AI_PRS.map((pr) => (
              <a
                key={pr.number}
                href={pr.url}
                target="_blank"
                rel="noreferrer"
                className="pr-ledger-row"
                role="listitem"
              >
                <div className="pr-row-code">
                  <span className="pr-task-code">{pr.taskCode}</span>
                  <span className="mono-label">PR #{pr.number}</span>
                </div>

                <div className="pr-row-main">
                  <strong>{pr.title}</strong>
                  <span className="pr-row-files">{pr.files.join(' · ')}</span>
                </div>

                <div className="pr-row-meta">
                  <span className="pr-diff-badge">
                    <b>+{pr.additions}</b> / <i>−{pr.deletions}</i>
                  </span>
                  <span className="pr-state-pill">{pr.state}</span>
                  <span className="mono-label pr-date">{pr.date}</span>
                  <span className="pr-row-arrow" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </motion.article>
      )}

      {/* CASE 05 + Open-Source Forks Double Spread */}
      {(showGuessing || showForks) && (
        <div
          className="case-bottom-spread"
          style={
            !(showGuessing && showForks)
              ? { gridTemplateColumns: '1fr' }
              : undefined
          }
        >
          {showGuessing && (
            <motion.article
              className="case-compact-card"
              style={!showForks ? { borderRight: 'none' } : undefined}
              initial={{ y: 18 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <div>
                <div className="case-meta-top">
                  <span className="case-index-big">{guessing.index}</span>
                  <span className="case-status-pill vermilion">FIRST BUILD</span>
                </div>
                <div style={{ marginTop: '1.2rem' }}>
                  <h3 className="case-title" style={{ fontSize: 'clamp(2.4rem, 4vw, 3.6rem)' }}>
                    {guessing.title}
                  </h3>
                  <p className="case-subtitle">{guessing.subtitle}</p>
                </div>
                <p className="case-summary" style={{ marginTop: '0.9rem' }}>
                  {guessing.summary}
                </p>
                <div className="stack-tag-row" style={{ marginTop: '1.1rem' }}>
                  {guessing.stack.map((t) => (
                    <span key={t} className="stack-tag">{t}</span>
                  ))}
                </div>
              </div>

              <div className="case-actions">
                <a
                  href={guessing.links[0].url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <span>GitHub Repo</span>
                  <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => onSelectProject(guessing)}
                >
                  <span>Details</span>
                </button>
              </div>
            </motion.article>
          )}

          {showForks && (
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
          )}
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
