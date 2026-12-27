import { Code2, Compass, GraduationCap, Layers, MapPin, Target } from 'lucide-react';
import { ABOUT_CONTENT, PERSONAL_INFO } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ICON_MAP = {
  Code2,
  Layers,
  Target,
  Compass,
};

const ICON_COLORS = ['', 'purple', 'blue', ''];

export default function About() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section section-alt">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-kicker">{ABOUT_CONTENT.heading}</span>
          <h2 className="section-title">{ABOUT_CONTENT.subheading}</h2>
        </div>

        <div className="about-grid">
          <article className="glass-card about-story">
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="about-meta-strip">
              <span className="about-meta-item">
                <MapPin size={15} aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
              <span className="about-meta-item">
                <GraduationCap size={15} aria-hidden="true" />
                <span>B.Tech CSE • RGPV</span>
              </span>
            </div>
          </article>

          <div className="about-cards-grid">
            {ABOUT_CONTENT.highlights.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Code2;
              return (
                <article key={item.id} className="glass-card about-info-card">
                  <div className={`icon-box ${ICON_COLORS[idx]}`}>
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
