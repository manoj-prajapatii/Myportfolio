import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderGit2,
  Github,
  Info,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Projects() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [expandedIds, setExpandedIds] = useState({});
  const [linkModal, setLinkModal] = useState(null);

  useEffect(() => {
    if (!linkModal) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLinkModal(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [linkModal]);

  const toggleFeatures = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="projects" className="section section-alt">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-kicker">FEATURED PROJECTS</span>
          <h2 className="section-title">Some of my development work.</h2>
          <p className="section-subtitle">
            Academic and personal software projects spanning full-stack web apps, RESTful
            APIs, and database management.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => {
            const isExpanded = Boolean(expandedIds[project.id]);
            const hasGithub = Boolean(project.githubUrl);
            const hasLive = Boolean(project.liveUrl);

            return (
              <article
                key={project.id}
                className={`glass-card project-card accent-${project.accent}`}
              >
                <div className="project-card-top">
                  <span className="project-num">PROJECT {project.number}</span>
                  <FolderGit2 size={20} className="project-folder-icon" aria-hidden="true" />
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <button
                  type="button"
                  className="project-features-toggle"
                  onClick={() => toggleFeatures(project.id)}
                  aria-expanded={isExpanded}
                >
                  <span>{isExpanded ? 'Hide features' : 'Key features'}</span>
                  {isExpanded ? (
                    <ChevronUp size={14} aria-hidden="true" />
                  ) : (
                    <ChevronDown size={14} aria-hidden="true" />
                  )}
                </button>

                {isExpanded && (
                  <ul className="project-features-list">
                    {project.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="tech-badges">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  {hasGithub ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="project-link-btn is-placeholder"
                      onClick={() =>
                        setLinkModal({
                          projectTitle: project.title,
                          type: 'GitHub Repository',
                          field: 'githubUrl',
                        })
                      }
                      title="Repository link not added yet — click for setup instructions"
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>GitHub (Soon)</span>
                    </button>
                  )}

                  {hasLive ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="project-link-btn is-placeholder"
                      onClick={() =>
                        setLinkModal({
                          projectTitle: project.title,
                          type: 'Live Demo',
                          field: 'liveUrl',
                        })
                      }
                      title="Live demo link not added yet — click for setup instructions"
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      <span>Demo (Soon)</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects-note">
          <Info size={16} aria-hidden="true" />
          <span>
            No repository or live URLs have been fabricated. Add your real links in{' '}
            <code>src/data/portfolioData.js</code> using the <code>githubUrl</code> and{' '}
            <code>liveUrl</code> fields for each project.
          </span>
        </div>
      </div>

      {/* Editable Link Info Modal */}
      {linkModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-link-modal-title"
          onClick={() => setLinkModal(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 id="project-link-modal-title" className="modal-title">
                <Info size={20} color="#2563eb" aria-hidden="true" />
                <span>{linkModal.type} Link Pending</span>
              </h2>
              <button
                type="button"
                className="modal-close"
                onClick={() => setLinkModal(null)}
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <p>
                A <strong>{linkModal.type}</strong> URL has not been added yet for{' '}
                <strong>{linkModal.projectTitle}</strong>. To activate this button, open{' '}
                <code>src/data/portfolioData.js</code> and update:
              </p>
              <code className="modal-code">
                {linkModal.field}: &apos;https://your-actual-link-here&apos;
              </code>
              <p>Placeholder links are kept honest rather than pointing to invented URLs.</p>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setLinkModal(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
