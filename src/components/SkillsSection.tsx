import { SKILL_CATEGORIES } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section id="skills" className="editorial-section section-wrap" aria-labelledby="skills-heading">
      <div className="section-head-row">
        <div>
          <p className="section-eyebrow">02 / Capabilities</p>
          <h2 id="skills-heading" className="section-heading">
            Skills &amp; <span className="serif-amber">Stack.</span>
          </h2>
          <p className="section-sub">
            Transparent progression — labeled honestly as Building, Practicing, Learning, or Exploring.
          </p>
        </div>
      </div>

      <div className="skills-grid-3">
        {SKILL_CATEGORIES.map((category) => (
          <div key={category.id}>
            <h3 className="skill-col-head">{category.title}</h3>
            <div>
              {category.items.map((item) => (
                <div key={item.name} className="skill-item">
                  <div className="skill-item-top">
                    <span className="skill-item-name">{item.name}</span>
                    <span className={`stage-tag ${item.stage.toLowerCase()}`}>
                      {item.stage}
                    </span>
                  </div>
                  <p className="skill-item-desc">{item.context}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
