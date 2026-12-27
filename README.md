# Manoj Prajapati — Developer Portfolio

A modern, responsive personal developer portfolio built with **React.js**, **Vite**, **JavaScript (ES6+)**, **HTML5**, and **plain CSS3** (no Tailwind CSS, no TypeScript).

Features a simple, clean light UI (with an optional dark mode toggle), a **centered live IST digital clock** in the sticky header, smooth typing animation, scroll-reveal transitions, interactive project cards, honest editable placeholders (no fabricated claims or broken links), and full contact form validation.

---

## Features

- **Sticky Header with Centered Live IST Clock**: Displays real-time Indian Standard Time (`Asia/Kolkata`) in 12-hour `AM/PM` format, updating every second, mathematically centered on desktop and cleanly compacted on mobile.
- **Hero Section**: Two-column layout with typing animation cycling between `React Developer` and `Python Backend Developer`, developer code-editor mockup with floating badges, resume download check, and social links.
- **About Me**: Personal introduction, technical interests, development approach, and career goals.
- **Technical Skills**: Organized into Frontend Development, Backend Development, Database, and Developer Tools (no fabricated proficiency percentages).
- **Featured Projects**: Five project cards with expandable key feature lists, tech badges, and editable GitHub / Live Demo links.
- **Education**: Vertical timeline displaying B.Tech CSE details (Chameli Devi Group of Institutions, Indore — RGPV).
- **Experience & Certifications**: Project-based development experience plus an editable certifications showcase ready for verified records.
- **Achievements**: Five structured, editable growth categories with no fabricated awards or rankings.
- **Contact Section**: Real direct contact links (`mailto:`, `tel:`, GitHub, LinkedIn) and a fully validated contact form wired for **EmailJS** (never shows a fake success message when unconfigured).
- **Footer**: Quick links, social icons, copyright notice, and Back to Top button.
- **SEO & Accessibility**: Semantic HTML5, Open Graph metadata, custom SVG favicon, skip-to-content link, keyboard-accessible modals and navigation, and `prefers-reduced-motion` support.

---

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── resume.pdf              # (Optional) Place your actual PDF resume here
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── Clock.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   └── portfolioData.js    # Centralized personal info, projects, certifications, etc.
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── styles/
│   │   ├── global.css
│   │   ├── hero.css
│   │   ├── navbar.css
│   │   ├── responsive.css
│   │   └── sections.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Installation

1. Open a terminal inside the project directory:
   ```bash
   cd "C:\Users\MANOJ PRAJAPATI\javascript"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

---

## Local Development

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed in the terminal (by default `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## Resume Replacement Instructions

No placeholder or fake resume is shipped with the project.

1. Export your resume as a PDF file named `resume.pdf`.
2. Copy it into the `public/` folder:
   ```text
   public/resume.pdf
   ```
3. The **Download Resume** button in the Hero section checks if `/resume.pdf` exists as a valid PDF file. Once present, clicking it downloads the file automatically as `Manoj_Prajapati_Resume.pdf`.

---

## Adding Project Links, Certifications & Achievements

All editable portfolio content lives in one file: `src/data/portfolioData.js`.

- **Project Links**: Update `githubUrl` and `liveUrl` inside the `PROJECTS` array.
- **Certifications**: Add verified certification objects inside the `CERTIFICATIONS` array (supports `title`, `organization`, `date`, `assetUrl`, and `credentialUrl`).
- **Achievements**: Update items inside `ACHIEVEMENT_CATEGORIES` as you earn new verified milestones.

---

## Contact Form Configuration (EmailJS)

The contact form includes client-side validation, error messaging, and loading states. It uses the EmailJS REST API directly (no extra npm dependency required).

When unconfigured, it **does not** show a fake success message. Instead, it notifies the visitor and provides a prefilled `mailto:` fallback button.

To enable live email submissions:

1. Create a free account at [EmailJS](https://www.emailjs.com/).
2. Create an **Email Service** (copy the **Service ID**).
3. Create an **Email Template** using these template variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{subject}}`
   - `{{message}}`
   - `{{to_name}}`
4. Copy your **Public Key** from Account → General.
5. Copy `.env.example` to `.env` in the project root and add your values:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```
6. Restart the dev server (`npm run dev`) or rebuild for production.

---

## Deployment Instructions

### Vercel
1. Push this project to a GitHub repository.
2. Import the repository at [vercel.com](https://vercel.com).
3. Framework preset: **Vite** (Build command: `npm run build`, Output directory: `dist`).
4. Add your `VITE_EMAILJS_*` environment variables (optional) in Project Settings → Environment Variables.
5. Click **Deploy**.

### Netlify
1. Push this project to GitHub.
2. Import it at [netlify.com](https://www.netlify.com).
3. Build command: `npm run build`, Publish directory: `dist`.
4. Add optional `VITE_EMAILJS_*` environment variables under Site Settings → Environment Variables.
5. Click **Deploy Site**.

### GitHub Pages
1. Set `base: '/<your-repo-name>/'` in `vite.config.js`.
2. Run `npm run build` and deploy the `dist/` folder via GitHub Actions or `gh-pages`.
