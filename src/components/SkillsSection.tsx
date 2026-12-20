import { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1] as const;

export function SkillsSection() {
  const [selectedCat, setSelectedCat] = useState(SKILL_CATEGORIES[0].id);
  const current =
    SKILL_CATEGORIES.find((c) => c.id === selectedCat) ?? SKILL_CATEGORIES[0];

  const accentHex =
    current.accent === 'cobalt'
      ? '#143BFF'
      : current.accent === 'vermilion'
      ? '#E84A27'
      : '#111110';

  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-heading">
      <div className="section-header-strip">
        <span className="section-num-badge cobalt">04</span>
        <span className="mono-label">Technical Capabilities — Transparent Progression</span>
        <span className="mono-label strip-right">NO FAKE % BARS</span>
      </div>

      <div className="skills-header">
        <div>
          <h2 id="skills-heading" className="section-mega-heading">
            Stack &amp; <em>Craft</em>
          </h2>
          <p className="mono-label" style={{ marginTop: '0.8rem' }}>
            Click a capability group to inspect how it connects to real coursework and repos.
          </p>
        </div>

        <p className="skills-honesty-note">
          Rather than inventing arbitrary skill percentages, every item carries an
          honest stage label: <strong>Building</strong>, <strong>Practicing</strong>,{' '}
          <strong>Learning</strong>, or <strong>Exploring</strong>.
        </p>
      </div>

      <div className="skills-interactive-grid">
        <div className="skill-cat-list">
          {SKILL_CATEGORIES.map((cat) => {
            const isSelected = cat.id === selectedCat;
            return (
              <div
                key={cat.id}
                className={`skill-cat-block ${isSelected ? 'is-selected' : ''}`}
              >
                <button
                  type="button"
                  className="skill-cat-head"
                  onClick={() => setSelectedCat(cat.id)}
                  aria-pressed={isSelected}
                >
                  <div className="skill-cat-head-left">
                    <span
                      className="mono-label"
                      style={{
                        color: isSelected
                          ? cat.accent === 'cobalt'
                            ? 'var(--cobalt)'
                            : cat.accent === 'vermilion'
                            ? 'var(--vermilion)'
                            : 'var(--ink)'
                          : 'var(--ink-muted)',
                        fontWeight: 700,
                      }}
                    >
                      /{cat.index}
                    </span>
                    <span className="skill-cat-title">{cat.title}</span>
                  </div>
                  <span className="mono-label">
                    {isSelected ? 'ACTIVE ●' : 'SELECT ○'}
                  </span>
                </button>

                <div className="skill-rows">
                  {cat.items.map((item) => (
                    <div key={item.name} className="skill-row">
                      <div className="skill-row-top">
                        <strong>{item.name}</strong>
                        <span className={`stage-pill ${item.stage.toLowerCase()}`}>
                          {item.stage}
                        </span>
                      </div>
                      <p>{item.context}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Swiss Systems Diagram */}
        <aside className="skills-diagram-col" aria-label="Capability architecture diagram">
          <div className="diagram-frame">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <span className="mono-label">SYSTEM MAP</span>
              <span className="mono-label" style={{ color: accentHex, fontWeight: 700 }}>
                {current.index} · {current.title.toUpperCase()}
              </span>
            </div>

            <svg viewBox="0 0 260 260" width="100%" fill="none" aria-hidden="true">
              <circle cx="130" cy="130" r="108" stroke="#111110" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.35" />
              <circle cx="130" cy="130" r="70" stroke="#111110" strokeWidth="1" strokeOpacity="0.22" />

              {/* Connections */}
              <line x1="130" y1="130" x2="130" y2="32" stroke={selectedCat === 'languages' ? '#143BFF' : '#111110'} strokeOpacity={selectedCat === 'languages' ? 1 : 0.25} strokeWidth={selectedCat === 'languages' ? 2.5 : 1} />
              <line x1="130" y1="130" x2="215" y2="180" stroke={selectedCat === 'systems' ? '#E84A27' : '#111110'} strokeOpacity={selectedCat === 'systems' ? 1 : 0.25} strokeWidth={selectedCat === 'systems' ? 2.5 : 1} />
              <line x1="130" y1="130" x2="45" y2="180" stroke={selectedCat === 'directions' ? '#111110' : '#111110'} strokeOpacity={selectedCat === 'directions' ? 1 : 0.25} strokeWidth={selectedCat === 'directions' ? 2.5 : 1} />

              {/* Center Core */}
              <circle cx="130" cy="130" r="24" fill="#111110" />
              <text x="130" y="134" textAnchor="middle" fill="#F4EFE6" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600">
                AYUSH
              </text>

              {/* Node 01: Languages */}
              <g onClick={() => setSelectedCat('languages')} style={{ cursor: 'pointer' }}>
                <circle cx="130" cy="32" r={selectedCat === 'languages' ? 19 : 14} fill={selectedCat === 'languages' ? '#143BFF' : '#FAF8F3'} stroke="#111110" strokeWidth="1.5" />
                <text x="130" y="36" textAnchor="middle" fill={selectedCat === 'languages' ? '#FFF' : '#111110'} fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                  01
                </text>
              </g>

              {/* Node 02: Systems */}
              <g onClick={() => setSelectedCat('systems')} style={{ cursor: 'pointer' }}>
                <circle cx="215" cy="180" r={selectedCat === 'systems' ? 19 : 14} fill={selectedCat === 'systems' ? '#E84A27' : '#FAF8F3'} stroke="#111110" strokeWidth="1.5" />
                <text x="215" y="184" textAnchor="middle" fill={selectedCat === 'systems' ? '#FFF' : '#111110'} fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                  02
                </text>
              </g>

              {/* Node 03: AI & Product */}
              <g onClick={() => setSelectedCat('directions')} style={{ cursor: 'pointer' }}>
                <circle cx="45" cy="180" r={selectedCat === 'directions' ? 19 : 14} fill={selectedCat === 'directions' ? '#111110' : '#FAF8F3'} stroke="#111110" strokeWidth="1.5" />
                <text x="45" y="184" textAnchor="middle" fill={selectedCat === 'directions' ? '#F4EFE6' : '#111110'} fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
                  03
                </text>
              </g>
            </svg>
          </div>

          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            style={{ borderTop: '1.5px solid var(--rule)', paddingTop: '1rem' }}
          >
            <span className="mono-label" style={{ color: accentHex }}>
              ACTIVE LAYER / {current.index}
            </span>
            <h3 style={{ margin: '0.35rem 0 0.45rem', fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.92 }}>
              {current.title}
            </h3>
            <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.58, color: 'var(--ink-soft)' }}>
              {current.tagline}
            </p>
          </motion.div>
        </aside>
      </div>
    </section>
  );
}
