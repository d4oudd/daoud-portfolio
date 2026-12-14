export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tech: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  featured?: boolean;
  accent: 'emerald' | 'teal' | 'sky';
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export const PROFILE = {
  name: 'Daoud',
  handle: 'd4oudd',
  initials: 'D.',
  role: 'Software Developer & Web / AI Builder',
  location: 'Building on the web',
  bio: 'Developer passionate about building clean web interfaces, practical user-focused applications, and AI-powered productivity tools. Co-creator of Khatwa and builder of web projects focused on mental wellness and digital media discovery.',
  extendedBio: [
    'I focus on turning complex workflows into calm, intuitive interfaces—whether that means connecting long-term life visions to daily execution with AI, or crafting accessible spaces for mental wellness and film discovery.',
    'My work blends solid frontend fundamentals with modern TypeScript, React, Tailwind CSS, backend APIs, and practical AI integration.',
  ],
  links: {
    github: 'https://github.com/d4oudd',
    // Replace with Daoud's real email address when ready:
    email: 'hello@d4oudd.dev',
    // Optional: add LinkedIn URL below if desired, or leave undefined to keep it omitted
    linkedin: undefined as string | undefined,
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend & UI',
    description: 'Accessible, responsive interfaces with clean component architecture.',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'],
  },
  {
    category: 'AI & Backend',
    description: 'Intelligent workflows, data persistence, and API-driven applications.',
    items: ['AI Integration', 'Backend APIs'],
  },
  {
    category: 'Workflow & Tooling',
    description: 'Version control, collaboration, and shipping reliable software.',
    items: ['Git & GitHub'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'khatwa',
    title: 'Khatwa',
    subtitle: 'khatwa.com · Co-Creator',
    description:
      'Co-built a multi-horizon goal-tracking and task-management web platform that connects 5-to-10-year visions down to annual, monthly, weekly, and daily actionable tasks with AI-assisted planning.',
    highlights: [
      'Multi-horizon hierarchy linking 5–10 year visions to daily tasks',
      'AI-assisted planning to break ambitious goals into realistic steps',
      'Full-stack TypeScript & React experience backed by Supabase',
    ],
    tech: ['AI Integration', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    liveUrl: 'https://khatwa.com',
    liveLabel: 'Visit khatwa.com',
    featured: true,
    accent: 'emerald',
  },
  {
    id: 'mindcare',
    title: 'MindCare',
    subtitle: 'Mental Wellness & Self-Care',
    description:
      'A mental wellness and self-care web application designed with a calm, accessible interface to support mindful daily habits and emotional check-ins.',
    highlights: [
      'Calm, distraction-free visual hierarchy',
      'Accessible layout built with semantic web standards',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://d4oudd.github.io/MindCare/',
    liveLabel: 'Live Demo',
    githubUrl: 'https://github.com/d4oudd/MindCare',
    accent: 'teal',
  },
  {
    id: 'letterboxd-plus',
    title: 'LetterBoxd-Plus',
    subtitle: 'Film Tracking & Discovery',
    description:
      'An enhanced social film tracking and movie discovery web interface inspired by Letterboxd, focused on clean browsing and curated film lists.',
    highlights: [
      'Rich movie discovery and watchlist-oriented UI',
      'Responsive card layouts and interactive filtering',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/d4oudd/LetterBoxd-Plus',
    accent: 'sky',
  },
];
