import type { EntityId, Timestamps, Language } from './common';

export interface Experience extends Timestamps {
  id: EntityId;
  period: string;
  title: string;
  company: string;
  isCurrent: boolean;
  displayOrder: number;
  technologies: string[];
}

export interface ExperienceTranslation {
  experienceId: EntityId;
  lang: Language;
  
  description: string;
  fullDescription?: string;
  achievements?: string[];
  responsibilities?: string[];
}

export interface ExperienceViewModel extends Experience, Omit<ExperienceTranslation, 'experienceId' | 'lang'> {
  isCurrentlyLearning?: boolean;
}