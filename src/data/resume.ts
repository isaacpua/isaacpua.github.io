// Content from Isaac's master resume (IsaacResume/master/content.tex).
// Phone and email are left off the homepage on purpose; they're in the PDF.

export const profile = {
  name: 'Isaac Pua',
  fullName: 'Pua Jin Lit, Isaac',
  photo: '/IsaacPic.jpeg',
  headline: 'Software engineer building AI agents and the systems around them.',
  summary:
    'Computer Science at Singapore Management University (Class of 2028). Five internships across government, banking and startups, shipping agentic workflows, RAG pipelines and MCP servers to real users. Incoming Software Engineer Intern at Dell Technologies.',
  location: 'Singapore',
  resumeUrl: '/resume/',
  links: {
    github: 'https://github.com/isaacpua',
    linkedin: 'https://linkedin.com/in/isaacpua',
    leetcode: 'https://leetcode.com/isaacpua',
    luma: 'https://luma.com/user/isaacpua',
  },
};

export type Experience = {
  role: string;
  company: string;
  blurb?: string;
  dates: string;
  location: string;
  bullets: string[];
  upcoming?: boolean;
};

export const experience: Experience[] = [
  {
    role: 'Incoming Software Engineer Intern',
    company: 'Dell Technologies',
    dates: 'Jan 2027 – May 2027',
    location: 'Singapore',
    bullets: [],
    upcoming: true,
  },
  {
    role: 'Software Engineer Intern',
    company: 'Ethene Labs',
    blurb: 'Asia go-to-market partner for Web3 & AI companies',
    dates: 'Oct 2026 – Jan 2027',
    location: 'Singapore & Victoria, CA',
    bullets: [
      "Built AI-assisted enterprise workflows on Claude Teams for Boardwatch, the firm's financial-markets product",
      "Provided ad hoc engineering and website support for the firm's events, Convergence Summit and Finality Forum",
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Yureka (유레카)',
    blurb:
      'AI B2B EdTech startup incubated under Sungkyunkwan University (성균관대학교)',
    dates: 'Aug 2026 – Oct 2026',
    location: 'Seoul, KR & Victoria, CA',
    bullets: [
      'Shipped OpenAI scheduling recommendations on a college-admissions platform, lifting adoption 50% (100+ daily users)',
      "Built a Kubernetes CronJob that syncs exam schedules daily and matches them to each student's enrolled courses",
      'Built a MediaPipe focus supervisor that condenses each 1h video into 10s highlights, removing manual staff review',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Home Team Science and Technology Agency (HTX)',
    dates: 'Mar 2026 – Aug 2026',
    location: 'Singapore',
    bullets: [
      'Built document-intelligence, real-time video and agentic automation solutions, cutting manual effort 70% across 4 workflows',
      'Built multimodal (text, image, video) pipelines for document analysis and field extraction, saving 2hrs of review per case',
      'Designed MCP-enabled agentic workflows; automated 7 weekly AWS scraping jobs for a newsletter app with 200 daily users',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Ministry of Home Affairs (MHA)',
    dates: 'May 2025 – Aug 2025',
    location: 'Singapore',
    bullets: [
      'Built full-stack AI apps (React, Flask, Socket.IO) automating internal workflows, cutting manual effort 80% for 30 users',
      'Developed an MCP server to standardise AI tool interactions across 6 services, cutting integration overhead 30%',
      'Implemented RAG pipelines (PostgreSQL, Redis, Cosmos DB), raising AI workload throughput 50% (Locust-verified)',
    ],
  },
  {
    role: 'Project Management Intern',
    company: 'Oversea-Chinese Banking Corporation (OCBC Bank)',
    dates: 'Nov 2023 – Jul 2024',
    location: 'Singapore',
    bullets: [
      'Managed ERP UAT across 50+ test scripts in Jira, using data visualisation to surface blockers and cut post-release defects 20%',
    ],
  },
];

export type Project = {
  title: string;
  context: string;
  tech: string[];
  bullets: string[];
  links: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    title: 'AI-Agent Ready PayPal Store',
    context: 'PayPal Career Academy 2026',
    tech: ['OpenAI', 'TypeScript', 'PayPal Agent Toolkit', 'MCP'],
    bullets: [
      'AI storefront for my co-founded floristry business, with an OpenAI chat concierge that creates PayPal orders and captures payments via tool-calling, serving 100+ daily active users end-to-end through chat',
      'Replaced manual catalogue deploys with a YAML plan/apply script that syncs to PayPal, lifting conversion 60%',
    ],
    links: [
      { label: 'Code', url: 'https://github.com/thepennflowers/PayPal' },
      { label: 'thepennflowers.com', url: 'https://www.thepennflowers.com' },
    ],
  },
  {
    title: 'Virtual Meteorologist',
    context: 'AWS Bedrock AgentCore Workshop',
    tech: ['Terraform', 'AWS Bedrock AgentCore', 'Cognito', 'Lambda'],
    bullets: [
      'Turned a console-only workshop into a one-command, 40-resource Terraform stack (Cognito, Lambda, AgentCore, Amplify)',
      'Fixed 4 silent config bugs (invalid IAM actions, stale Cognito trust policy), making them impossible via Terraform',
    ],
    links: [
      {
        label: 'Code',
        url: 'https://github.com/SMUAIClub/AWSxSMUAIx.HACK-Building-AI-Agents-with-Amazon-Bedrock-Workshop',
      },
    ],
  },
];

export const achievements = [
  {
    place: '1st',
    title: 'UBS SMU-X CS301 IT Solution Architecture Award 2026',
    detail: "UBS's $5,000 award across a 200-student cohort",
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7463438532385071104/',
  },
  {
    place: '2nd',
    title: 'UBS Global Coding Challenge, Singapore Edition 2025',
    detail: '2nd of 35 teams in a 2-day algorithmic contest',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7389146906301743104/',
  },
  {
    place: '1st',
    title: 'SAP Cloud AI Learning Experience Hackathon 2025',
    detail: 'Best S/4HANA & BTP solution of 100 entrants',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7358025155538808833/',
  },
];

export const education = {
  school: 'Singapore Management University (SMU)',
  degree: 'Bachelor of Science (Computer Science)',
  dates: 'Aug 2024 – May 2028 (Expected)',
  coursework:
    'Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Computer Networks, Database Systems, System Design, Software Engineering',
  leadershipRole: 'Corporate Partnerships Director',
  leadershipOrg: 'SMU Artificial Intelligence Club',
  leadership:
    'building relationships with Singapore developer communities and Google, AWS, Microsoft, Meta, OpenAI, Anthropic, Alibaba, Tencent, Binance and more',
  leadershipUrl: 'https://www.linkedin.com/company/smuai',
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Languages',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'SQL', 'Swift'],
  },
  {
    group: 'AI-native engineering',
    items: [
      'Claude Code',
      'OpenAI Codex',
      'Google Antigravity',
      'Cursor',
      'GitHub Copilot',
      'MCP',
      'Agent skills',
      'LLMs',
      'Prompt engineering',
      'Context engineering',
      'Computer vision',
    ],
  },
  {
    group: 'Libraries & tools',
    items: [
      'React',
      'React Native',
      'Nuxt',
      'Spring',
      'PostgreSQL',
      'Redis',
      'Pandas',
      'Jupyter',
      'AWS',
      'Azure',
      'GCP',
      'Tencent Cloud',
      'Docker',
      'Kubernetes',
    ],
  },
  {
    group: 'Concepts & practices',
    items: [
      'Distributed systems',
      'Concurrency',
      'Microservices',
      'Cyber security',
      'TCP/IP, HTTP, DNS',
      'REST APIs',
      'CI/CD',
      'Unit testing',
      'Code review',
      'Agile/Scrum',
      'Linux',
    ],
  },
];
