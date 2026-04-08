import type { EntityId, Language } from './common';

export interface HeroContent {
  id: EntityId;
  
  nameRu: string;
  nameEn: string;
  
  title: string;
  
  descriptionRu: string;
  descriptionEn: string;
  
  inProgressTextRu?: string;
  inProgressTextEn?: string;
  
  availabilityStatus: string;
  yearsInIt: number;
  projectsCount: number;
  clientsCount: number;
  
  updatedAt?: string;
}

export interface HeroViewModel extends Omit<HeroContent, 'nameRu' | 'nameEn' | 'descriptionRu' | 'descriptionEn' | 'inProgressTextRu' | 'inProgressTextEn'> {
  name: string;
  description: string;
  inProgressText?: string;
}