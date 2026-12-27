import {
  BadgeCheck,
  Calendar,
  ExternalLink,
  FileBadge2,
  FolderGit2,
  GraduationCap,
  Link2,
  MonitorSmartphone,
  ServerCog,
} from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCE_ITEMS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const EXP_ICON_MAP = {
  GraduationCap,
  FolderGit2,
  MonitorSmartphone,
  ServerCog,
};

export default function Experience() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="experience" className="section section-alt">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-kicker">EXPERIENCE &amp; CERTIFICATIONS</span>
          <h2 className="section-title">Practical Experience &amp; Credentials</h2>
          <p className="section-subtitle">
            Hands-on project-based development experience and an editable showcase ready for
            verified certifications.
          </p>
        </div>

        {/* Subsection A: Experience */}
        <div className="subsection-block">
          <div className="subsection-header">
            <span className="subsection-label">A</span>
            <h3 className="subsection-title">Experience</h3>
            <span className="subsection-tag">Project-based • Not formal employment</span>
          </div>

          <div className="experience-grid">
            {EXPERIENCE_ITEMS.map((item, idx) => {
              const Icon = EXP_ICON_MAP[item.icon] || FolderGit2;
              const boxAccent = idx % 3 === 1 ? 'blue' : idx % 3 === 2 ? 'purple' : '';
              return (
                <article key={item.id} className="glass-card experience-card">
                  <div className="exp-top">
                    <div className={`icon-box ${boxAccent}`}>
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <span className="exp-type-pill">{item.type}</span>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                  <div className="tech-badges">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tech-badge">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Subsection B: Certifications */}
        <div className="subsection-block">
          <div className="subsection-header">
            <span className="subsection-label">B</span>
            <h3 className="subsection-title">Certifications</h3>
            <span className="subsection-tag">Verified records only</span>
          </div>

          {CERTIFICATIONS.length > 0 ? (
            <div className="cert-grid">
              {CERTIFICATIONS.map((cert) => (
                <article key={cert.id} className="glass-card cert-card">
                  <div className="icon-box purple">
                    <BadgeCheck size={20} aria-hidden="true" />
                  </div>
                  <h4>{cert.title}</h4>
                  <p>{cert.organization}</p>
                  {cert.date && <span className="tech-badge">{cert.date}</span>}
                  <div className="project-actions" style={{ marginTop: 'auto' }}>
                    {cert.assetUrl && (
                      <a
                        href={cert.assetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn"
                      >
                        <FileBadge2 size={14} aria-hidden="true" />
                        <span>View File</span>
                      </a>
                    )}
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn"
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        <span>Verify</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <article className="glass-card cert-empty-card">
              <div className="cert-empty-main">
                <div className="icon-box purple">
                  <BadgeCheck size={22} aria-hidden="true" />
                </div>
                <h4>Certifications Slot Ready</h4>
                <p>
                  No certifications or credential IDs have been fabricated. Add your verified
                  certificates anytime inside the <code>CERTIFICATIONS</code> array in{' '}
                  <code>src/data/portfolioData.js</code>.
                </p>
              </div>

              <div className="cert-schema-preview" aria-label="Supported certification fields">
                <div className="cert-schema-item">
                  <BadgeCheck size={16} aria-hidden="true" />
                  <span>Certification title</span>
                </div>
                <div className="cert-schema-item">
                  <GraduationCap size={16} aria-hidden="true" />
                  <span>Issuing organization</span>
                </div>
                <div className="cert-schema-item">
                  <Calendar size={16} aria-hidden="true" />
                  <span>Completion date</span>
                </div>
                <div className="cert-schema-item">
                  <FileBadge2 size={16} aria-hidden="true" />
                  <span>Certificate image / PDF</span>
                </div>
                <div className="cert-schema-item">
                  <Link2 size={16} aria-hidden="true" />
                  <span>Credential link</span>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
