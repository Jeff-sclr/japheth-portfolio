// ============================================================
// SITE CONFIGURATION
// Edit only this file to change your name, projects, skills,
// services, and contact details. Nothing else needs editing.
// ============================================================

export interface Project {
  id: string;
  name: string;
  category: 'Web Development' | 'E-commerce' | 'Business Websites' | 'AI & Automation' | 'API Integrations' | 'Consulting & Writing';
  description: string;
  tech: string[];
  role: string;
  achievement: string;
  liveUrl?: string;          // leave empty if private
  caseStudyUrl?: string;     // optional
  image?: string;            // screenshot path, e.g. "/projects/thesisarcpro.png"
  isPublic: boolean;
}

export const siteConfig = {
  name: 'Japheth Mwasya',
  logo: 'JMM',
  title: 'Full-Stack Web Developer & Educational Tech Consultant',
  introShort: 'Japheth',
  intro:
    'I build clean, reliable web applications and digital platforms, from front-end interfaces to backend servers. Alongside software development, I help organizations and students succeed through technical writing, educational editing, and digital consulting, most notably as the founder and developer of ThesisArcPro. I focus on turning complex requirements into fast, user-friendly products that get results.',

  stats: {
    yearsExperience: '4+',
    projectsCompleted: '10+',
    deliverables: '100+',
  },

    portrait: `${import.meta.env.BASE_URL}portrait.png`,
    cvFile: `${import.meta.env.BASE_URL}Japheth_Mwasya_CV.pdf`,

  contact: {
    email: 'japhethmwasya6310@gmail.com',
    phone: '+254 793 595 960',
    location: 'Kenya',
    github: 'https://github.com/REPLACE_ME',
    linkedin: 'https://linkedin.com/in/REPLACE_ME',
    tiktok: '',   // optional
    facebook: '', // optional
    formspreeId: 'REPLACE_WITH_FORMSPREE_ID', // from formspree.io, see step below
  },

  tags: ['WordPress', 'Technical SEO', 'API Integration', 'PHP & JavaScript', 'n8n Automation', 'AI Agents'],

  projects: [
    {
      id: 'thesisarcpro',
      name: 'ThesisArcPro',
      category: 'Web Development',
      description:
        'An end-to-end academic consulting platform that connects clients with structured editorial and research support.',
      tech: ['REPLACE: stack', 'Hosting & SSL', 'M-Pesa payments'],
      role: 'Founder & Solo Full-Stack Developer. Designed the UI, built the backend, managed the domain and deployment, and set up payment workflows.',
      achievement:
        'Launched a live, revenue-generating business from zero to production, handling client workflows end to end.',
      liveUrl: 'https://thesisarcpro.com',
      image: '/projects/thesisarcpro.png',
      isPublic: true,
    },
    {
      id: 'communication-workshop',
      name: 'Effective Communication Workshop',
      category: 'Consulting & Writing',
      description:
        'A structured, client-ready communication training curriculum for a healthcare organization.',
      tech: ['Curriculum design', 'Instructional planning'],
      role: 'Lead Consultant & Writer.',
      achievement:
        'Turned complex healthcare communication challenges into a workshop program ready for executive approval and team delivery.',
      isPublic: false,
    },
  ] as Project[],

  services: [
    {
      title: 'Web & Backend Development',
      description:
        'Responsive websites, custom backends, and full-stack platforms, from concept to live deployment.',
    },
    {
      title: 'Technical & Academic Editing',
      description:
        'Structuring, proofreading, and polishing research papers, reports, and business documents to publication standards, including APA 7th edition.',
    },
    {
      title: 'Educational & Content Consulting',
      description:
        'Training proposals, course materials, and clear documentation tailored to organizational goals.',
    },
  ],

  experience: [
    {
      role: 'Founder & Developer',
      organization: 'ThesisArcPro',
      period: 'REPLACE: Start Month/Year – Present',
      points: [
        'Architected, coded, and launched thesisarcpro.com, owning both the front-end experience and the backend infrastructure.',
        'Managed domain registration, DNS, deployment, and digital transaction workflows end to end.',
        'Scaled the platform as a solo operator, delivering consistent consulting and editorial services.',
      ],
    },
    {
      role: 'Freelance Academic Writer, Editor & Educational Consultant',
      organization: 'Independent',
      period: 'REPLACE: Start Month/Year – Present',
      points: [
        'Delivered Master’s-level research papers and APA 7th edition projects on tight deadlines.',
        'Authored training proposals, including a communication workshop for a healthcare organization.',
        'Maintained strict quality control and originality standards.',
      ],
    },
  ],

  education: [
    {
      qualification: 'B.Sc. in Computer Science',
      institution: 'University of the People',
      period: 'REPLACE: Start Year – Expected Year',
    },
  ],

  skills: {
    'Development & Web': ['HTML5', 'CSS3', 'JavaScript', 'Python', 'Node.js', 'SQL', 'Git/GitHub'],
    'Infrastructure & Tools': ['Backend Server Management', 'Domain & DNS Setup', 'REST APIs', 'Windows'],
    'Editorial & Consulting': ['Technical Writing', 'Academic Research', 'APA 7th Edition', 'Curriculum Design', 'Quality Assurance'],
  },
};