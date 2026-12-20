import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LAB_ENTRIES, PROFILE } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1] as const;

const DIRECT_LINKS = [
  {
    code: 'URL·01',
    label: 'LLM Pipeline Explorer',
    sub: 'Tokenizer & 3D Embeddings (Live Demo)',
    url: `${import.meta.env.BASE_URL}demos/llm-pipeline/`,
  },
  {
    code: 'URL·02',
    label: 'LLM Playground',
    sub: 'Groq API Workbench (Live Demo)',
    url: `${import.meta.env.BASE_URL}demos/llm-playground/`,
  },
  {
    code: 'URL·03',
    label: 'SAATHI (साथी)',
    sub: 'saathi-8b9bc.web.app',
    url: PROFILE.saathiUrl,
  },
  {
    code: 'URL·04',
    label: "Newton's Lobby — ETHGlobal",
    sub: 'ethglobal.com/showcase/newtons-lobby-d1rc8',
    url: PROFILE.ethglobalUrl,
  },
  {
    code: 'URL·05',
    label: 'Digital Detective',
    sub: 'github.com/ayush882244-crypto/digital-detective-8092',
    url: 'https://github.com/ayush882244-crypto/digital-detective-8092',
  },
  {
    code: 'URL·06',
    label: 'System & AI — Go PRs',
    sub: 'github.com/nst-org/exercism-go (PR #35, #37, #38, #40, #41)',
    url: 'https://github.com/nst-org/exercism-go/pulls/ayush882244-crypto',
  },
];

export function LabSection() {
  return (
    <section id="lab" className="lab-section" aria-labelledby="lab-heading">
      <div className="section-header-strip is-dark">
        <span className="section-num-badge ivory">05</span>
        <span className="mono-label">Digital Lab — Active Explorations &amp; Direct Links</span>
        <span className="mono-label strip-right">LIVE DEMOS &amp; REPOS</span>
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

        {/* Clean Direct Project URL Directory */}
        <div className="lab-playground-col">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', flexWrap: 'wrap' }}>
            <span className="mono-label" style={{ color: 'var(--vermilion)' }}>
              QUICK PROJECT URLS
            </span>
            <span className="mono-label" style={{ color: 'rgba(244,239,230,0.65)' }}>
              OPEN DIRECTLY ↗
            </span>
          </div>

          <div className="lab-url-list">
            {DIRECT_LINKS.map((item) => (
              <a
                key={item.code}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="lab-url-row"
              >
                <div className="lab-url-left">
                  <span className="lab-url-code">{item.code}</span>
                  <div>
                    <strong>{item.label}</strong>
                    <span className="lab-url-sub">{item.sub}</span>
                  </div>
                </div>
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
