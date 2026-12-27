import { Building2, ChevronRight, GraduationCap, Landmark, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Education() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="education" className="section">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-kicker">EDUCATION</span>
          <h2 className="section-title">Academic Background</h2>
          <p className="section-subtitle">
            Formal engineering education focused on computer science and software development.
          </p>
        </div>

        <div className="timeline">
          {EDUCATION.map((edu) => (
            <div key={edu.id} className="timeline-item">
              <div className="timeline-node" aria-hidden="true" />
              <article className="glass-card education-card">
                <div className="edu-header">
                  <div>
                    <h3 className="edu-degree">{edu.degree}</h3>
                    <p className="edu-branch">{edu.branch}</p>
                  </div>
                  <span className="edu-badge">
                    <GraduationCap
                      size={14}
                      style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }}
                      aria-hidden="true"
                    />
                    Undergraduate
                  </span>
                </div>

                <div className="edu-details">
                  <div className="edu-detail-row">
                    <Building2 size={18} aria-hidden="true" />
                    <span>{edu.institute}</span>
                  </div>
                  <div className="edu-detail-row">
                    <Landmark size={18} aria-hidden="true" />
                    <span>{edu.university}</span>
                  </div>
                  <div className="edu-detail-row">
                    <MapPin size={18} aria-hidden="true" />
                    <span>{edu.location}</span>
                  </div>
                </div>

                <ul className="edu-highlights">
                  {edu.highlights.map((item) => (
                    <li key={item}>
                      <ChevronRight size={15} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
