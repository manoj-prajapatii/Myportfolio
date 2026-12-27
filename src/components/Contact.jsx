import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { EMAILJS_CONFIG, PERSONAL_INFO } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isEmailJsConfigured() {
  return Boolean(
    EMAILJS_CONFIG.serviceId && EMAILJS_CONFIG.templateId && EMAILJS_CONFIG.publicKey
  );
}

export default function Contact() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const emailJsReady = isEmailJsConfigured();

  const validate = (values) => {
    const nextErrors = {};
    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    } else if (values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Full name must be at least 2 characters.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    } else if (values.subject.trim().length < 3) {
      nextErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!values.message.trim()) {
      nextErrors.message = 'Please enter your message.';
    } else if (values.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject.trim());
    const body = encodeURIComponent(
      `Name: ${formData.fullName.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitStatus(null);
      return;
    }

    if (!emailJsReady) {
      setSubmitStatus({
        type: 'warning',
        title: 'Email delivery service is not configured yet.',
        body: 'Your form inputs are valid, but no fake submission was sent. To enable direct delivery, add your EmailJS credentials to a .env file (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY), or send this message directly via your email app below.',
        showMailto: true,
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: EMAILJS_CONFIG.serviceId,
          template_id: EMAILJS_CONFIG.templateId,
          user_id: EMAILJS_CONFIG.publicKey,
          template_params: {
            from_name: formData.fullName.trim(),
            from_email: formData.email.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim(),
            to_name: PERSONAL_INFO.fullName,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`Email service returned status ${response.status}`);
      }

      setFormData(INITIAL_FORM);
      setSubmitStatus({
        type: 'success',
        title: 'Message sent successfully!',
        body: 'Thank you for reaching out. Your message has been delivered via EmailJS.',
      });
    } catch {
      setSubmitStatus({
        type: 'error',
        title: 'Unable to send message right now.',
        body: 'Please verify your EmailJS configuration or reach out directly using email or LinkedIn.',
        showMailto: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section section-alt">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-kicker">CONTACT</span>
          <h2 className="section-title">LET&apos;S BUILD SOMETHING TOGETHER!</h2>
          <p className="section-subtitle">
            I&apos;m always interested in connecting with developers, collaborating on
            projects, and exploring new opportunities.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Details Card */}
          <aside className="glass-card contact-info-card">
            <div>
              <h3 className="contact-info-title">Direct Contact Details</h3>
              <p className="contact-info-subtitle">
                Reach out through any of the channels below.
              </p>
            </div>

            <div className="contact-list">
              <div className="contact-item">
                <div className="contact-item-icon">
                  <User size={18} aria-hidden="true" />
                </div>
                <div className="contact-item-text">
                  <span className="contact-item-label">Name</span>
                  <span className="contact-item-value">{PERSONAL_INFO.fullName}</span>
                </div>
              </div>

              <a href={`mailto:${PERSONAL_INFO.email}`} className="contact-item">
                <div className="contact-item-icon">
                  <Mail size={18} aria-hidden="true" />
                </div>
                <div className="contact-item-text">
                  <span className="contact-item-label">Email</span>
                  <span className="contact-item-value">{PERSONAL_INFO.email}</span>
                </div>
              </a>

              <a href={`tel:${PERSONAL_INFO.phoneHref}`} className="contact-item">
                <div className="contact-item-icon">
                  <Phone size={18} aria-hidden="true" />
                </div>
                <div className="contact-item-text">
                  <span className="contact-item-label">Mobile</span>
                  <span className="contact-item-value">{PERSONAL_INFO.phoneDisplay}</span>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <div className="contact-item-icon">
                  <Github size={18} aria-hidden="true" />
                </div>
                <div className="contact-item-text">
                  <span className="contact-item-label">GitHub</span>
                  <span className="contact-item-value">github.com/manoj-prajapatii</span>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <div className="contact-item-icon">
                  <Linkedin size={18} aria-hidden="true" />
                </div>
                <div className="contact-item-text">
                  <span className="contact-item-label">LinkedIn</span>
                  <span className="contact-item-value">in/manoj-prajapati-24a575372</span>
                </div>
              </a>

              <div className="contact-item">
                <div className="contact-item-icon">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div className="contact-item-text">
                  <span className="contact-item-label">Location</span>
                  <span className="contact-item-value">{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Contact Form Card */}
          <div className="glass-card contact-form-card">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="fullName" className="form-label">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className={`form-input ${errors.fullName ? 'has-error' : ''}`}
                    placeholder="Your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                  />
                  {errors.fullName && (
                    <span id="fullName-error" className="form-error" role="alert">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`form-input ${errors.email ? 'has-error' : ''}`}
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <span id="email-error" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className={`form-input ${errors.subject ? 'has-error' : ''}`}
                  placeholder="Internship opportunity, collaboration, or inquiry"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {errors.subject && (
                  <span id="subject-error" className="form-error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <span id="message-error" className="form-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              {submitStatus && (
                <div className={`form-status ${submitStatus.type}`} role="status">
                  {submitStatus.type === 'success' ? (
                    <CheckCircle2 size={18} aria-hidden="true" />
                  ) : (
                    <AlertTriangle size={18} aria-hidden="true" />
                  )}
                  <div className="form-status-content">
                    <strong>{submitStatus.title}</strong>
                    <p>{submitStatus.body}</p>
                    {submitStatus.showMailto && (
                      <a
                        href={buildMailtoHref()}
                        className="btn btn-secondary btn-sm"
                        style={{ alignSelf: 'flex-start' }}
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        <span>Open Prefilled Email in Mail App</span>
                      </a>
                    )}
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={17} aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              <p className="form-submit-note">
                <AlertTriangle size={14} aria-hidden="true" />
                <span>
                  {emailJsReady
                    ? 'EmailJS is configured for live submissions.'
                    : 'EmailJS credentials not set — configure .env (see README.md) to enable live form delivery.'}
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
