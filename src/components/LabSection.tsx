import { ArrowUpRight } from 'lucide-react';
import { LAB_ENTRIES, PROFILE } from '../data/portfolioData';

const QUICK_URLS = [
  {
    code: '01',
    label: "Newton's Lobby — ETHGlobal",
    sub: 'ethglobal.com/showcase/newtons-lobby-d1rc8',
    url: PROFILE.ethglobalUrl,
  },
  {
    code: '02',
    label: 'SAATHI',
    sub: 'saathi-8b9bc.web.app',
    url: PROFILE.saathiUrl,
  },
  {
    code: '03',
    label: 'LLM Pipeline Explorer',
    sub: 'Live tokenizer & 3D embeddings demo',
    url: `${import.meta.env.BASE_URL}demos/llm-pipeline/`,
  },
  {
    code: '04',
    label: 'LLM Playground',
    sub: 'Live Groq API workbench demo',
    url: `${import.meta.env.BASE_URL}demos/llm-playground/`,
  },
];

export function LabSection() {
  return (
    <section id="lab" className="editorial-section section-wrap" aria-labelledby="lab-heading">
      <div className="section-head-row">
        <div>
          <p className="section-eyebrow">04 / Digital Lab</p>
          <h2 id="lab-heading" className="section-heading">
            Active <span className="serif-amber">Explorations.</span>
          </h2>
          <p className="section-sub">
            Topics I&apos;m currently studying, testing, and linking directly.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        {LAB_ENTRIES.map((entry) => (
          <article key={entry.id} className="lab-card">
            <div className="lab-card-top">
              <span style={{ color: 'var(--ink-muted)' }}>{entry.code}</span>
              <span className="lab-status">{entry.status}</span>
            </div>
            <h3>{entry.title}</h3>
            <p>{entry.description}</p>
            <div className="lab-tags">
              {entry.artifacts.map((art) => (
                <span key={art} className="tag-dark">{art}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="forks-block">
        <div className="forks-head">
          <h3>
            Quick Project <span className="serif-amber">Links</span>
          </h3>
        </div>
        <div>
          {QUICK_URLS.map((item) => (
            <a
              key={item.code}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="fork-row"
            >
              <span className="project-index-num">{item.code}</span>
              <div>
                <strong>{item.label}</strong>
                <p>{item.sub}</p>
              </div>
              <ArrowUpRight size={15} style={{ color: 'var(--accent-amber)' }} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
