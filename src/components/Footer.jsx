import { ArrowUp, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { FOOTER_QUICK_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="footer-brand">
              {PERSONAL_INFO.fullName.toUpperCase()}
            </div>
            <p className="footer-role">React Developer | Python Backend Developer</p>
            <p className="footer-location">
              <MapPin size={14} aria-hidden="true" />
              <span>{PERSONAL_INFO.location}</span>
            </p>
          </div>

          <div>
            <h3 className="footer-col-title">Quick Links</h3>
            <nav className="footer-links" aria-label="Footer quick links">
              {FOOTER_QUICK_LINKS.map((link) => (
                <a key={link.id} href={`#${link.id}`}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="footer-col-title">Connect</h3>
            <div className="footer-socials">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="footer-social-btn"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {PERSONAL_INFO.copyrightYear} {PERSONAL_INFO.fullName}. All Rights Reserved.
          </p>

          <button type="button" className="back-to-top" onClick={scrollToTop}>
            <ArrowUp size={15} aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
