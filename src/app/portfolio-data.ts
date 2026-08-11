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

export interface Article {
  title: string;
  description: string;
  platform: string;  // e.g. 'Medium', 'GitHub', 'Dev.to'
  link: string;      // full url to the article
  date?: string;     // e.g. 'Mar 2026' (optional)
  tags?: string[];   // optional topic tags
  image?: string;    // cover image url, or 'assets/articles/name.png'
                     // leave empty '' to show a coloured placeholder instead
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
  resumeUrl: '', // e.g. 'assets/resume.pdf' - leave empty to hide the button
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
      { value: '4+', label: 'Years coding' },
      { value: '10+', label: 'Projects built' },
      { value: '10+', label: 'Technologies' },
    ],
  },

  // ── Skills ──────────────────────────────────────────────────
  skills: [
    { category: 'Languages', items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'PHP', 'C', 'SQL'] },
    { category: 'Frontend', items: ['Angular', 'React', 'HTML5', 'CSS3', 'SCSS', 'Tailwind', 'Bootstrap', 'Responsive Design'] },
    { category: 'Mobile', items: ['Flutter', 'Dart', 'Android Studio', 'Android', 'iOS'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Spring Boot', 'JWT / Authentication'] },
    { category: 'Database', items: ['MySQL', 'MongoDB', 'PostgreSQL', 'Firebase'] },
    { category: 'AI & Automation', items: ['OpenAI API', 'Claude API', 'Prompt Engineering'] },
    { category: 'Tools & Platforms', items: ['Git', 'GitHub', 'GitHub Actions', 'Docker', 'Postman', 'Figma', 'VS Code'] },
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
      description: 'Clean, user-friendly interfaces designed in Figma - turning ideas into polished, usable experiences.',
    },
    {
      title: 'API Integration',
      description: 'Connecting your app to the services it needs - payments, authentication, maps, email and SMS, or any third-party REST API.',
    },
    {
      title: 'Database Design & Optimization',
      description: 'Well-structured schemas, safe migrations, and faster queries across MySQL, PostgreSQL, and MongoDB.',
    },
    {
      title: 'Deployment & DevOps',
      description: 'Getting your project live and keeping it there - Docker, CI/CD pipelines, hosting, domains, and SSL setup.',
    },
    {
      title: 'Performance & SEO Optimization',
      description: 'Faster load times, better Core Web Vitals, accessibility fixes, and on-page SEO so people actually find your site.',
    },
    {
      title: 'AI Automation & Integration',
      description: 'Adding AI where it saves real time - chatbots and assistants, document and data extraction, and automated workflows powered by the OpenAI and Claude APIs.',
    },
  ] as Service[],

  // ── Projects ────────────────────────────────────────────────
  projects: [
    {
      title: 'AI Career Path Guidance',
      description: 'An AI-driven career path guidance system that provides personalized career recommendations based on a user\'s skills and preferences.',
      tech: ['Python'],
      link: '',
      repo: '',
    },
    {
      title: 'Cloth Thrifting Platform',
      description: 'An individual development project promoting sustainable fashion by connecting buyers and sellers of pre-loved clothing. Offers a seamless, user-friendly experience for discovering, buying, and selling thrifted items - encouraging eco-conscious shopping.',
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
      description: 'A web application for managing a bookshop - featuring inventory management, customer management, search & filter options, and separate admin and customer logins.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL'],
      link: '',
      repo: '',
    },
    {
      title: 'Pharmacy Management System',
      description: 'An object-oriented programming project to manage pharmacy operations - including inventory management, prescription handling, billing & invoicing, and customer management.',
      tech: ['OOP', 'Java', 'MySQL'],
      link: '',
      repo: '',
    },
  ] as Project[],

  // ── Articles / writing (optional - empty array hides the section) ──
  // Link shown under the grid. Leave '' to hide the button.
  articlesProfile: 'https://medium.com/@sandaniwimalaweera1',
  articles: [
    {
      title: 'Understanding JWT Authentication: #ForBeginners',
      description: 'A beginner-friendly breakdown of JSON Web Tokens - what they are, how the token flow works, and why they are used to keep modern APIs stateless and secure.',
      platform: 'Medium',
      link: 'https://medium.com/@sandaniwimalaweera1/understanding-jwt-authentication-forbeginners-33943475aa1e',
      date: 'Oct 2025',
      tags: ['JWT', 'Authentication', 'Security'],
      image: 'https://cdn-images-1.medium.com/max/940/1*VNJ9H7Ww12Mov6PqUgDNoA.png',
    },
    {
      title: "CORS Made Simple: A Beginner's Guide to Cross-Origin Sharing",
      description: 'Why the browser blocks cross-origin requests, what the CORS headers actually do, and how to configure them properly instead of just disabling the error.',
      platform: 'Medium',
      link: 'https://medium.com/@sandaniwimalaweera1/cors-made-simple-a-beginners-guide-to-cross-origin-sharing-6a2c6039404c',
      date: 'Sep 2025',
      tags: ['CORS', 'Web Security', 'APIs'],
      image: 'https://cdn-images-1.medium.com/max/1024/1*WHNdJoCgYb85HYNH5c_DqA.png',
    },
    {
      title: 'OAuth 2.0 for Beginners: A Simple Guide to Secure Authorization',
      description: 'An introduction to OAuth 2.0 - the roles, the grant types, and how third-party login works without ever handing over your password.',
      platform: 'Medium',
      link: 'https://medium.com/@sandaniwimalaweera1/oauth-2-0-for-beginners-a-simple-guide-to-secure-authorization-e4c9aea61ee1',
      date: 'Sep 2025',
      tags: ['OAuth 2.0', 'Authorization', 'Security'],
      image: 'https://cdn-images-1.medium.com/max/994/1*dvO2Z6WNCqvLr2_6Fb9aHQ.png',
    },
    {
      title: 'Kubernetes Explained Simply: A Guide for New Learners',
      description: 'Pods, nodes, services, and deployments explained in plain language - what Kubernetes actually solves and when you really need it.',
      platform: 'Medium',
      link: 'https://medium.com/@sandaniwimalaweera1/%EF%B8%8Fkubernetes-explained-simply-a-guide-for-new-learners-8ffeda2ba5cf',
      date: 'Aug 2025',
      tags: ['Kubernetes', 'DevOps', 'Containers'],
      image: 'https://cdn-images-1.medium.com/max/1024/0*uYWBVmFTRjFJHE7Z.png',
    },
    {
      title: 'Getting Started with Docker: Simple Steps for Beginners',
      description: 'A practical first walk through Docker - images, containers, and Dockerfiles - and why containerising an app makes it run the same everywhere.',
      platform: 'Medium',
      link: 'https://medium.com/@sandaniwimalaweera1/getting-started-with-docker-simple-steps-for-beginners-94245e84384a',
      date: 'Jul 2025',
      tags: ['Docker', 'DevOps', 'Containers'],
      image: 'https://cdn-images-1.medium.com/max/1024/1*UvkLrgv0qIomT0oQTL-Y9Q.jpeg',
    },
    {
      title: 'RabbitMQ Made Simple: The Post Office for Your Apps',
      description: 'Message queues explained through a post-office analogy - producers, consumers, and exchanges, and why async messaging keeps services decoupled.',
      platform: 'Medium',
      link: 'https://medium.com/@sandaniwimalaweera1/rabbitmq-made-simple-the-post-office-for-your-apps-1405ed9709fe',
      date: 'Jul 2025',
      tags: ['RabbitMQ', 'Message Queues', 'Architecture'],
      image: 'https://cdn-images-1.medium.com/max/1024/0*xiJgvE5aXj3NrZe2.png',
    },
    {
      title: 'Java Journey: From Java SE to Spring Boot',
      description: 'The path from core Java fundamentals to building real applications with Spring Boot, and what clicks along the way.',
      platform: 'Medium',
      link: 'https://medium.com/@sandaniwimalaweera1/java-journey-from-java-se-to-spring-boot-3aaea575f595',
      date: 'Jul 2025',
      tags: ['Java', 'Spring Boot', 'Backend'],
      image: 'https://cdn-images-1.medium.com/max/838/1*Xi3YpA8aDxN3Ir8YalF91Q.png',
    },
    {
      title: 'Authentication vs Authorization: The Core of Secure Application Development',
      description: 'Two words that get mixed up constantly - who you are versus what you are allowed to do, and why confusing them creates security holes.',
      platform: 'Medium',
      link: 'https://medium.com/@sandaniwimalaweera1/authentication-vs-authorization-the-core-of-secure-application-development-1aba59d9f23a',
      date: 'Jul 2025',
      tags: ['Authentication', 'Authorization', 'Security'],
      image: 'https://cdn-images-1.medium.com/max/772/1*0sYwtrXhOCyXk5X1bdQhsg.png',
    },
    {
      title: 'Building Better Software: How Design Patterns Save Your Day',
      description: 'Why design patterns exist, the problems they were invented to solve, and how recognising them makes code easier to read and extend.',
      platform: 'Medium',
      link: 'https://medium.com/@sandaniwimalaweera1/building-better-software-how-design-patterns-save-your-day-4eba24123523',
      date: 'Jul 2025',
      tags: ['Design Patterns', 'OOP', 'Clean Code'],
      image: 'https://cdn-images-1.medium.com/max/890/0*kAEvJ4uzpX0XooWt',
    },
    {
      title: 'Mastering Javadoc: The Secret to Self-Documenting Java Code',
      description: 'How to write Javadoc that is actually useful - the tags that matter, and how good documentation makes a codebase easier for everyone.',
      platform: 'Medium',
      link: 'https://medium.com/@sandaniwimalaweera1/mastering-javadoc-the-secret-to-self-documenting-java-code-08388a60ffac',
      date: 'Jul 2025',
      tags: ['Java', 'Documentation', 'Clean Code'],
      image: '',
    },
  ] as Article[],

  // ── Experience (optional - empty array hides the section) ────
  experience: [
    {
      role: 'Full-Stack Developer Intern',
      company: 'Xventure Global Solutions (Pvt) Ltd',
      period: 'Jul 2025 - Jul 2026',
      summary: 'Working across the full stack to build and maintain web applications, collaborating with the team to ship features and gain hands-on, production-grade engineering experience.',
    },
  ] as ExperienceItem[],

  // ── Education (optional - empty array hides the section) ─────
  education: [
    {
      role: 'BSc. (Hons) Information Technology',
      company: 'University of Kelaniya',
      period: '2023 - Present',
      summary: 'Pursuing an honours degree in Information Technology, building a strong foundation in software engineering, data structures, databases, and modern web development.',
    },
  ] as ExperienceItem[],

  // ── Contact section ─────────────────────────────────────────
  contact: {
    heading: 'Let’s work together',
    text: `Have a project in mind, or just want to say hi? My inbox is always open.`,
  },
};
