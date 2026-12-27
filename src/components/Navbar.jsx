import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X, ChevronRight } from 'lucide-react';
import Clock from './Clock';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar({ theme, onToggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);

      const scrollPosition = window.scrollY + 140;
      let current = 'home';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = item.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 40) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 1210) {
        setIsMobileOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  const handleNavClick = () => {
    setIsMobileOpen(false);
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="navbar-inner">
          {/* LEFT: Brand */}
          <div className="nav-left">
            <a href="#home" className="brand-logo" aria-label="Manoj Prajapati — Back to home">
              <span className="brand-mark" aria-hidden="true">
                MP
              </span>
              <span>
                {PERSONAL_INFO.brandName}
                <span className="brand-dot">.</span>
              </span>
            </a>
          </div>

          {/* CENTER: Live IST Digital Clock */}
          <div className="nav-center">
            <Clock />
          </div>

          {/* RIGHT: Navigation + Theme + Mobile Toggle */}
          <div className="nav-right">
            <nav className="desktop-nav" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  aria-current={activeSection === item.id ? 'page' : undefined}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isMobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`mobile-nav-overlay ${isMobileOpen ? 'is-open' : ''}`}
        onClick={() => setIsMobileOpen(false)}
        aria-hidden={!isMobileOpen}
      />

      {/* Mobile Navigation Drawer */}
      <aside
        id="mobile-nav-drawer"
        className={`mobile-nav-drawer ${isMobileOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!isMobileOpen}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
            onClick={handleNavClick}
          >
            <span>{item.label}</span>
            <ChevronRight size={16} aria-hidden="true" />
          </a>
        ))}

        <div className="mobile-nav-footer">
          <div>{PERSONAL_INFO.fullName}</div>
          <div>{PERSONAL_INFO.location}</div>
        </div>
      </aside>
    </>
  );
}
