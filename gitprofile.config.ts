// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'isaacpua',
  },
  name: 'Isaac Pua',
  base: '/',
  projects: {
    github: {
      display: true,
      header: 'Github Projects',
      mode: 'automatic',
      automatic: {
        sortBy: 'updated',
        limit: 8,
        exclude: {
          forks: true,
          projects: [],
        },
      },
      manual: {
        projects: [],
      },
    },
    external: {
      header: 'My Projects',
      projects: [
        {
          title: 'Cloud-Native Agricultural Tariff Analysis Platform',
          description:
            'Python/Java microservices on AWS integrating MCP and agentic AI for automated data enrichment. IaC and CI/CD using Terraform + GitHub Actions for reproducible, zero-downtime deployments.',
          imageUrl: '',
          link: 'https://github.com/isaacpua/CS203-G5T1-AY2025T1',
        },
        {
          title: 'SMU Live Class Participation Telegram Bot',
          description:
            'Telegram bot used by 100+ students for real-time class participation tracking, with an admin verification workflow using Google Sheets API and reliable concurrent request handling.',
          imageUrl: '',
          link: 'https://github.com/isaacpua/class-participation-bot',
        },
        {
          title: 'Floristry & Creative Portfolio Website',
          description:
            'Portfolio site for a home-based florist hobby built with modular TypeScript/React UI components, hosted on GitHub Pages.',
          imageUrl: '',
          link: 'https://www.thepennflowers.com/',
        },
      ],
    },
  },
  seo: {
    title: 'Isaac Pua · Software Engineer',
    description:
      'Isaac Pua: Computer Science at SMU, software engineer building AI agents. Incoming Software Engineer Intern at Dell Technologies.',
    imageURL: 'https://isaacpua.com/IsaacPic.jpeg',
  },
  social: {
    linkedin: 'isaacpua',
    x: '',
    mastodon: '',
    researchGate: '',
    facebook: '',
    instagram: '',
    reddit: '',
    threads: '',
    youtube: '',
    udemy: '',
    dribbble: '',
    behance: '',
    medium: '',
    dev: '',
    stackoverflow: '',
    discord: '',
    telegram: '',
    website: '',
    leetcode: 'isaacpua',
    phone: '',
    email: '',
  },
  // resume: {
  //   fileUrl: '', // Uncomment and add a hosted PDF link to enable the Download Resume button
  // },
  resume: {
    fileUrl: '/resume/IsaacPua_Resume.pdf',
  },
  skills: [
    'Python',
    'JavaScript',
    'TypeScript',
    'Java',
    'C',
    'SQL',
    'React',
    'Flask',
    'FastAPI',
    'Vite',
    'LangChain/LangGraph',
    'Socket.IO',
    'PostgreSQL',
    'Redis',
    'Docker',
    'AWS',
    'Azure',
    'Git',
    'CI/CD',
    'REST APIs',
  ],
  experiences: [
    {
      company: 'Home Team Science and Technology Agency (HTX)',
      position: 'Software Engineering Intern',
      from: 'March 2026',
      to: 'Present',
      companyLink: 'https://www.htx.gov.sg',
    },
    {
      company: 'Ministry of Home Affairs (MHA)',
      position: 'AI Full Stack Developer Intern',
      from: 'May 2025',
      to: 'August 2025',
      companyLink: 'https://www.mha.gov.sg',
    },
    {
      company: 'Oversea-Chinese Banking Corporation (OCBC Bank)',
      position: 'Group Finance UAT Project Management Intern',
      from: 'November 2023',
      to: 'July 2024',
      companyLink: 'https://www.ocbc.com',
    },
  ],
  certifications: [
    {
      name: 'SAP Cloud Accelerated Learning Experience Hackathon 2025',
      body: '1st Place',
      year: '2025',
      link: '',
    },
    {
      name: 'UBS Global Coding Challenge – Singapore Edition',
      body: '2nd Place',
      year: '2025',
      link: '',
    },
  ],
  educations: [
    {
      institution: 'Singapore Management University (SMU)',
      degree: 'Bachelor of Science (Computer Science)',
      from: '2024',
      to: '2028',
    },
  ],
  // publications: [],  // No publications — section hidden
  // blog: {},          // No blog — section hidden
  blog: {
    source: 'dev',
    username: '', // Empty disables the blog section
    limit: 2,
  },
  googleAnalytics: {
    id: '',
  },
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'lofi',
    disableSwitch: false,
    respectPrefersColorScheme: false,
    displayAvatarRing: true,
    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'dim',
      'nord',
      'sunset',
      'caramellatte',
      'abyss',
      'silk',
      'procyon',
    ],
  },

  // footer: `Made with GitProfile`, // disabled

  enablePWA: true,
};

export default CONFIG;
