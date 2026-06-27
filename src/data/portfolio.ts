export const personal = {
  name: 'Jagmeet Singh',
  title: 'Full-Stack Software Engineer',
  tagline:
    'Building SaaS Platforms, AI-Powered Applications, Business Automation Systems, and Enterprise Software.',
  about:
    'I am a Full-Stack Software Engineer with a strong passion for solving real-world business problems through software. I specialize in building scalable SaaS platforms, CRM systems, business automation tools, AI-powered applications, and enterprise dashboards. My focus is on creating reliable, maintainable, and user-friendly software solutions that deliver measurable business value.',
  email: 'meetpanesar123@gmail.com',
  location: 'Available Worldwide · Remote',
  socials: {
    github: 'https://github.com/Jagmeetsingh-dev',
    linkedin: 'https://www.linkedin.com/in/jagmeet-singh-1218ab416/',
  },
}

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export type Skill = { name: string; icon: string }
export type SkillGroup = {
  category: string
  icon: string
  accent: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    icon: 'Layout',
    accent: 'from-sky-500/20 to-blue-600/10',
    skills: [
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
    ],
  },
  {
    category: 'Backend',
    icon: 'Server',
    accent: 'from-emerald-500/20 to-teal-600/10',
    skills: [
      { name: 'Node.js', icon: 'node' },
      { name: 'Express.js', icon: 'express' },
      { name: 'REST APIs', icon: 'rest' },
      { name: 'JWT Auth', icon: 'jwt' },
    ],
  },
  {
    category: 'Database',
    icon: 'Database',
    accent: 'from-indigo-500/20 to-violet-600/10',
    skills: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Prisma ORM', icon: 'prisma' },
      { name: 'SQL', icon: 'sql' },
    ],
  },
  {
    category: 'Tools',
    icon: 'Wrench',
    accent: 'from-amber-500/20 to-orange-600/10',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Postman', icon: 'postman' },
    ],
  },
  {
    category: 'AI & Automation',
    icon: 'Sparkles',
    accent: 'from-fuchsia-500/20 to-pink-600/10',
    skills: [
      { name: 'OpenAI API', icon: 'openai' },
      { name: 'Prompt Engineering', icon: 'prompt' },
      { name: 'AI Workflows', icon: 'workflow' },
      { name: 'Automation', icon: 'automation' },
    ],
  },
]

export type Project = {
  name: string
  tagline: string
  description: string
  features: string[]
  tech: string[]
  featured: boolean
  accent: string
  demo: string
  github: string
  image?: string
  video?: string
}

