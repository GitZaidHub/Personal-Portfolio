
import React from 'react';
import { Project, Skill, Experience } from './types';
import { Code2, Brain, MessageSquare, BookOpen, Globe, Github, Linkedin, Mail } from 'lucide-react';

export const PROJECTS: Project[] = [
  {
    id: 'mock-interview',
    title: 'Mock Interview AI',
    description: 'Smart assistant using OpenAI & Web Speech API for personalized interview prep.',
    tech: ['Next.js', 'Node.js', 'AI APIs', 'Web Speech API'],
    size: 'large',
    category: 'AI / Full Stack',
    github: 'https://github.com/GitZaidHub'
  },
  {
    id: 'real-time-chat',
    title: 'MERN Real-Time Chat',
    description: 'Instant messaging with Socket.io, JWT auth, and media sharing.',
    tech: ['MERN', 'Socket.io', 'JWT'],
    size: 'medium',
    category: 'Communication',
    link:'https://quicktalk-chatwebapp.onrender.com/',
    github: 'https://github.com/GitZaidHub'
  },
  {
    id: 'appify-blog',
    title: 'Appify Blog Platform',
    description: 'Multi-user blog system with email verification and secure CRUD.',
    tech: ['MongoDB', 'Express', 'React', 'Node'],
    size: 'small',
    category: 'Content Management',
    link:'https://writeblogvibe.netlify.app/',
    github: 'https://github.com/GitZaidHub'
  }
];

export const SKILLS: Skill[] = [
  { name: 'React.js', level: 'Expert', icon: '⚛️', subSkills: ['Hooks', 'Context API', 'Performance'] },
  { name: 'Next.js', level: 'Advanced', icon: '▲', subSkills: ['SSR', 'ISR', 'App Router'] },
  { name: 'Node.js', level: 'Advanced', icon: '🟢', subSkills: ['Express', 'Streams', 'Auth'] },
  { name: 'MongoDB', level: 'Advanced', icon: '🍃', subSkills: ['Aggregation', 'Indexing'] },
  { name: 'Tailwind CSS', level: 'Expert', icon: '🎨', subSkills: ['Responsive', 'Animations'] },
  { name: 'Gen AI', level: 'Learning', icon: '🤖', subSkills: ['OpenAI SDK', 'RAG', 'Prompt Eng'] }
];

export const EXPERIENCE: Experience[] = [
  {
    role: 'Software Engineer Intern',
    company: 'Rannlab Technologies Pvt. Ltd.',
    period: 'Feb 2025 - Apr 2025',
    description: [
      'Built scalable frontend components using React.js and Material UI.',
      'Implemented complex data tables with filtering, pagination, and search.',
      'Created responsive CRUD interfaces focusing on high-end UI/UX.',
      'Optimized frontend performance and integrated RESTful APIs.'
    ]
  }
];

export const SOCIAL_LINKS = [
  { name: 'GitHub', icon: <Github className="w-5 h-5" />, url: 'https://github.com/GitZaidHub' },
  { name: 'LinkedIn', icon: <Linkedin className="w-5 h-5" />, url: 'https://www.linkedin.com/in/moh-zaid-9121ab268/' },
  { name: 'Email', icon: <Mail className="w-5 h-5" />, url: 'mailto:mohzaid035@gmail.com' },
  { name: 'Portfolio', icon: <Globe className="w-5 h-5" />, url: 'https://portzaid.netlify.app/' }
];
