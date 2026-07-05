export type Project = {
  title: string;
  src: string;
  url: string;
  description: string;
  tech: string[];
  priority?: number;
};

export const projects: Project[] = [
  {
    title: 'Football Talent Discovery Platform',
    src: '/images/project17.png',
    url: '#',
    description:
      'Designed a football scouting platform architecture with a monolith core, AI and notification services, PostgreSQL schemas, Redis/BullMQ jobs, moderation workflows, messaging, and scalable media processing.',
    tech: ['NestJS', 'PostgreSQL', 'Redis', 'BullMQ', 'Microservices', 'System Design'],
    priority: 1,
  },
  {
    title: 'Clipie',
    src: '/images/project15.png',
    url: 'https://github.com/clipiexyz',
    description:
      'Created a social media platform using Next.js and Node.js, powered by GraphQL for optimized data delivery and structured with OOP principles for modularity and maintainability.',
    tech: ['Next.js', 'Node.js', 'GraphQL', 'PostgreSQL', 'OOP'],
    priority: 2,
  },
  {
    title: 'iChat',
    src: '/images/project10.png',
    url: 'https://github.com/Ahmed3656/iChat',
    description:
      'Real-time chat application built with the MERN stack, using WebSocket messaging and custom RESTful APIs for data management.',
    tech: ['MERN', 'WebSocket', 'REST API'],
    priority: 2,
  },
  {
    title: 'Portfolio',
    src: '/images/project11.png',
    url: 'https://github.com/Ahmed3656/Portfolio',
    description:
      'Personal portfolio built with Next.js, TypeScript, and Tailwind CSS, showcasing projects with responsive UI patterns and animated sections.',
    tech: ['Next.js', 'TypeScript', 'Tailwind'],
    priority: 2,
  },
  {
    title: 'Primecraft',
    src: '/images/project16.png',
    url: 'https://www.npmjs.com/package/primecraft',
    description:
      'An open-source npm package in TypeScript for generating large, cryptographically strong primes with probabilistic primality testing, safe prime support, and RSA-compatible outputs.',
    tech: ['TypeScript', 'Node.js', 'npm', 'Cryptography', 'Parallelism', 'Prime Generation'],
    priority: 1,
  },
  {
    title: 'Word Frequency Counter',
    src: '/images/project13.png',
    url: '#',
    description:
      'Built a C++ tool leveraging hash maps for efficient word counting, trie data structures for autocomplete, and a Qt GUI for real-time interaction.',
    tech: ['C++', 'Qt', 'Data Structures', 'Desktop Application'],
    priority: 2,
  },
  {
    title: 'FOS',
    src: '/images/project14.png',
    url: 'https://github.com/Ahmedd-Wahdan/OS',
    description:
      'Contributed to a UNIX-like operating system in C, implementing memory management, system calls, page fault handling, and concurrency mechanisms. Ranked 3rd among 140+ teams.',
    tech: ['C', 'Unix', 'System Programming', 'Concurrency', 'Fault Handling'],
    priority: 1,
  },
  {
    title: 'Chill Chronicles',
    src: '/images/project9.png',
    url: 'https://github.com/Ahmed3656/Chill-chronicles',
    description:
      'Full CRUD blog site developed using the MERN stack, including user authentication, custom REST APIs, profile editing, and responsive front-end design.',
    tech: ['MERN', 'Authentication', 'REST API'],
    priority: 2,
  },
  {
    title: 'Facebook Management System',
    src: '/images/project12.png',
    url: 'https://github.com/titoo04/FB-project',
    description:
      'Designed and implemented a Java social media management system using OOP principles and modular architecture.',
    tech: ['Java', 'OOP', 'System Design'],
    priority: 2,
  },
  {
    title: 'Map Routing',
    src: '/images/project3.png',
    url: 'https://github.com/Ahmedd-Wahdan/Map_routing',
    description:
      'Developed a C# Windows Forms application using .NET, integrating A* and super nodes for efficient pathfinding with interactive map visualization. Ranked 1st overall.',
    tech: ['C#', '.NET', 'WinForms', 'Data Structures'],
    priority: 1,
  },
  {
    title: 'Gemini Clone',
    src: '/images/project8.png',
    url: 'https://gemini-clone-blond.vercel.app/',
    description:
      "A React.js project inspired by Gemini, featuring AI-generated responses using Google's Gemini API with a clean HTML/CSS interaction style.",
    tech: ['React.js', 'AI Integration', 'CSS'],
    priority: 2,
  },
  {
    title: 'Laptop Zone',
    src: '/images/project7.png',
    url: 'https://laptop-zone-website.vercel.app/',
    description:
      'React-based e-commerce site leveraging Bootstrap for straightforward navigation and a user-friendly shopping interface.',
    tech: ['React.js', 'Bootstrap', 'E-commerce'],
    priority: 2,
  },
  {
    title: 'To Do List',
    src: '/images/project6.png',
    url: 'https://ahmed3656.github.io/To-Do-List/',
    description: 'React.js-powered to-do list focused on a simple productivity workflow.',
    tech: ['React.js'],
    priority: 2,
  },
  {
    title: 'Elite Kicks',
    src: '/images/project4.png',
    url: 'https://ahmed3656.github.io/EliteKicks/index.html',
    description:
      'JavaScript-based e-commerce platform crafted with Bootstrap, delivering intuitive navigation and a clean shopping experience.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    priority: 2,
  },
  {
    title: 'Tech Squad',
    src: '/images/project2.png',
    url: 'https://ahmed3656.github.io/Tech-Squad/',
    description:
      'Static website built with HTML5 and CSS3, featuring a clean layout and responsive design fundamentals.',
    tech: ['HTML', 'CSS', 'HTML5', 'CSS3'],
    priority: 2,
  },
  {
    title: 'Gamer Spot',
    src: '/images/project1.png',
    url: 'https://ahmed3656.github.io/Gamer-Spot/',
    description:
      'A simple gaming-themed landing page developed using HTML and CSS with clear structure and visual appeal.',
    tech: ['HTML', 'CSS'],
    priority: 2,
  },
];
