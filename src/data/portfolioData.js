export const PERSONAL_INFO = {
  fullName: 'Manoj Prajapati',
  brandName: 'MANOJ',
  titles: ['React Developer', 'Python Backend Developer'],
  greeting: "HELLO, I'M",
  heroIntro:
    "I'm a Computer Science and Engineering student passionate about building modern web applications and reliable backend systems. I enjoy solving problems, exploring new technologies, and transforming ideas into practical software solutions.",
  location: 'Indore, Madhya Pradesh, India',
  email: 'manojprajapati2005mp@gmail.com',
  phoneDisplay: '+91 9201057978',
  phoneHref: '+919201057978',
  githubUrl: 'https://github.com/manoj-prajapatii',
  linkedinUrl: 'https://www.linkedin.com/in/manoj-prajapati-24a575372',
  resumePath: '/resume.pdf',
  copyrightYear: 2026,
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const FOOTER_QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  heading: 'ABOUT ME',
  subheading: 'A Little Introduction',
  paragraphs: [
    "I'm Manoj Prajapati, a Computer Science and Engineering student interested in React development and Python backend development.",
    'I enjoy creating responsive web applications, developing backend APIs, working with databases, and solving real-world problems through technology.',
    'I continuously work on improving my development skills by building practical projects and exploring modern technologies.',
    'My goal is to become a skilled software developer and contribute to meaningful technology-driven solutions.',
  ],
  highlights: [
    {
      id: 'interests',
      title: 'Technical Interests',
      description:
        'Frontend interfaces with React.js, RESTful backend APIs with Python, FastAPI, Django & Node.js, and database modeling.',
      icon: 'Code2',
    },
    {
      id: 'approach',
      title: 'Development Approach',
      description:
        'Clean modular architecture, practical problem-solving, maintainable code, and responsive user-centered design.',
      icon: 'Layers',
    },
    {
      id: 'goals',
      title: 'Career Goals',
      description:
        'Grow into a strong software developer by contributing to real-world products, internships, and collaborative engineering teams.',
      icon: 'Target',
    },
    {
      id: 'focus',
      title: 'Current Focus',
      description:
        'Strengthening full-stack web fundamentals through hands-on project development, API design, and database integration.',
      icon: 'Compass',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    accent: 'cyan',
    icon: 'Layout',
    description: 'Crafting responsive, accessible, and interactive user interfaces.',
    skills: [
      { name: 'HTML5', icon: 'FileCode2', note: 'Semantic markup' },
      { name: 'CSS3', icon: 'Palette', note: 'Layouts & styling' },
      { name: 'JavaScript', icon: 'Braces', note: 'ES6+ logic' },
      { name: 'React.js', icon: 'Atom', note: 'UI components' },
      { name: 'Tailwind CSS', icon: 'Wind', note: 'Utility styling' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    accent: 'purple',
    icon: 'Server',
    description: 'Building reliable server-side logic, APIs, and application services.',
    skills: [
      { name: 'Python', icon: 'Terminal', note: 'Core backend' },
      { name: 'FastAPI', icon: 'Zap', note: 'Modern APIs' },
      { name: 'Django', icon: 'Boxes', note: 'Web framework' },
      { name: 'Node.js', icon: 'Cpu', note: 'JS runtime' },
      { name: 'Express.js', icon: 'Route', note: 'REST APIs' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    accent: 'blue',
    icon: 'Database',
    description: 'Storing, querying, and managing structured and document data.',
    skills: [
      { name: 'MongoDB', icon: 'Leaf', note: 'NoSQL database' },
      { name: 'PostgreSQL', icon: 'Table2', note: 'Relational SQL' },
      { name: 'MySQL', icon: 'HardDrive', note: 'Relational SQL' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    accent: 'cyan',
    icon: 'Wrench',
    description: 'Workflow tools for version control, testing, and debugging.',
    skills: [
      { name: 'Git', icon: 'GitBranch', note: 'Version control' },
      { name: 'GitHub', icon: 'Github', note: 'Code hosting' },
      { name: 'VS Code', icon: 'Code2', note: 'Code editor' },
      { name: 'Postman', icon: 'Send', note: 'API testing' },
      { name: 'MongoDB Compass', icon: 'Compass', note: 'DB GUI' },
    ],
  },
];

// Keep githubUrl and liveUrl empty until you add your actual repository / live URLs.
export const PROJECTS = [
  {
    number: '01',
    id: 'true-citizen',
    title: 'True Citizen',
    description:
      'A civic issue management platform designed to help citizens report local problems and improve communication between citizens and responsible departments.',
    features: [
      'Civic issue reporting',
      'Issue categorization',
      'Complaint tracking',
      'Department communication',
      'Administrative dashboard',
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    accent: 'cyan',
    githubUrl: '',
    liveUrl: '',
  },
  {
    number: '02',
    id: 'smart-ev-charging',
    title: 'Smart EV Charging System',
    description:
      'A smart electric vehicle charging platform designed to manage charging stations, charger availability, reservations, and charging load management.',
    features: [
      'Charging station management',
      'Charger availability',
      'Reservation management',
      'Charging session tracking',
      'Load management',
    ],
    technologies: ['Web Development', 'Database Management', 'MongoDB'],
    accent: 'blue',
    githubUrl: '',
    liveUrl: '',
  },
  {
    number: '03',
    id: 'healthcare-appointment',
    title: 'Healthcare Appointment Management System',
    description:
      'A web-based healthcare platform designed to simplify appointment booking and doctor management.',
    features: [
      'Patient dashboard',
      'Doctor dashboard',
      'Appointment booking',
      'Doctor availability',
      'Admin management',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    accent: 'purple',
    githubUrl: '',
    liveUrl: '',
  },
  {
    number: '04',
    id: 'job-application-tracker',
    title: 'Job Application Tracker',
    description:
      'A Python backend application designed to manage job applications with complete CRUD functionality and MongoDB database integration.',
    features: [
      'Add job applications',
      'Update application details',
      'Delete records',
      'View application information',
      'MongoDB integration',
    ],
    technologies: ['Python', 'FastAPI', 'MongoDB'],
    accent: 'cyan',
    githubUrl: '',
    liveUrl: '',
  },
  {
    number: '05',
    id: 'create-post-app',
    title: 'Create Post Application',
    description:
      'A web application that allows users to create and manage posts with image upload functionality.',
    features: [
      'Create posts',
      'Image uploads',
      'Display posts',
      'Backend API integration',
      'Database management',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    accent: 'blue',
    githubUrl: '',
    liveUrl: '',
  },
];

export const EDUCATION = [
  {
    id: 'btech-cse',
    degree: 'Bachelor of Technology (B.Tech)',
    branch: 'Computer Science and Engineering',
    institute: 'Chameli Devi Group of Institutions, Indore',
    university: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)',
    location: 'Indore, Madhya Pradesh, India',
    highlights: [
      'Focused on software development, web technologies, and backend systems.',
      'Applying computer science fundamentals through academic and personal projects.',
    ],
  },
];

export const EXPERIENCE_ITEMS = [
  {
    id: 'academic-projects',
    title: 'Academic Development Projects',
    type: 'Project-Based Experience',
    description:
      'Designing and building structured web and database applications as part of Computer Science and Engineering coursework, emphasizing practical problem solving.',
    tags: ['System Design', 'Full-Stack', 'Databases'],
    icon: 'GraduationCap',
  },
  {
    id: 'personal-projects',
    title: 'Personal Development Projects',
    type: 'Self-Directed Learning',
    description:
      'Independently building applications such as civic platforms, appointment systems, EV charging tools, and CRUD trackers to strengthen real-world engineering skills.',
    tags: ['React.js', 'Python', 'MongoDB'],
    icon: 'FolderGit2',
  },
  {
    id: 'web-learning',
    title: 'Practical Web Development Learning',
    type: 'Hands-On Practice',
    description:
      'Developing responsive layouts, reusable React components, client-side validation, and smooth user interfaces using modern HTML5, CSS3, and JavaScript (ES6+).',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    icon: 'MonitorSmartphone',
  },
  {
    id: 'backend-practice',
    title: 'Backend Development Practice',
    type: 'Hands-On Practice',
    description:
      'Creating REST APIs, implementing CRUD workflows, integrating MongoDB and relational databases, and testing endpoints systematically with Postman.',
    tags: ['FastAPI', 'Django', 'Node.js', 'Express.js'],
    icon: 'ServerCog',
  },
];

// Add your verified certifications here when available.
// Example object shape:
// {
//   id: 'cert-1',
//   title: 'Certificate Title',
//   organization: 'Issuing Organization',
//   date: 'Month YYYY',
//   assetUrl: '/certificates/cert.pdf', // optional image or PDF path
//   credentialUrl: 'https://...', // optional verification link
// }
export const CERTIFICATIONS = [];

export const ACHIEVEMENT_CATEGORIES = [
  {
    id: 'technical-projects',
    title: 'Technical Projects',
    description:
      'Practical full-stack and Python backend applications built to solve real-world problems.',
    icon: 'Rocket',
    status: 'Editable slot — add highlights',
    accent: 'cyan',
  },
  {
    id: 'coding-practice',
    title: 'Coding Practice',
    description:
      'Dedicated slot for coding milestones, problem-solving streaks, or competitive programming records.',
    icon: 'Code2',
    status: 'Editable slot — add milestones',
    accent: 'blue',
  },
  {
    id: 'technical-learning',
    title: 'Technical Learning',
    description:
      'Dedicated slot for completed courses, workshops, bootcamps, or technical deep-dives.',
    icon: 'BookOpen',
    status: 'Editable slot — add courses',
    accent: 'purple',
  },
  {
    id: 'academic-activities',
    title: 'Academic Activities',
    description:
      'Dedicated slot for seminars, presentations, college projects, or department participation.',
    icon: 'Award',
    status: 'Editable slot — add activities',
    accent: 'cyan',
  },
  {
    id: 'community-participation',
    title: 'Developer Community Participation',
    description:
      'Dedicated slot for hackathons, meetups, open-source contributions, or developer clubs.',
    icon: 'Users',
    status: 'Editable slot — add participation',
    accent: 'purple',
  },
];

// EmailJS integration reads Vite environment variables at build/runtime.
// Create a `.env` file based on `.env.example` to enable live form submissions.
export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
};
