/**
 * ───────────────────────────────────────────────────────────────
 *  EDIT EVERYTHING HERE
 *  This single file controls all the text/content on your site.
 *  Change the values below and the whole portfolio updates.
 * ───────────────────────────────────────────────────────────────
 */

export interface Project {
  title: string;
  description: string;
  tech: string[];
  link?: string;     // live demo url (optional)
  repo?: string;     // github repo url (optional)
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
}

export interface Service {
  title: string;
  description: string;
}

export const PORTFOLIO = {
  // ── Basic identity ──────────────────────────────────────────
  name: 'SandaniW',
  fullName: 'Sandani Wimalaweera',
  role: 'Full-Stack Developer',
  // The big sentence under the hero name:
  tagline: 'I design and build fast, clean, modern web apps',
  taglineHighlight: 'that people love to use.',
  location: 'Sri Lanka',
  email: 'sandaniwimalaweera1.com',
  resumeUrl: '', // e.g. 'assets/resume.pdf' — leave empty to hide the button
  // Your hero photo. Save your image as src/assets/profile.jpg
  // (or change the filename below). Leave empty '' to hide the photo.
  heroImage: 'assets/profile.jpeg',
  // Small status pill in the hero. Leave '' to hide it.
  heroStatus: '',

  // ── Social links (leave empty string to hide) ───────────────
  socials: {
    github: 'https://github.com/sandaniwimalaweera',
    linkedin: 'https://www.linkedin.com/in/sandani-wimalaweera-bb8285247/',
    twitter: '',
    instagram: '',
  },

  // ── About section ───────────────────────────────────────────
  about: {
    heading: 'About me',
    paragraphs: [
      `I'm a developer who loves turning ideas into polished, real-world products. I care about clean code, thoughtful UX, and shipping things that actually work.`,
      `From responsive front-ends to solid back-end APIs, I enjoy owning the full stack and learning new tools along the way.`,
    ],
    // quick stats shown as cards
    stats: [
      { value: '3+', label: 'Years coding' },
      { value: '10+', label: 'Projects built' },
      { value: '10+', label: 'Technologies' },
    ],
  },

  // ── Skills ──────────────────────────────────────────────────
  skills: [
    { category: 'Languages', items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'PHP', 'C', 'SQL'] },
    { category: 'Frontend', items: ['Angular', 'React', 'HTML5', 'CSS3', 'SCSS', 'Tailwind', 'Bootstrap', 'Responsive Design'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Spring Boot'] },
    { category: 'Database', items: ['MySQL', 'MongoDB', 'PostgreSQL', 'Firebase'] },
    { category: 'Tools & Platforms', items: ['Git', 'GitHub', 'Docker', 'Postman', 'Figma', 'VS Code'] },
  ] as SkillGroup[],

  // ── What I do (services) ────────────────────────────────────
  services: [
    {
      title: 'Web Development',
      description: 'Responsive, fast, and accessible websites and web apps built with modern frameworks like Angular and React.',
    },
    {
      title: 'Mobile App Development',
      description: 'Cross-platform mobile apps with clean, intuitive interfaces that feel great on both Android and iOS.',
    },
    {
      title: 'Backend & APIs',
      description: 'Reliable server-side logic, REST APIs, and database design that power applications behind the scenes.',
    },
    {
      title: 'UI / UX Design',
      description: 'Clean, user-friendly interfaces designed in Figma — turning ideas into polished, usable experiences.',
    },
  ] as Service[],

  // ── Projects ────────────────────────────────────────────────
  projects: [
    {
      title: 'Cloth Thrifting Platform',
      description: 'An individual development project promoting sustainable fashion by connecting buyers and sellers of pre-loved clothing. Offers a seamless, user-friendly experience for discovering, buying, and selling thrifted items — encouraging eco-conscious shopping.',
      tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'JavaScript'],
      link: '',
      repo: '',
    },
    {
      title: 'Cross-Platform Work Calculator App',
      description: 'A cross-platform work calculator app built with Flutter, running natively on both Android and iOS from a single codebase.',
      tech: ['Flutter', 'Dart', 'Android', 'iOS'],
      link: '',
      repo: '',
    },
    {
      title: 'Recipe Mobile App',
      description: 'A recipe app with Firebase authentication for secure user access and recipe management. Built as a mobile application development project with a focus on clean UX and teamwork.',
      tech: ['Firebase', 'Android Studio', 'Java'],
      link: '',
      repo: '',
    },
    {
      title: 'Bookshop Management System',
      description: 'A web application for managing a bookshop — featuring inventory management, customer management, search & filter options, and separate admin and customer logins.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL'],
      link: '',
      repo: '',
    },
    {
      title: 'Pharmacy Management System',
      description: 'An object-oriented programming project to manage pharmacy operations — including inventory management, prescription handling, billing & invoicing, and customer management.',
      tech: ['OOP', 'Java', 'MySQL'],
      link: '',
      repo: '',
    },
  ] as Project[],

  // ── Experience (optional — empty array hides the section) ────
  experience: [
    {
      role: 'Full-Stack Developer Intern',
      company: 'Xventure Global Solutions (Pvt) Ltd',
      period: 'Jul 2025 — Jul 2026',
      summary: 'Working across the full stack to build and maintain web applications, collaborating with the team to ship features and gain hands-on, production-grade engineering experience.',
    },
  ] as ExperienceItem[],

  // ── Education (optional — empty array hides the section) ─────
  education: [
    {
      role: 'BSc. (Hons) Information Technology',
      company: 'University of Kelaniya',
      period: '2023 — Present',
      summary: 'Pursuing an honours degree in Information Technology, building a strong foundation in software engineering, data structures, databases, and modern web development.',
    },
  ] as ExperienceItem[],

  // ── Contact section ─────────────────────────────────────────
  contact: {
    heading: 'Let’s work together',
    text: `Have a project in mind, or just want to say hi? My inbox is always open.`,
  },
};
