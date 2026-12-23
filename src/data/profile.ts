import type { StarTypeId } from '@/components/starTypes';

export type SkillCategoryId =
  | 'all'
  | 'languages'
  | 'architecture'
  | 'databases'
  | 'cloud'
  | 'tooling';

export type ProjectCategory = 'Full Stack' | 'Backend' | 'Enterprise';

export interface StatItem {
  id: string;
  value: number;
  decimals: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface ExperienceHighlight {
  text: string;
  metric: string;
}

export interface ExperienceItem {
  id: string;
  commitHash: string;
  branch: string;
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: ExperienceHighlight[];
  skills: string[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sub: string;
}

export interface ProjectArchitecture {
  caption: string;
  nodes: ArchitectureNode[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured: boolean;
  summary: string;
  tech: string[];
  problem: string;
  solution: string;
  impact: string;
  links: {
    github: string | null;
    demo: string | null;
    todo: string;
  };
  architecture: ProjectArchitecture | null;
}

export interface SkillElement {
  id: string;
  name: string;
  star?: StarTypeId;
  links?: string[];
  x?: number;
  y?: number;
  constellation?: boolean;
  constellationLabel?: string;
  number?: number;
  symbol?: string;
  category?: Exclude<SkillCategoryId, 'all'>;
  groupLabel?: string;
  note?: string;
  experienceIds?: string[];
  projectIds?: string[];
}

export interface AboutChapter {
  chapter: string;
  eyebrow: string;
  title: string;
  body: string;
  meta: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  title: string;
  headlineSubtitle: string;
  yearsExperience: string;
  location: string;
  roles: string[];
  summary: string;
  bootLogs: string[];
  links: {
    linkedin: string;
    github: string;
    instagram: string;
    email: string;
    facebook: {
      url: string | null;
      todo: string;
    };
  };
  resume: {
    path: string;
    todo: string;
  };
  stats: StatItem[];
  education: {
    institution: string;
    location: string;
    degree: string;
    period: string;
    commitHash: string;
  };
  achievements: {
    id: string;
    title: string;
    description: string;
  }[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skillCategories: { id: SkillCategoryId; label: string }[];
  skills: SkillElement[];
  aboutChapters: AboutChapter[];
}

const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');

export const PROFILE: ProfileData = {
  name: 'Parichay Gupta',
  initials: 'PG',
  title: 'Full Stack Engineer / SDE',
  headlineSubtitle: 'Java | Spring Boot | React | AWS | Problem solving',
  yearsExperience: '6',
  location: 'Indore, Madhya Pradesh (Alumnus)',
  roles: [
    'Full Stack Engineer / SDE',
    'Senior Backend Developer',
    'Java & Spring Boot Architect',
    'Microservices & React Engineer',
  ],
  summary:
    'Full Stack Software Development Engineer with 6 years of professional experience specializing in the Java ecosystem (Java 8/11/17), Spring Boot, and Microservices. Proven track record in solving complex concurrency challenges, building resilient event-driven architectures (Kafka, Redis, AWS, NoSQL), and leveraging AI/LLM workflows backed by 480+ solved DSA problems.',
  bootLogs: [
    '  .   ____          _            __ _ _',
    " /\\\\ / ___'_ __ _ _(_)_ __  __ _ \\ \\ \\ \\",
    "( ( )\\___ | '_ | '_| | '_ \\/ _` | \\ \\ \\ \\",
    ' \\\\/  ___)| |_)| | | | | | | (_| |  ) ) ) )',
    "  '  |____| .__|_| |_|_| |_|\\__, | / / / /",
    ' =========|_|==============|___/=/_/_/_/',
    ' :: Spring Portfolio Boot ::      (v4.2.1)',
    '[INFO] Starting PortfolioApplication on Java 21 / Next.js 15 + TS',
    '[INFO] Loading profile.ts -> KPMG Consultant & Cognizant SDE',
    '[INFO] Initializing Kafka, Redis & Microservices constellation...',
    '[INFO] Mounting ViewTransitions & CommandPalette (Ctrl+K)',
    '[INFO] Started Parichay Gupta in 1.4s',
  ],
  links: {
    linkedin: 'https://www.linkedin.com/in/parichay-gupta/',
    github: 'https://github.com/parichaygupta/',
    instagram: 'https://www.instagram.com/parichay.gupta/',
    email: 'parichaygupta93@gmail.com',
    facebook: {
      url: null,
      todo: 'TODO: Add Facebook profile URL',
    },
  },
  resume: {
    path: `${BASE_PATH}/resume.pdf`,
    todo: 'TODO: Add your public resume copy at public/resume.pdf (without phone/home address)',
  },
  stats: [
    {
      id: 'exp',
      value: 6,
      decimals: 0,
      suffix: '',
      label: 'Years Experience',
      detail: 'KPMG & Cognizant',
    },
    {
      id: 'dau',
      value: 100,
      decimals: 0,
      suffix: 'k+',
      label: 'Daily Active Users',
      detail: 'Core Java / Spring Boot APIs',
    },
    {
      id: 'dsa',
      value: 480,
      decimals: 0,
      suffix: '+',
      label: 'DSA Problems Solved',
      detail: '599-day streak on Scaler',
    },
    {
      id: 'coverage',
      value: 80,
      decimals: 0,
      suffix: '%+',
      label: 'Test Coverage',
      detail: 'JUnit5, Mockito & perf tests',
    },
  ],
  education: {
    institution: 'Shri Vaishnav Vidyapeeth Vishwavidyalaya',
    location: 'Indore, Madhya Pradesh',
    degree: 'BTech in Computer and communication Engineering',
    period: 'July 2016 – May 2020',
    commitHash: 'b7e2016',
  },
  achievements: [
    {
      id: 'scaler-dsa',
      title: '480+ DSA Problems & 599-Day Scaler Streak',
      description:
        'Achieved a milestone of consistently solving over 480+ Data Structures and Algorithms (DSA) problems, maintaining a streak of 599 days on Scaler, demonstrating discipline in mastering problem-solving and system design fundamentals.',
    },
  ],
  experience: [
    {
      id: 'kpmg',
      commitHash: 'a94f24c',
      branch: 'HEAD -> main',
      company: 'KPMG Assurance and Consulting Services LLP',
      role: 'Consultant',
      period: 'May 2024 – Present',
      summary:
        'Leading full-stack financial reporting systems, security vault hardening, SSO persistence, workflow modularization, and intraday regulatory production stability.',
      highlights: [
        {
          text: 'Led development and integration of a scalable full-stack reporting solution, covering backend, database architecture, and frontend to support complex calculations and deliver accurate financial data insights.',
          metric: 'Full-Stack Architecture',
        },
        {
          text: 'Modularized workflows to enable independent execution and faster reruns, improving efficiency and saving 1 hour per cycle.',
          metric: '1 hr saved / cycle',
        },
        {
          text: 'Optimized Single Sign-On (SSO) session management to extend authentication persistence until process completion, reducing end-user session timeout errors by over 90%.',
          metric: '>90% fewer timeouts',
        },
        {
          text: 'Enhanced security by migrating hardcoded credentials to a security vault using Spring Boot and Spring Security, achieving 100% improvement in credential protection.',
          metric: '100% vault migration',
        },
        {
          text: 'Built a responsive React dashboard from the ground up, accelerating complex data workflows and reducing manual data entry errors.',
          metric: 'React Dashboard',
        },
        {
          text: 'Resolved 50+ production issues and rectified discrepancies for time-sensitive daily critical reports by debugging defects, writing shell scripts, and delivering API fixes within stringent intraday regulatory timelines.',
          metric: '50+ prod fixes',
        },
        {
          text: 'Accelerated development by 40% using GenAI-powered tools for API documentation and query handling.',
          metric: '+40% dev velocity',
        },
      ],
      skills: ['Java', 'Spring Boot', 'Spring Security', 'React', 'TypeScript', 'SQL', 'Shell Scripts', 'CI/CD', 'AI/LLM Tools'],
    },
    {
      id: 'cognizant',
      commitHash: '4c81d20',
      branch: 'origin/core-services',
      company: 'Cognizant Technology Solutions',
      role: 'Software Engineer',
      period: 'Dec 2020 – May 2024',
      summary:
        'Architected high-throughput Java & Spring Boot microservices, Kafka event-driven pipelines, Redis caching layers, and high-coverage test suites serving 100k+ daily active users.',
      highlights: [
        {
          text: 'Architected high-performing REST APIs using Java and Spring Boot for a core application successfully serving 100k+ daily active users.',
          metric: '100k+ DAU',
        },
        {
          text: 'Redesigned API hierarchy and data structures, resulting in a 30% enhancement in throughput and reducing average system latency to sub-200ms.',
          metric: '+30% throughput · <200ms',
        },
        {
          text: 'Implemented an event-driven architecture using Apache Kafka for seamless Pub-Sub communication between decoupled microservices, ensuring 0 message loss during peak traffic spikes.',
          metric: '0 message loss',
        },
        {
          text: 'Integrated Redis for distributed caching to optimize data retrieval speeds and reduce load on the primary relational database by up to 40%.',
          metric: '-40% primary DB load',
        },
        {
          text: 'Established organizational coding standards and best practices, streamlining cross-team collaboration, code maintainability, and feature onboarding time.',
          metric: 'Engineering Standards',
        },
        {
          text: 'Achieved 80%+ code coverage across multiple microservices using Mockito and JUnit5 (unit, integration, and performance testing), ensuring high reliability and resilience.',
          metric: '80%+ test coverage',
        },
      ],
      skills: ['Java', 'Spring Boot', 'Microservices', 'Apache Kafka', 'Redis', 'MySQL', 'REST APIs', 'JUnit5', 'Mockito', 'CI/CD'],
    },
  ],
  projects: [
    {
      id: 'social-media-app',
      title: 'Social Media Application',
      subtitle: 'Full Stack Dev',
      category: 'Full Stack',
      featured: true,
      summary:
        'Full-stack social platform built with Spring Boot, MongoDB, and React featuring real-time search, JWT-based security, and Low-Level Design for user-to-tweet relationships.',
      tech: ['Java', 'Spring Boot', 'MongoDB', 'React', 'JWT', 'System Design (LLD)'],
      problem:
        'Modeling complex many-to-many user-to-tweet social graph relationships while delivering responsive real-time search and stateless authenticated access.',
      solution:
        'Designed a dedicated Low-Level Design (LLD) and MongoDB document schema for user-to-tweet relationships, paired with Spring Boot REST services, JWT-based security, and a React frontend with real-time search.',
      impact:
        'Delivered end-to-end authenticated user workflows, real-time content discovery, and clean separation between social graph persistence and UI state.',
      links: {
        github: null,
        demo: null,
        todo: 'TODO: Add GitHub repository URL and Demo Video URL from resume',
      },
      architecture: {
        caption: 'Architecture derived from Social Media Application resume description',
        nodes: [
          { id: 'react', label: 'React Client', sub: 'Real-time Search UI' },
          { id: 'jwt', label: 'JWT Security Filter', sub: 'Stateless Auth' },
          { id: 'spring', label: 'Spring Boot API', sub: 'User & Tweet LLD' },
          { id: 'mongo', label: 'MongoDB', sub: 'User-to-Tweet Schema' },
        ],
      },
    },
    {
      id: 'movie-booking-app',
      title: 'Movie Booking Application',
      subtitle: 'Backend Dev',
      category: 'Backend',
      featured: true,
      summary:
        'Concurrency-safe ticket reservation backend preventing overlapping seat bookings alongside an interaction logging mechanism for rapid issue resolution.',
      tech: ['Java', 'Spring Boot', 'Concurrency', 'System Design (LLD)', 'Logging'],
      problem:
        'Concurrent users attempting to book the same seats simultaneously risk double-booking and inconsistent reservation state, while opaque failures slow debugging.',
      solution:
        'Implemented concurrency management techniques to coordinate simultaneous booking requests without overlapping reservations, and integrated an interaction logging mechanism to track and analyze user actions.',
      impact:
        'Eliminated overlapping seat reservations under concurrent booking attempts and enabled rapid issue resolution and continuous service improvement via structured interaction logs.',
      links: {
        github: null,
        demo: null,
        todo: 'TODO: Add GitHub repository URL and specify database engine used',
      },
      architecture: null,
    },
    {
      id: 'financial-reporting-platform',
      title: 'Financial Regulatory Reporting Solution',
      subtitle: 'Enterprise System · KPMG',
      category: 'Enterprise',
      featured: true,
      summary:
        'Full-stack financial calculation and regulatory reporting suite featuring modularized workflows, SSO session persistence, vault-backed Spring Security, and a custom React dashboard.',
      tech: ['Java', 'Spring Boot', 'Spring Security', 'React', 'SQL', 'Shell Scripts', 'CI/CD'],
      problem:
        'Monolithic reporting cycles, end-user SSO session timeouts during long processes, hardcoded credentials, and stringent intraday regulatory deadlines.',
      solution:
        'Architected a full-stack reporting solution (React dashboard, Spring Boot backend, database schema), modularized workflows for independent reruns, migrated credentials to a Spring Security vault, and extended SSO persistence until process completion.',
      impact:
        'Saved 1 hour per cycle, cut SSO timeout errors by >90%, achieved 100% credential vault protection, resolved 50+ production defects, and accelerated delivery by 40% using GenAI tools.',
      links: {
        github: null,
        demo: null,
        todo: 'Proprietary enterprise work at KPMG (no public repo)',
      },
      architecture: {
        caption: 'Architecture derived from KPMG Consultant experience on resume',
        nodes: [
          { id: 'react', label: 'React Dashboard', sub: 'Data Workflows' },
          { id: 'sso', label: 'SSO + Spring Security', sub: 'Vault & Session Persistence' },
          { id: 'engine', label: 'Modularized Engine', sub: 'Independent Reruns' },
          { id: 'db', label: 'Database & Reports', sub: 'Regulatory Delivery' },
        ],
      },
    },
    {
      id: 'event-driven-core-platform',
      title: 'High-Throughput Event-Driven Core',
      subtitle: 'Enterprise System · Cognizant',
      category: 'Enterprise',
      featured: false,
      summary:
        'Core microservices platform serving 100k+ daily active users with sub-200ms latency, Apache Kafka zero-loss Pub-Sub messaging, Redis caching, and 80%+ test coverage.',
      tech: ['Java', 'Spring Boot', 'Microservices', 'Apache Kafka', 'Redis', 'MySQL', 'JUnit5', 'Mockito'],
      problem:
        'Primary relational database bottlenecks, elevated latency, and peak traffic spikes threatening message integrity across coupled services for 100k+ daily users.',
      solution:
        'Redesigned API hierarchy and data structures, introduced Redis distributed caching, decoupled microservices via Apache Kafka Pub-Sub, and enforced 80%+ JUnit5/Mockito test coverage.',
      impact:
        'Served 100k+ DAU with +30% throughput, sub-200ms average latency, -40% primary DB load, and 0 message loss during peak traffic spikes.',
      links: {
        github: null,
        demo: null,
        todo: 'Proprietary enterprise work at Cognizant (no public repo)',
      },
      architecture: {
        caption: 'Architecture derived from Cognizant Software Engineer experience on resume',
        nodes: [
          { id: 'api', label: 'Spring Boot REST APIs', sub: '100k+ DAU · <200ms' },
          { id: 'redis', label: 'Redis Cluster', sub: '-40% DB Load' },
          { id: 'kafka', label: 'Apache Kafka', sub: '0 Message Loss Pub-Sub' },
          { id: 'mysql', label: 'MySQL + Microservices', sub: '80%+ Test Coverage' },
        ],
      },
    },
  ],
  skillCategories: [
    { id: 'all', label: 'All Elements' },
    { id: 'languages', label: 'Languages & Frameworks' },
    { id: 'architecture', label: 'Architecture & Core' },
    { id: 'databases', label: 'Databases & Caching' },
    { id: 'cloud', label: 'Messaging & Cloud' },
    { id: 'tooling', label: 'DevOps, Testing & AI' },
  ],
  /*
   * UNIFIED SKILLS LIST (used by both Hero SkillConstellation & /skills Periodic Table):
   * - Add or delete an entry here and both views + connection lines update automatically.
   * - Omit x/y to auto-place on an open orbital slot; omit star to use the default ("solar-core").
   * - Star types: 'emerald-pulsar' | 'blue-giant' | 'nova' | 'solar-core' | 'red-supergiant' | 'white-dwarf' | 'binary-star' | 'quasar'
   * - Set constellation: false on secondary periodic-only skills to keep them out of the Hero Constellation.
   */
  skills: [
    {
      id: 'java',
      number: 1,
      symbol: 'Jv',
      name: 'Java (8/11/17)',
      constellationLabel: 'Java 8/11/17',
      star: 'solar-core',
      x: 50,
      y: 20,
      links: ['spring', 'concurrency', 'dsa'],
      category: 'languages',
      groupLabel: 'Languages & Frameworks',
      note: 'Core backend language across 6 years of production microservices and DSA.',
      experienceIds: ['kpmg', 'cognizant'],
      projectIds: ['social-media-app', 'movie-booking-app', 'financial-reporting-platform', 'event-driven-core-platform'],
    },
    {
      id: 'spring',
      number: 2,
      symbol: 'Sb',
      name: 'Spring Boot',
      star: 'solar-core',
      x: 25,
      y: 36,
      links: ['java', 'kafka', 'redis', 'security', 'mongo'],
      category: 'languages',
      groupLabel: 'Languages & Frameworks',
      note: 'Primary framework for high-throughput REST APIs, security vaults, and microservices.',
      experienceIds: ['kpmg', 'cognizant'],
      projectIds: ['social-media-app', 'movie-booking-app', 'financial-reporting-platform', 'event-driven-core-platform'],
    },
    {
      id: 'react',
      number: 3,
      symbol: 'Rc',
      name: 'React',
      constellationLabel: 'React + TS',
      star: 'nova',
      x: 78,
      y: 34,
      links: ['spring', 'security'],
      category: 'languages',
      groupLabel: 'Languages & Frameworks',
      note: 'Built responsive dashboards from the ground up and full-stack social web interfaces.',
      experienceIds: ['kpmg'],
      projectIds: ['social-media-app', 'financial-reporting-platform'],
    },
    {
      id: 'typescript',
      number: 4,
      symbol: 'Ts',
      name: 'TypeScript',
      star: 'nova',
      links: ['react'],
      constellation: false,
      category: 'languages',
      groupLabel: 'Languages & Frameworks',
      note: 'Typed frontend engineering for maintainable React workflows.',
      experienceIds: ['kpmg'],
      projectIds: ['financial-reporting-platform'],
    },
    {
      id: 'sql',
      number: 5,
      symbol: 'Sq',
      name: 'SQL',
      star: 'white-dwarf',
      links: ['mysql'],
      constellation: false,
      category: 'languages',
      groupLabel: 'Languages & Frameworks',
      note: 'Query optimization, relational schema architecture, and financial data insights.',
      experienceIds: ['kpmg', 'cognizant'],
      projectIds: ['financial-reporting-platform', 'event-driven-core-platform'],
    },
    {
      id: 'microservices',
      number: 6,
      symbol: 'Ms',
      name: 'Microservices',
      star: 'solar-core',
      links: ['spring', 'kafka'],
      constellation: false,
      category: 'architecture',
      groupLabel: 'Architecture & Core',
      note: 'Decoupled service boundaries serving 100k+ daily active users.',
      experienceIds: ['kpmg', 'cognizant'],
      projectIds: ['event-driven-core-platform', 'financial-reporting-platform'],
    },
    {
      id: 'system-design',
      number: 7,
      symbol: 'Sd',
      name: 'System Design (LLD/HLD)',
      star: 'quasar',
      links: ['java', 'spring'],
      constellation: false,
      category: 'architecture',
      groupLabel: 'Architecture & Core',
      note: 'API hierarchy redesign (+30% throughput) and user-to-tweet schema LLD.',
      experienceIds: ['kpmg', 'cognizant'],
      projectIds: ['social-media-app', 'movie-booking-app', 'event-driven-core-platform'],
    },
    {
      id: 'concurrency',
      number: 8,
      symbol: 'Cc',
      name: 'Concurrency',
      constellationLabel: 'Concurrency / LLD',
      star: 'binary-star',
      x: 14,
      y: 18,
      links: ['java', 'dsa'],
      category: 'architecture',
      groupLabel: 'Architecture & Core',
      note: 'Thread-safe reservation locking and non-overlapping booking guarantees.',
      experienceIds: ['cognizant'],
      projectIds: ['movie-booking-app', 'event-driven-core-platform'],
    },
    {
      id: 'distributed-systems',
      number: 9,
      symbol: 'Ds',
      name: 'Distributed Systems',
      star: 'blue-giant',
      links: ['kafka', 'redis'],
      constellation: false,
      category: 'architecture',
      groupLabel: 'Architecture & Core',
      note: 'Event-driven Pub-Sub, distributed caching, and fault-tolerant execution.',
      experienceIds: ['cognizant'],
      projectIds: ['event-driven-core-platform'],
    },
    {
      id: 'rest-apis',
      number: 10,
      symbol: 'Ra',
      name: 'REST APIs',
      star: 'solar-core',
      links: ['spring'],
      constellation: false,
      category: 'architecture',
      groupLabel: 'Architecture & Core',
      note: 'Sub-200ms API design and stable production defect fixes.',
      experienceIds: ['kpmg', 'cognizant'],
      projectIds: ['social-media-app', 'financial-reporting-platform', 'event-driven-core-platform'],
    },
    {
      id: 'design-patterns',
      number: 11,
      symbol: 'Dp',
      name: 'Design Patterns',
      star: 'binary-star',
      links: ['java'],
      constellation: false,
      category: 'architecture',
      groupLabel: 'Architecture & Core',
      note: 'Modularized workflows and reusable organizational coding standards.',
      experienceIds: ['kpmg', 'cognizant'],
      projectIds: ['financial-reporting-platform', 'movie-booking-app'],
    },
    {
      id: 'oops',
      number: 12,
      symbol: 'Oo',
      name: 'OOPS',
      star: 'white-dwarf',
      links: ['java'],
      constellation: false,
      category: 'architecture',
      groupLabel: 'Architecture & Core',
      note: 'Clean domain modeling across Java backend services.',
      experienceIds: ['kpmg', 'cognizant'],
      projectIds: ['social-media-app', 'movie-booking-app'],
    },
    {
      id: 'dsa',
      number: 13,
      symbol: 'Da',
      name: 'DSA (480+ Solved)',
      constellationLabel: '480+ DSA',
      star: 'quasar',
      x: 84,
      y: 14,
      links: ['java', 'concurrency'],
      category: 'architecture',
      groupLabel: 'Architecture & Core',
      note: '480+ solved problems and 599-day streak on Scaler; applied to data structure tuning.',
      experienceIds: ['cognizant'],
      projectIds: ['event-driven-core-platform'],
    },
    {
      id: 'mysql',
      number: 14,
      symbol: 'My',
      name: 'MySQL',
      star: 'white-dwarf',
      x: 60,
      y: 82,
      links: ['redis'],
      category: 'databases',
      groupLabel: 'Databases & Caching',
      note: 'Primary relational database backed by Redis read/load offloading.',
      experienceIds: ['kpmg', 'cognizant'],
      projectIds: ['event-driven-core-platform', 'financial-reporting-platform'],
    },
    {
      id: 'mongo',
      number: 15,
      symbol: 'Mg',
      name: 'MongoDB',
      star: 'emerald-pulsar',
      x: 35,
      y: 80,
      links: ['spring', 'aws'],
      category: 'databases',
      groupLabel: 'Databases & Caching',
      note: 'NoSQL document modeling for complex user-to-tweet relationships.',
      experienceIds: ['kpmg'],
      projectIds: ['social-media-app'],
    },
    {
      id: 'dynamodb',
      number: 16,
      symbol: 'Dy',
      name: 'DynamoDB',
      star: 'white-dwarf',
      links: ['aws'],
      constellation: false,
      category: 'databases',
      groupLabel: 'Databases & Caching',
      note: 'Cloud NoSQL proficiency within AWS distributed architectures.',
      experienceIds: ['cognizant'],
      projectIds: [],
    },
    {
      id: 'redis',
      number: 17,
      symbol: 'Rd',
      name: 'Redis',
      constellationLabel: 'Redis Cache',
      star: 'emerald-pulsar',
      x: 48,
      y: 54,
      links: ['spring', 'mysql', 'aws'],
      category: 'databases',
      groupLabel: 'Databases & Caching',
      note: 'Distributed caching reducing primary relational DB load by up to 40%.',
      experienceIds: ['cognizant'],
      projectIds: ['event-driven-core-platform'],
    },
    {
      id: 'distributed-caching',
      number: 18,
      symbol: 'Dc',
      name: 'Distributed Caching',
      star: 'emerald-pulsar',
      links: ['redis'],
      constellation: false,
      category: 'databases',
      groupLabel: 'Databases & Caching',
      note: 'Latency optimization to sub-200ms across high-traffic endpoints.',
      experienceIds: ['cognizant'],
      projectIds: ['event-driven-core-platform'],
    },
    {
      id: 'kafka',
      number: 19,
      symbol: 'Kf',
      name: 'Apache Kafka',
      star: 'blue-giant',
      x: 18,
      y: 66,
      links: ['spring', 'aws', 'docker'],
      category: 'cloud',
      groupLabel: 'Messaging & Cloud',
      note: 'Event-driven Pub-Sub communication with 0 message loss during peak spikes.',
      experienceIds: ['cognizant'],
      projectIds: ['event-driven-core-platform'],
    },
    {
      id: 'aws',
      number: 20,
      symbol: 'Aw',
      name: 'AWS',
      constellationLabel: 'AWS Cloud',
      star: 'blue-giant',
      x: 74,
      y: 68,
      links: ['kafka', 'redis', 'docker', 'mongo'],
      category: 'cloud',
      groupLabel: 'Messaging & Cloud',
      note: 'Amazon Web Services cloud architecture for distributed backend workloads.',
      experienceIds: ['kpmg', 'cognizant'],
      projectIds: ['event-driven-core-platform'],
    },
    {
      id: 'docker',
      number: 21,
      symbol: 'Dk',
      name: 'Docker',
      constellationLabel: 'Docker / K8s',
      star: 'red-supergiant',
      x: 88,
      y: 52,
      links: ['aws', 'kafka'],
      category: 'cloud',
      groupLabel: 'Messaging & Cloud',
      note: 'Containerized service packaging and consistent environment builds.',
      experienceIds: ['kpmg', 'cognizant'],
      projectIds: [],
    },
    {
      id: 'kubernetes',
      number: 22,
      symbol: 'K8',
      name: 'Kubernetes',
      star: 'red-supergiant',
      links: ['docker'],
      constellation: false,
      category: 'cloud',
      groupLabel: 'Messaging & Cloud',
      note: 'Container orchestration for scalable microservice deployments.',
      experienceIds: ['cognizant'],
      projectIds: [],
    },
    {
      id: 'security',
      number: 23,
      symbol: 'Sc',
      name: 'Spring Security & SSO',
      constellationLabel: 'SSO & Security',
      star: 'binary-star',
      x: 54,
      y: 34,
      links: ['spring', 'react'],
      category: 'tooling',
      groupLabel: 'DevOps, Testing & AI',
      note: 'Security vault credential migration (100%) and >90% SSO timeout reduction.',
      experienceIds: ['kpmg'],
      projectIds: ['financial-reporting-platform'],
    },
    {
      id: 'jwt',
      number: 24,
      symbol: 'Jw',
      name: 'JWT',
      star: 'white-dwarf',
      links: ['security'],
      constellation: false,
      category: 'tooling',
      groupLabel: 'DevOps, Testing & AI',
      note: 'Stateless token authentication for full-stack applications.',
      experienceIds: ['kpmg'],
      projectIds: ['social-media-app'],
    },
    {
      id: 'git',
      number: 25,
      symbol: 'Gt',
      name: 'Git & GitHub',
      star: 'solar-core',
      links: ['java'],
      constellation: false,
      category: 'tooling',
      groupLabel: 'DevOps, Testing & AI',
      note: 'Version control, collaborative workflows, and code quality reviews.',
      experienceIds: ['kpmg', 'cognizant'],
      projectIds: ['social-media-app', 'movie-booking-app'],
    },
    {
      id: 'cicd',
      number: 26,
      symbol: 'Ci',
      name: 'CI/CD',
      star: 'nova',
      links: ['docker'],
      constellation: false,
      category: 'tooling',
      groupLabel: 'DevOps, Testing & AI',
      note: 'Automated pipelines eliminating 100% of manual environment management efforts.',
      experienceIds: ['kpmg', 'cognizant'],
      projectIds: ['financial-reporting-platform'],
    },
    {
      id: 'junit',
      number: 27,
      symbol: 'Ju',
      name: 'JUnit5 & Mockito',
      star: 'white-dwarf',
      links: ['java'],
      constellation: false,
      category: 'tooling',
      groupLabel: 'DevOps, Testing & AI',
      note: 'Unit, integration, and performance testing achieving 80%+ microservice coverage.',
      experienceIds: ['cognizant'],
      projectIds: ['event-driven-core-platform'],
    },
    {
      id: 'postman',
      number: 28,
      symbol: 'Pm',
      name: 'Postman',
      star: 'nova',
      links: ['spring'],
      constellation: false,
      category: 'tooling',
      groupLabel: 'DevOps, Testing & AI',
      note: 'API contract verification and regression debugging.',
      experienceIds: ['kpmg', 'cognizant'],
      projectIds: ['social-media-app', 'movie-booking-app'],
    },
    {
      id: 'shell',
      number: 29,
      symbol: 'Sh',
      name: 'Shell Scripts',
      star: 'quasar',
      links: ['docker'],
      constellation: false,
      category: 'tooling',
      groupLabel: 'DevOps, Testing & AI',
      note: 'Operational automation and resolving 50+ critical production defects.',
      experienceIds: ['kpmg'],
      projectIds: ['financial-reporting-platform'],
    },
    {
      id: 'ai',
      number: 30,
      symbol: 'Ai',
      name: 'AI/LLM Tools',
      star: 'quasar',
      links: ['react'],
      constellation: false,
      category: 'tooling',
      groupLabel: 'DevOps, Testing & AI',
      note: 'GitHub Copilot, Antigravity & Codex; +40% faster API docs and query handling.',
      experienceIds: ['kpmg'],
      projectIds: ['financial-reporting-platform'],
    },
  ],
  aboutChapters: [
    {
      chapter: '01',
      eyebrow: 'Foundations · 2016 – 2020',
      title: 'Computer & Communication Engineering in Indore',
      body: 'Completed a Bachelor of Technology in Computer and communication Engineering at Shri Vaishnav Vidyapeeth Vishwavidyalaya in Indore, Madhya Pradesh. Built core engineering fundamentals in object-oriented design, data structures, databases, and systems thinking.',
      meta: 'Shri Vaishnav Vidyapeeth Vishwavidyalaya · BTech',
    },
    {
      chapter: '02',
      eyebrow: 'Distributed Scale · Dec 2020 – May 2024',
      title: 'Engineering High-Throughput Systems at Cognizant',
      body: 'Joined Cognizant Technology Solutions as a Software Engineer, architecting Java and Spring Boot REST APIs for a core platform serving over 100k+ daily active users. Redesigned API hierarchies for +30% throughput and sub-200ms latency, wired Apache Kafka Pub-Sub with zero message loss during peak traffic, cut relational database load up to 40% using Redis distributed caching, and established 80%+ JUnit5/Mockito coverage standards.',
      meta: '100k+ DAU · Kafka · Redis · Sub-200ms',
    },
    {
      chapter: '03',
      eyebrow: 'Full-Stack & Security Ownership · May 2024 – Present',
      title: 'Delivering Critical Reporting Systems at KPMG',
      body: 'At KPMG Assurance and Consulting Services LLP as a Consultant, took end-to-end ownership across React, Spring Boot, and database architecture for financial and regulatory reporting. Modularized workflows to save 1 hour per cycle, extended SSO session persistence to eliminate >90% of timeout errors, migrated hardcoded credentials into a Spring Security vault, resolved 50+ production defects under strict intraday timelines, and accelerated delivery by 40% with GenAI tooling.',
      meta: 'KPMG Consultant · React + Spring Security · Intraday SLA',
    },
    {
      chapter: '04',
      eyebrow: 'Craft & Consistency',
      title: '480+ DSA Problems & a 599-Day Scaler Streak',
      body: 'Sustained a 599-day problem-solving streak on Scaler while solving 480+ Data Structures and Algorithms challenges—pairing daily algorithmic rigor with practical system design (LLD/HLD) and concurrency engineering.',
      meta: '480+ Problems · 599-Day Streak · Scaler',
    },
  ],
};