export const projects: Project[] = [
  {
    name: 'AI CRM Platform',
    tagline: 'Smart CRM for service businesses',
    description:
      'A modern CRM system designed for service businesses to manage leads, appointments, customer interactions, sales pipelines, and AI-powered lead qualification.',
    features: [
      'Authentication',
      'Lead Management',
      'Kanban Pipeline',
      'Analytics Dashboard',
      'AI Lead Scoring',
      'Follow-Up Automation',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'OpenAI'],
    featured: true,
    accent: '#3b82f6',
    demo: 'https://ai-crm-site.vercel.app/',
    github: '#',
    image: '/projects/ai-crm.png',
    video: '/projects/ai-crm.mp4',
  },
  {
    name: 'TeamFlow SaaS Platform',
    tagline: 'Multi-tenant workspace collaboration',
    description:
      'A multi-tenant SaaS platform that enables organizations to manage workspaces, teams, projects, permissions, and collaboration workflows.',
    features: [
      'Multi-Tenant Architecture',
      'Team Management',
      'Project Tracking',
      'RBAC',
      'Analytics Dashboard',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma'],
    featured: true,
    accent: '#10b981',
    demo: 'https://multi-tenant-saa-s-site.vercel.app/',
    github: '#',
    image: '/projects/teamflow.png',
    video: '/projects/teamflow.mp4',
  },
  {
    name: 'AgencyFlow',
    tagline: 'AI ops for agencies & freelancers',
    description:
      'An AI-powered platform for freelancers and agencies to manage clients, proposals, contracts, invoices, and projects.',
    features: [
      'Proposal Generator',
      'Contract Generator',
      'Invoice Management',
      'AI Email Assistant',
      'Revenue Tracking',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'OpenAI'],
    featured: false,
    accent: '#8b5cf6',
    demo: '#',
    github: '#',
    image: '/projects/agencyflow.png',
    video: '/projects/agencyflow.mp4',
  },
  {
    name: 'FactoryFlow ERP',
    tagline: 'Enterprise manufacturing operations',
    description:
      'An enterprise-grade inventory, manufacturing, and operations management dashboard.',
    features: [
      'Inventory Management',
      'Production Tracking',
      'Machine Monitoring',
      'Waste Analysis',
      'Reporting Dashboard',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma'],
    featured: false,
    accent: '#f59e0b',
    demo: 'https://internal-operations-dashboard-site.vercel.app/',
    github: '#',
    image: '/projects/factoryflow.png',
    video: '/projects/factoryflow.mp4',
  },
]

export type ExperienceItem = {
  title: string
  summary: string
  highlights: string[]
  icon: string
}

export const experience: ExperienceItem[] = [
  {
    title: 'Full-Stack Development',
    summary:
      'End-to-end product engineering across the React/Node/PostgreSQL stack, from database schema to polished UI.',
    highlights: ['Type-safe APIs', 'Component systems', 'CI-ready codebases'],
    icon: 'Code2',
  },
  {
    title: 'SaaS Architecture',
    summary:
      'Designing multi-tenant, scalable architectures with clean separation of concerns and role-based access control.',
    highlights: ['Multi-tenancy', 'RBAC', 'Scalable data models'],
    icon: 'Layers',
  },
  {
    title: 'CRM Systems',
    summary:
      'Building lead, pipeline, and customer management platforms that turn data into measurable revenue outcomes.',
    highlights: ['Kanban pipelines', 'Lead scoring', 'Automations'],
    icon: 'Users',
  },
  {
    title: 'AI Integrations',
    summary:
      'Embedding LLM-powered workflows — lead qualification, content generation, and assistants — into business products.',
    highlights: ['OpenAI API', 'Prompt engineering', 'AI workflows'],
    icon: 'Sparkles',
  },
  {
    title: 'Enterprise Applications',
    summary:
      'Delivering ERP-grade dashboards for inventory, manufacturing, and operations with reliable reporting.',
    highlights: ['Operations dashboards', 'Reporting', 'Monitoring'],
    icon: 'Building2',
  },
]

export type Achievement = { label: string; value: number; suffix: string; icon: string }

export const achievements: Achievement[] = [
  { label: 'Projects Built', value: 25, suffix: '+', icon: 'Rocket' },
  { label: 'Technologies Learned', value: 30, suffix: '+', icon: 'BookOpen' },
  { label: 'GitHub Contributions', value: 1200, suffix: '+', icon: 'GitBranch' },
  { label: 'Problem Solving Focus', value: 100, suffix: '%', icon: 'Target' },
]

export const pinnedRepos = [
  {
    name: 'ai-crm-platform',
    description: 'AI-powered CRM with lead scoring, kanban pipeline, and follow-up automation.',
    language: 'TypeScript',
    color: '#3178c6',
    stars: 184,
    forks: 32,
  },
  {
    name: 'teamflow-saas',
    description: 'Multi-tenant SaaS starter with RBAC, workspaces, and analytics.',
    language: 'TypeScript',
    color: '#3178c6',
    stars: 142,
    forks: 24,
  },
  {
    name: 'agencyflow',
    description: 'Proposal, contract, and invoice automation for agencies with AI assistant.',
    language: 'TypeScript',
    color: '#3178c6',
    stars: 97,
    forks: 14,
  },
  {
    name: 'factoryflow-erp',
    description: 'Enterprise inventory & manufacturing operations dashboard.',
    language: 'TypeScript',
    color: '#3178c6',
    stars: 76,
    forks: 11,
  },
]
