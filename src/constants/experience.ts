import { ExperienceItem } from '@/types';

export const experiences: ExperienceItem[] = [
  {
    id: 'guc',
    title: 'Teaching Assistant',
    company: 'German University in Cairo',
    team: 'Faculty of Media Engineering & Technology',
    location: 'Cairo, Egypt',
    start: 'Oct 2026',
    end: 'Present',
    current: true,
    summary:
      'Running tutorials and labs, preparing teaching material, grading coursework and exams, and supporting students during office hours.',
    highlights: [
      'Teach tutorials and labs every week',
      'Prepare course material, assignments and quizzes, and evaluate student work',
      'Hold office hours and help students debug both their code and their understanding',
    ],
    stack: ['Teaching', 'Mentoring', 'Course design'],
  },
  {
    id: 'blooms',
    title: 'Software Engineer, Backend & Infrastructure',
    company: 'Blooms Egypt',
    location: 'Cairo, Egypt',
    start: 'Feb 2026',
    end: 'Aug 2026',
    summary:
      "Designed and built the company's backend from scratch: architecture, data model, auth, integrations and deployment. It is still running in production.",
    highlights: [
      'Designed the full system architecture: application structure, environment configuration and a modular NestJS codebase',
      'Co-designed the relational schemas for core business flows, with a focus on data integrity and extensibility',
      'Owned authentication, authorization (RBAC), user management and business-critical logic',
      'Built newsletters, alerts and multi-channel notifications with Firebase, Google Workspace and Twilio',
      'Deployed and maintained production on Liquid Web Windows Servers, handling monitoring and debugging',
      'Cut average server load from ~5–7 to ~2.5–4.5 by removing redundant processes and improving resource use',
      'Built a lightweight observability layer to monitor the backend across multiple layers',
    ],
    stack: ['TypeScript', 'NestJS', 'TypeORM', 'SQL Server', 'Redis', 'BullMQ', 'PM2', 'Windows Server', 'Twilio'],
  },
  {
    id: 'ist',
    title: 'Software Developer Intern',
    company: 'IST Networks',
    location: 'Cairo, Egypt',
    start: 'Jul 2025',
    end: 'Aug 2025',
    summary:
      'Worked across the web and app development teams of a customer-experience technology company, on web, backend and IVR work.',
    highlights: [
      'Built web application modules with React and ASP.NET MVC inside a monorepo',
      'Developed backend services with Spring Boot and integrated Cisco Call Studio for IVR workflows',
      'Tested and validated APIs with Postman, working under both Agile and Waterfall processes',
    ],
    stack: ['React', 'ASP.NET MVC', 'Spring Boot', 'Java', 'Cisco Call Studio'],
  },
  {
    id: 'tawreed',
    title: 'Full-Stack Engineer Intern',
    company: 'T.E.C Tawreed',
    location: 'Cairo, Egypt',
    start: 'Sep 2024',
    end: 'Oct 2024',
    summary: 'Contributed features to a B2B e-procurement platform built with Next.js, Node.js and PostgreSQL.',
    highlights: [
      'Built frontend features, reusable components and validation flows with Next.js, TypeScript and Yup',
      'Applied OOP and SOLID principles across frontend components and backend classes',
      'Worked with TypeORM entities on PostgreSQL and kept the codebase clean with ESLint, Prettier and Husky',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'TypeORM'],
  },
];
