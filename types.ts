export interface Project {
  title: string;
  description: string;
  technologies: string[];
  type: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string; // Simplification for demo: using text/svg logic
}

export interface ResumeData {
  name: string;
  title: string;
  location: string;
  email: string;
  summary: string;
  socials: SocialLink[];
  skills: SkillCategory[];
  experience: Experience[];
  projects: Project[];
  education: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}