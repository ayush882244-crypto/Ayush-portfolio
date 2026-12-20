import { useState } from 'react';
import { motion } from 'framer-motion';
import { LAB_ENTRIES } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1] as const;

type AccentPalette = 'cobalt' | 'vermilion' | 'ivory';

export function LabSection() {
  const [cols, setCols] = useState<4 | 6>(4);
  const [tilt, setTilt] = useState<0 | 18 | 45>(18);
  const [palette, setPalette] = useState<AccentPalette>('cobalt');
  const [activeIndices, setActiveIndices] = useState<number[]>([0, 3, 5, 6, 9, 12, 15]);

  const totalCells = cols === 4 ? 16 : 24;

  const paletteColor =
    palette === 'cobalt'
      ? '#143BFF'
      : palette === 'vermilion'
      ? '#E84A27'
      : '#F4EFE6';

  const glyphColor = palette === 'ivory' ? '#111110' : '#FAF8F3';

  const toggleCell = (idx: number) => {
    setActiveIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <section id="lab" className="lab-section" aria-labelledby="lab-heading">
      <div className="section-header-strip is-dark">
        <span className="section-num-badge ivory">05</span>
        <span className="mono-label">Digital Lab — Experiments &amp; Active Curiosity</span>
        <span className="mono-label strip-right">INTERACTIVE CSS / SVG STUDY</span>
      </div>

      <div className="lab-layout">
        <div className="lab-entries-col">
          <div>
            <h2 id="lab-heading" className="lab-heading">
              Digital <em>Lab</em>
            </h2>
            <p
              className="mono-label"
              style={{ color: 'rgba(244,239,230,0.68)', marginTop: '0.85rem' }}
            >
              Areas I am actively studying, testing, and documenting right now.
            </p>
          </div>

          <div className="lab-grid">
            {LAB_ENTRIES.map((entry, idx) => (
              <motion.article
                key={entry.id}
                className="lab-card"
                initial={{ y: 14 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE }}
              >
                <div className="lab-card-top">
                  <span style={{ color: 'rgba(244,239,230,0.62)' }}>{entry.code}</span>
                  <span className="lab-status">{entry.status}</span>
                </div>
                <h3>{entry.title}</h3>
                <p>{entry.description}</p>
                <div className="lab-artifacts">
                  {entry.artifacts.map((art) => (
                    <span key={art} className="lab-artifact-chip">{art}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Live Interactive Swiss Kinetic Grid Experiment */}
        <div className="lab-playground-col">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', flexWrap: 'wrap' }}>
            <span className="mono-label" style={{ color: 'var(--vermilion)' }}>
              LAB·PLAYGROUND / 001
            </span>
            <span className="mono-label" style={{ color: 'rgba(244,239,230,0.65)' }}>
              CLICK ANY TILE TO TOGGLE
            </span>
          </div>

          <div className="swiss-lab-box">
            <div
              className="swiss-lab-stage"
              style={{
                gridTemplateColumns: `repeat(${cols}, 1fr)`,
                backgroundColor: '#111110',
              }}
              aria-label="Interactive Swiss geometric grid composer"
            >
              {Array.from({ length: totalCells }).map((_, idx) => {
                const isOn = activeIndices.includes(idx);
                const shapeVariant = idx % 3;
                return (
                  <button
                    key={idx}
                    type="button"
                    className="swiss-lab-cell"
                    onClick={() => toggleCell(idx)}
                    aria-label={`Toggle grid cell ${idx + 1}`}
                    aria-pressed={isOn}
                    style={{
                      backgroundColor: isOn ? paletteColor : 'transparent',
                      transform: isOn ? `scale(${tilt === 45 ? 0.78 : tilt === 18 ? 0.88 : 1}) rotate(${tilt}deg)` : 'scale(1) rotate(0deg)',
                    }}
                  >
                    <span
                      style={{
                        display: 'block',
                        width: shapeVariant === 0 ? '48%' : '36%',
                        height: shapeVariant === 1 ? '4px' : '48%',
                        borderRadius: shapeVariant === 0 ? '999px' : '0px',
                        backgroundColor: isOn ? glyphColor : 'rgba(244,239,230,0.22)',
                      }}
                    />
                  </button>
                );
              })}
            </div>

            <div className="swiss-lab-controls">
              <div className="lab-ctrl-group">
                <span className="mono-label" style={{ color: 'rgba(244,239,230,0.6)', fontSize: '0.62rem' }}>
                  Grid Density
                </span>
                <div className="lab-ctrl-btns">
                  {([4, 6] as const).map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={`lab-ctrl-btn ${cols === n ? 'is-active' : ''}`}
                      onClick={() => setCols(n)}
                    >
                      {n}×4
                    </button>
                  ))}
                </div>
              </div>

              <div className="lab-ctrl-group">
                <span className="mono-label" style={{ color: 'rgba(244,239,230,0.6)', fontSize: '0.62rem' }}>
                  Axis Angle
                </span>
                <div className="lab-ctrl-btns">
                  {([0, 18, 45] as const).map((deg) => (
                    <button
                      key={deg}
                      type="button"
                      className={`lab-ctrl-btn ${tilt === deg ? 'is-active' : ''}`}
                      onClick={() => setTilt(deg)}
                    >
                      {deg}°
                    </button>
                  ))}
                </div>
              </div>

              <div className="lab-ctrl-group">
                <span className="mono-label" style={{ color: 'rgba(244,239,230,0.6)', fontSize: '0.62rem' }}>
                  Pigment
                </span>
                <div className="lab-ctrl-btns">
                  {(['cobalt', 'vermilion', 'ivory'] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`lab-ctrl-btn ${palette === c ? 'is-active' : ''}`}
                      onClick={() => setPalette(c)}
                    >
                      {c.slice(0, 3).toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55, color: 'rgba(244,239,230,0.68)' }}>
            Pure CSS Grid &amp; transform geometry — no WebGL or heavy canvas needed.
            Proof that disciplined typography, proportion, and direct interaction carry strong visual weight.
          </p>
        </div>
      </div>
    </section>
  );
}
