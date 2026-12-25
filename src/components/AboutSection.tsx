import { PROFILE } from '../data/portfolioData';

const JOURNEY = [
  {
    index: '01',
    title: 'Strong Fundamentals First',
    desc: 'Studying Computer Science & AI/ML at Newton School of Technology with a focus on real understanding over surface shortcuts.',
    current: false,
  },
  {
    index: '02',
    title: 'Build & Ship in Public',
    desc: 'Publishing real projects openly — from SAATHI civic web tooling to standalone browser LLM visualizers.',
    current: false,
  },
  {
    index: '03',
    title: 'Hackathon Execution — ETHGlobal Mumbai',
    desc: "Participated in ETHGlobal Mumbai (Nov 5–7, 2026) and submitted Newton's Lobby to test ideas under real constraints.",
    current: true,
  },
  {
    index: '04',
    title: 'Honest Documentation',
    desc: 'Clearly separating original builds from community forks and avoiding fabricated metrics or mastery claims.',
    current: false,
  },
];

export function AboutSection() {
  return (
    <section id="about" className="editorial-section section-wrap" aria-labelledby="about-heading">
      <div className="about-split">
        <div>
          <p className="section-eyebrow">03 / About</p>
          <h2 id="about-heading" className="section-heading">
            The person <span className="serif-amber">behind.</span>
          </h2>

          <div className="about-meta-list">
            <div className="about-meta-row">
              <span>Education</span>
              <strong>B.Tech CS (AI &amp; ML), Year 01</strong>
            </div>
            <div className="about-meta-row">
              <span>University</span>
              <strong>Newton School of Technology</strong>
            </div>
            <div className="about-meta-row">
              <span>Location</span>
              <strong>{PROFILE.location}</strong>
            </div>
            <div className="about-meta-row">
              <span>Hackathon</span>
              <strong style={{ color: 'var(--accent-amber)' }}>ETHGlobal Mumbai · Nov 2026</strong>
            </div>
          </div>
        </div>

        <div>
          <p className="about-lead">
            I&apos;m early in my engineering journey — building durable{' '}
            <span className="serif-amber">foundations</span> in AI, software systems, and useful web products.
          </p>
          <p className="about-body">
            Rather than pretending to be a veteran expert, I document what I actually practice,
            build clean tools to understand how modern LLMs and web apps work, and collaborate
            openly on GitHub.
          </p>

          <div className="principle-list">
            {JOURNEY.map((step) => (
              <div
                key={step.index}
                className={`principle-row ${step.current ? 'is-current' : ''}`}
              >
                <span className="principle-idx">{step.index}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
