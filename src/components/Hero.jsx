import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Download,
  FileWarning,
  Github,
  Linkedin,
  Mail,
  X,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  const titles = PERSONAL_INFO.titles;
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);
  const [isCheckingResume, setIsCheckingResume] = useState(false);

  // Smooth typing animation cycling between professional titles
  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let timeoutId;

    if (!isDeleting && displayedText === currentTitle) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && displayedText === '') {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
      }, 320);
    } else {
      const stepDelay = isDeleting ? 48 : 86;
      timeoutId = window.setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting ? currentTitle.slice(0, prev.length - 1) : currentTitle.slice(0, prev.length + 1)
        );
      }, stepDelay);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedText, isDeleting, titleIndex, titles]);

  useEffect(() => {
    if (!resumeNoticeOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setResumeNoticeOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [resumeNoticeOpen]);

  const handleResumeDownload = async () => {
    setIsCheckingResume(true);
    try {
      const response = await fetch(PERSONAL_INFO.resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a');
        link.href = PERSONAL_INFO.resumePath;
        link.download = 'Manoj_Prajapati_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        setResumeNoticeOpen(true);
      }
    } catch {
      setResumeNoticeOpen(true);
    } finally {
      setIsCheckingResume(false);
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* LEFT COLUMN */}
          <div className="hero-content">
            <div className="hero-status-pill">
              <span className="hero-status-dot" aria-hidden="true" />
              <span>Open to internships &amp; developer opportunities</span>
            </div>

            <p className="hero-greeting">{PERSONAL_INFO.greeting}</p>
            <h1 className="hero-name">
              <span className="gradient-text">{PERSONAL_INFO.fullName.toUpperCase()}</span>
            </h1>

            <div className="hero-title-row" aria-label="Professional roles">
              <span className="hero-prompt" aria-hidden="true">
                &gt;_
              </span>
              <span className="hero-typed">{displayedText}</span>
              <span className="typing-cursor" aria-hidden="true" />
            </div>

            <p className="hero-intro">{PERSONAL_INFO.heroIntro}</p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                <span>Explore My Projects</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleResumeDownload}
                disabled={isCheckingResume}
              >
                <Download size={17} aria-hidden="true" />
                <span>{isCheckingResume ? 'Checking resume...' : 'Download Resume'}</span>
              </button>
            </div>

            <div className="hero-socials-row">
              <span className="hero-socials-label">Connect</span>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="GitHub profile"
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="social-pill"
                aria-label="Send email to Manoj Prajapati"
              >
                <Mail size={16} aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>

            <a href="#about" className="scroll-cue">
              <ArrowDown size={14} aria-hidden="true" />
              <span>Scroll to explore</span>
            </a>
          </div>

          {/* RIGHT COLUMN: Simple Light Code Card */}
          <div className="hero-visual" aria-label="Developer profile snippet">
            <div className="code-editor">
              <div className="editor-topbar">
                <div className="editor-dots" aria-hidden="true">
                  <span className="editor-dot red" />
                  <span className="editor-dot yellow" />
                  <span className="editor-dot green" />
                </div>
                <span className="editor-filename">profile.js</span>
                <span className="editor-lang">JS</span>
              </div>

              <div className="editor-body" role="img" aria-label="Code snippet describing Manoj Prajapati developer stack">
                <div className="code-line">
                  <span className="line-num">1</span>
                  <span>
                    <span className="tok-com">// Developer profile configuration</span>
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">2</span>
                  <span>
                    <span className="tok-kw">const</span> developer <span className="tok-pun">=</span>{' '}
                    <span className="tok-pun">{'{'}</span>
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">3</span>
                  <span>
                    {'  '}
                    <span className="tok-prop">name</span>
                    <span className="tok-pun">:</span> <span className="tok-str">&apos;Manoj Prajapati&apos;</span>
                    <span className="tok-pun">,</span>
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">4</span>
                  <span>
                    {'  '}
                    <span className="tok-prop">roles</span>
                    <span className="tok-pun">:</span> <span className="tok-pun">[</span>
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">5</span>
                  <span>
                    {'    '}
                    <span className="tok-str">&apos;React Developer&apos;</span>
                    <span className="tok-pun">,</span>
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">6</span>
                  <span>
                    {'    '}
                    <span className="tok-str">&apos;Python Backend Developer&apos;</span>
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">7</span>
                  <span>
                    {'  '}
                    <span className="tok-pun">],</span>
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">8</span>
                  <span>
                    {'  '}
                    <span className="tok-prop">education</span>
                    <span className="tok-pun">:</span>{' '}
                    <span className="tok-str">&apos;B.Tech CSE — RGPV&apos;</span>
                    <span className="tok-pun">,</span>
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">9</span>
                  <span>
                    {'  '}
                    <span className="tok-prop">location</span>
                    <span className="tok-pun">:</span> <span className="tok-str">&apos;Indore, India&apos;</span>
                    <span className="tok-pun">,</span>
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">10</span>
                  <span>
                    {'  '}
                    <span className="tok-prop">stack</span>
                    <span className="tok-pun">:</span> <span className="tok-pun">[</span>
                    <span className="tok-str">&apos;React&apos;</span>
                    <span className="tok-pun">,</span> <span className="tok-str">&apos;FastAPI&apos;</span>
                    <span className="tok-pun">,</span> <span className="tok-str">&apos;MongoDB&apos;</span>
                    <span className="tok-pun">],</span>
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">11</span>
                  <span>
                    {'  '}
                    <span className="tok-fn">build</span>
                    <span className="tok-pun">:</span> <span className="tok-pun">() =&gt;</span>{' '}
                    <span className="tok-str">&apos;Practical software solutions&apos;</span>
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">12</span>
                  <span>
                    <span className="tok-pun">{'}'};</span>
                  </span>
                </div>
              </div>

              <div className="editor-terminal" aria-hidden="true">
                <div className="terminal-line">
                  <span className="terminal-prompt">$</span>
                  <span>npm run dev</span>
                </div>
                <div className="terminal-line">
                  <span className="terminal-ok">✓</span>
                  <span>Portfolio ready — React + Vite + IST Clock</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Resume Unavailable Modal */}
      {resumeNoticeOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={() => setResumeNoticeOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 id="resume-modal-title" className="modal-title">
                <FileWarning size={20} color="#d97706" aria-hidden="true" />
                <span>Resume File Not Added Yet</span>
              </h2>
              <button
                type="button"
                className="modal-close"
                onClick={() => setResumeNoticeOpen(false)}
                aria-label="Close notice"
              >
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <p>
                No placeholder or fake resume is included in this portfolio. To enable the{' '}
                <strong>Download Resume</strong> button, place your actual PDF file at:
              </p>
              <code className="modal-code">public/resume.pdf</code>
              <p>
                Once added, clicking Download Resume will automatically download your PDF as{' '}
                <code>Manoj_Prajapati_Resume.pdf</code>.
              </p>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setResumeNoticeOpen(false)}
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
