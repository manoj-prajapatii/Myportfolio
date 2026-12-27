import {
  Atom,
  Boxes,
  Braces,
  Code2,
  Compass,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  HardDrive,
  Layout,
  Leaf,
  Palette,
  Route,
  Send,
  Server,
  Table2,
  Terminal,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ICON_MAP = {
  Atom,
  Boxes,
  Braces,
  Code2,
  Compass,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  HardDrive,
  Layout,
  Leaf,
  Palette,
  Route,
  Send,
  Server,
  Table2,
  Terminal,
  Wind,
  Wrench,
  Zap,
};

export default function Skills() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="skills" className="section">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-kicker">TECHNICAL SKILLS</span>
          <h2 className="section-title">Technologies &amp; Developer Tools</h2>
          <p className="section-subtitle">
            Core technologies, frameworks, databases, and workflow tools I use to build
            web applications and backend systems.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => {
            const CategoryIcon = ICON_MAP[category.icon] || Code2;
            const iconBoxClass = category.accent === 'cyan' ? '' : category.accent;

            return (
              <article
                key={category.id}
                className={`glass-card skill-category-card accent-${category.accent}`}
              >
                <div className="skill-cat-head">
                  <div className={`icon-box ${iconBoxClass}`}>
                    <CategoryIcon size={21} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="skill-cat-title">{category.title}</h3>
                    <p className="skill-cat-desc">{category.description}</p>
                  </div>
                </div>

                <div className="skill-items-grid">
                  {category.skills.map((skill) => {
                    const SkillIcon = ICON_MAP[skill.icon] || Code2;
                    return (
                      <div key={skill.name} className="skill-tile">
                        <SkillIcon size={18} className="skill-tile-icon" aria-hidden="true" />
                        <div className="skill-tile-text">
                          <span className="skill-tile-name">{skill.name}</span>
                          <span className="skill-tile-note">{skill.note}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
