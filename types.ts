
export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  link?: string;
  github?: string;
  size: 'small' | 'medium' | 'large';
  category: string;
}

export interface Skill {
  name: string;
  level: string;
  icon: string;
  subSkills: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}
