import type { EntityId, Timestamps, Language, ProjectCategory } from './common';

export interface Project extends Timestamps {
  id: EntityId;
  category: ProjectCategory;
  featured: boolean;
  
  imageUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
  
  tags: string[];
  technologies: string[];
  skillKeys: string[];
}

export interface ProjectTranslation {
  projectId: EntityId;
  lang: Language;
  
  title: string;
  description: string;
  
  fullDescription?: string;
  impact?: string;
  duration?: string;
  team?: string;
  status?: string;
  
  achievements?: string[];
}

export interface ProjectViewModel extends Project, Omit<ProjectTranslation, 'projectId' | 'lang'> {
  isFeatured: boolean;
  hasDetails: boolean;
}