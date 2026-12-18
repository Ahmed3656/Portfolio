export type ProjectLink = {
  label: string;
  href: string;
};

export type FeaturedProject = {
  id: string;
  title: string;
  kind: string;
  summary: string;
  points: string[];
  tech: string[];
  links: ProjectLink[];
  image?: string;
  imageAlt?: string;
  badge?: string;
  code?: string;
};

export type ArchivedProject = {
  title: string;
  description: string;
  tech: string[];
  links: ProjectLink[];
};

export const flagship: FeaturedProject = {
  id: 'nxtpro',
  title: 'NxtPro',
  kind: 'Graduation project · Football talent discovery',
  summary:
    'A mobile platform that connects young football players with scouts and clubs across Egypt and Africa: profiles, video reels, events, messaging and AI-assisted scouting.',
  points: [
    'Designed the system architecture and the PostgreSQL schema for the social, scouting, messaging, moderation and events domains',
    'A NestJS monolith behind an API gateway handles users, profiles and posts, search, messaging and JWT auth',
    'Redis and BullMQ hand slow work to Python AI services for video analysis and scoring, and to a recommendation service for feed ranking; both write results back to PostgreSQL',
    'Cloudflare serves static assets and video, Firebase Cloud Messaging sends push notifications, and every service runs on Kubernetes',
  ],
  tech: [
    'NestJS',
    'PostgreSQL',
    'Redis',
    'BullMQ',
    'Python AI services',
    'Cloudflare',
    'Firebase',
    'Kubernetes',
    'React Native',
  ],
  links: [],
  image: '/images/project17.png',
  imageAlt: 'Four NxtPro app screens: home, a player profile, a video reel and the feed',
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'primecraft',
    title: 'Primecraft',
    kind: 'Open-source npm package',
    summary:
      'A TypeScript library for generating cryptographically strong primes, with Miller–Rabin testing, safe primes and RSA-compatible output.',
    points: [],
    tech: ['TypeScript', 'BigInt', 'Cryptography', 'npm'],
    links: [
      { label: 'npm', href: 'https://www.npmjs.com/package/primecraft' },
      { label: 'GitHub', href: 'https://github.com/Ahmed3656/primecraft' },
    ],
    code: `import { generateNormalPrime } from 'primecraft';

// a single 512-bit prime
const prime = await generateNormalPrime(512);`,
  },
  {
    id: 'fos',
    title: 'FOS',
    kind: 'Operating system in C',
    badge: '3rd of 140+ teams',
    summary:
      'Worked in a team to build a UNIX-like operating system in C: memory management, system calls, page-fault handling and concurrency primitives.',
    points: [],
    tech: ['C', 'Memory management', 'Concurrency'],
    links: [{ label: 'GitHub', href: 'https://github.com/Ahmedd-Wahdan/OS' }],
    image: '/images/project14.png',
    imageAlt: 'The FOS kernel booting in the Bochs emulator',
  },
  {
    id: 'map-routing',
    title: 'Map Routing',
    kind: 'Pathfinding engine',
    badge: '1st overall',
    summary:
      'A C# application that answers shortest-route queries on real road maps using A* and super nodes, with an interactive visualizer.',
    points: [],
    tech: ['C#', '.NET', 'A*', 'Graphs'],
    links: [{ label: 'GitHub', href: 'https://github.com/Ahmedd-Wahdan/Map_routing' }],
    image: '/images/project3.png',
    imageAlt: 'Map Routing visualizer showing a shortest path across a city road network',
  },
  {
    id: 'clipie',
    title: 'Clipie',
    kind: 'Social platform',
    summary:
      'A social media platform with a Next.js frontend and a Node.js GraphQL API on PostgreSQL, built so clients fetch only the data they need.',
    points: [],
    tech: ['Next.js', 'Node.js', 'GraphQL', 'PostgreSQL'],
    links: [{ label: 'GitHub', href: 'https://github.com/clipiexyz' }],
    image: '/images/project15.png',
    imageAlt: 'The Clipie discover feed',
  },
  {
    id: 'ichat',
    title: 'iChat',
    kind: 'Real-time chat',
    summary: 'A real-time chat application on the MERN stack, with WebSocket messaging and a custom REST API.',
    points: [],
    tech: ['React', 'Node.js', 'WebSockets', 'MongoDB'],
    links: [
      { label: 'Live', href: 'https://i-chat-rho.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/Ahmed3656/iChat' },
    ],
    image: '/images/project10.png',
    imageAlt: 'The iChat conversation screen',
  },
];

export const archivedProjects: ArchivedProject[] = [
  {
    title: 'Chill Chronicles',
    description: 'MERN blog with authentication, profiles and full CRUD',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    links: [
      { label: 'Live', href: 'https://chill-chronicles.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/Ahmed3656/Chill-chronicles' },
    ],
  },
  {
    title: 'Word Frequency Counter',
    description: 'Hash-map word counting and trie autocomplete with a Qt GUI',
    tech: ['C++', 'Qt'],
    links: [],
  },
  {
    title: 'Facebook Management System',
    description: 'Object-oriented social network management system',
    tech: ['Java', 'OOP'],
    links: [{ label: 'GitHub', href: 'https://github.com/titoo04/FB-project' }],
  },
  {
    title: 'Gemini Clone',
    description: "Chat interface on Google's Gemini API",
    tech: ['React', 'Gemini API'],
    links: [{ label: 'Live', href: 'https://gemini-clone-blond.vercel.app' }],
  },
  {
    title: 'Laptop Zone',
    description: 'React e-commerce storefront',
    tech: ['React', 'Bootstrap'],
    links: [{ label: 'Live', href: 'https://laptop-zone-website.vercel.app' }],
  },
  {
    title: 'This website',
    description: 'Next.js, TypeScript, Tailwind CSS and Framer Motion',
    tech: ['Next.js', 'TypeScript', 'Tailwind'],
    links: [{ label: 'GitHub', href: 'https://github.com/Ahmed3656/Portfolio' }],
  },
];
