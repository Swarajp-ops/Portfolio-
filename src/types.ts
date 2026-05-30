export interface Project {
  id: string;
  title: string;
  type: 'Featured' | 'Intermediate';
  description: string;
  bullets: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export type ScreenType = 'home' | 'about' | 'experience' | 'projects' | 'contact';

export interface SkillGroup {
  category: string;
  skills: string[];
}
