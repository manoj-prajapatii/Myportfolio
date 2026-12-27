import { Award, BookOpen, Code2, Edit3, Rocket, Users } from 'lucide-react';
import { ACHIEVEMENT_CATEGORIES } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ICON_MAP = {
  Rocket,
  Code2,
  BookOpen,
  Award,
  Users,
};

export default function Achievements() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="achievements" className="section">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-kicker">ACHIEVEMENTS</span>
          <h2 className="section-title">Milestones &amp; Growth Areas</h2>
          <p className="section-subtitle">
            Structured categories ready to showcase verified achievements as they are earned.
            No awards, rankings, or competition results are fabricated.
          </p>
        </div>

        <div className="achievements-grid">
          {ACHIEVEMENT_CATEGORIES.map((item) => {
            const Icon = ICON_MAP[item.icon] || Award;
            const iconBoxClass = item.accent === 'cyan' ? '' : item.accent;

            return (
              <article
                key={item.id}
                className={`glass-card achievement-card accent-${item.accent}`}
              >
                <div className={`icon-box ${iconBoxClass}`}>
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="achievement-slot-tag">
                  <Edit3 size={13} aria-hidden="true" />
                  <span>{item.status}</span>
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
