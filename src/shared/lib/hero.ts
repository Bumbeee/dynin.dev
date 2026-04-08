import type { HeroContent, HeroViewModel, Language } from '@shared/types';

export const HERO_CONTENT: Omit<HeroContent, 'id'> = {
  nameRu: 'Иван Иванов',
  nameEn: 'Ivan Ivanov',
  
  title: 'Salesforce Developer',
  
  descriptionRu: 'Salesforce Developer с 5-летним опытом, сейчас осваиваю Golang для перехода в backend разработку. Специализируюсь на интеграциях, автоматизации бизнес-процессов и создании масштабируемых решений.',
  descriptionEn: 'Salesforce Developer with 5 years of experience, currently learning Golang for backend development transition. Specializing in integrations, business process automation, and scalable solutions.',
  
  inProgressTextRu: 'Активно изучаю Golang и создаю pet-проекты для портфолио',
  inProgressTextEn: 'Actively learning Golang and building pet projects for portfolio',
  
  availabilityStatus: 'open_opportunities',
  yearsInIt: 5,
  projectsCount: 10,
  clientsCount: 8,
};

export function getHeroViewModel(lang: Language): HeroViewModel {
  return {
    id: '00000000-0000-0000-0000-000000000001',
    title: HERO_CONTENT.title,
    availabilityStatus: HERO_CONTENT.availabilityStatus,
    yearsInIt: HERO_CONTENT.yearsInIt,
    projectsCount: HERO_CONTENT.projectsCount,
    clientsCount: HERO_CONTENT.clientsCount,
    name: lang === 'ru' ? HERO_CONTENT.nameRu : HERO_CONTENT.nameEn,
    description: lang === 'ru' ? HERO_CONTENT.descriptionRu : HERO_CONTENT.descriptionEn,
    inProgressText: lang === 'ru' ? HERO_CONTENT.inProgressTextRu : HERO_CONTENT.inProgressTextEn,
  };
}