import type { Experience, ExperienceTranslation, Language, ExperienceViewModel } from '@shared/types';

export const EXPERIENCE_BASE: Omit<Experience, 'id'>[] = [
  {
    period: 'Now',
    title: 'Learning Golang',
    company: 'Self-learning',
    isCurrent: true,
    displayOrder: 1,
    technologies: ['Golang', 'PostgreSQL', 'Docker', 'REST API', 'Git'],
  },
  {
    period: '2021 - Present (3 years)',
    title: 'Senior Salesforce Developer',
    company: 'Tech Solutions Corp',
    isCurrent: true,
    displayOrder: 2,
    technologies: ['Salesforce', 'Apex', 'LWC', 'SOQL', 'REST API', 'Marketing Cloud', 'Jenkins'],
  },
  {
    period: '2019 - 2021 (2 years)',
    title: 'Salesforce Developer',
    company: 'CloudTech Services',
    isCurrent: false,
    displayOrder: 3,
    technologies: ['Salesforce', 'Apex', 'Lightning', 'SOQL', 'Marketing Cloud', 'Flow'],
  },
];

export const EXPERIENCE_TRANSLATIONS: Record<string, Record<Language, Omit<ExperienceTranslation, 'experienceId' | 'lang'>>> = {
  'exp-golang': {
    ru: {
      description: 'Активно изучаю Golang для перехода в backend разработку. Создаю pet-проекты: REST API, микросервисы, работа с базами данных',
      fullDescription: 'Интенсивное изучение Go (Golang) для карьерного перехода в backend разработку. Фокус на создании реальных проектов и получении практического опыта.',
      achievements: [
        'Создал REST API для e-commerce с PostgreSQL',
        'Реализовал микросервис платежной системы',
        'Разработал CLI инструмент для автоматизации',
        'Изучил Docker и контейнеризацию приложений',
      ],
      responsibilities: [
        'Изучение синтаксиса и особенностей Go',
        'Создание pet-проектов для портфолио',
        'Изучение best practices и паттернов',
        'Работа с базами данных PostgreSQL',
      ],
    },
    en: {
      description: 'Actively learning Golang for backend development transition. Building pet projects: REST APIs, microservices, database operations',
      fullDescription: 'Intensive learning of Go (Golang) for career transition to backend development. Focus on building real projects and gaining practical experience.',
      achievements: [
        'Built REST API for e-commerce with PostgreSQL',
        'Implemented payment system microservice',
        'Developed CLI tool for automation',
        'Learned Docker and application containerization',
      ],
      responsibilities: [
        'Learning Go syntax and features',
        'Building pet projects for portfolio',
        'Studying best practices and patterns',
        'Working with PostgreSQL databases',
      ],
    },
  },
  'exp-senior': {
    ru: {
      description: 'Разработка сложных интеграций, руководство командой из 3 разработчиков, архитектура решений для Enterprise клиентов',
      fullDescription: 'Руководство разработкой Enterprise решений на Salesforce. Проектирование архитектуры интеграций, менторство команды, внедрение best practices.',
      achievements: [
        'Спроектировал и реализовал интеграцию с 5+ внешними системами',
        'Сократил время обработки данных на 60% через оптимизацию',
        'Вырастил 2 junior разработчиков до middle уровня',
        'Внедрил CI/CD процессы в команде',
        'Разработал архитектуру для проекта с 50,000+ пользователей',
      ],
      responsibilities: [
        'Разработка сложных интеграций с внешними API',
        'Проектирование архитектуры решений',
        'Руководство командой из 3 разработчиков',
        'Code review и менторство',
        'Общение с заказчиками и сбор требований',
        'Оптимизация производительности системы',
      ],
    },
    en: {
      description: 'Developing complex integrations, leading a team of 3 developers, architecting Enterprise solutions',
      fullDescription: 'Leading Enterprise Salesforce solution development. Designing integration architecture, team mentoring, implementing best practices.',
      achievements: [
        'Designed and implemented integration with 5+ external systems',
        'Reduced data processing time by 60% through optimization',
        'Grew 2 junior developers to middle level',
        'Implemented CI/CD processes in the team',
        'Architected solution for project with 50,000+ users',
      ],
      responsibilities: [
        'Developing complex integrations with external APIs',
        'Designing solution architecture',
        'Leading team of 3 developers',
        'Code review and mentoring',
        'Client communication and requirements gathering',
        'System performance optimization',
      ],
    },
  },
  'exp-developer': {
    ru: {
      description: 'Разработка Lightning компонентов, настройка автоматизации процессов, внедрение Marketing Cloud',
      fullDescription: 'Разработка и кастомизация Salesforce решений. Создание Lightning компонентов, настройка автоматизации, внедрение Marketing Cloud для email кампаний.',
      achievements: [
        'Разработал 15+ переиспользуемых Lightning компонентов',
        'Автоматизировал бизнес-процессы для 3 отделов',
        'Внедрил Marketing Cloud с 20+ email journey',
        'Сократил ручной ввод данных на 40%',
      ],
      responsibilities: [
        'Разработка Lightning Web Components',
        'Создание Apex классов и триггеров',
        'Настройка Process Builder и Flow',
        'Внедрение Marketing Cloud',
        'Написание тестов (95% покрытие)',
        'Техническая документация',
      ],
    },
    en: {
      description: 'Developing Lightning components, configuring process automation, implementing Marketing Cloud',
      fullDescription: 'Developing and customizing Salesforce solutions. Building Lightning components, configuring automation, implementing Marketing Cloud for email campaigns.',
      achievements: [
        'Developed 15+ reusable Lightning components',
        'Automated business processes for 3 departments',
        'Implemented Marketing Cloud with 20+ email journeys',
        'Reduced manual data entry by 40%',
      ],
      responsibilities: [
        'Developing Lightning Web Components',
        'Creating Apex classes and triggers',
        'Configuring Process Builder and Flow',
        'Implementing Marketing Cloud',
        'Writing tests (95% coverage)',
        'Technical documentation',
      ],
    },
  },
};

export function getExperienceViewModel(expKey: string, lang: Language): ExperienceViewModel | null {
  const base = EXPERIENCE_BASE.find(e => 
    e.title.toLowerCase().includes(expKey) || 
    e.company.toLowerCase().includes(expKey)
  );
  const trans = EXPERIENCE_TRANSLATIONS[expKey]?.[lang];
  
  if (!base || !trans) return null;
  
  return {
    id: `exp-${expKey}`,
    ...base,
    ...trans,
    isCurrentlyLearning: base.isCurrent && base.title.toLowerCase().includes('learning'),
  };
}

export function getAllExperienceViewModels(lang: Language): ExperienceViewModel[] {
  const keys = ['exp-golang', 'exp-senior', 'exp-developer'];
  return keys
    .map(key => getExperienceViewModel(key, lang))
    .filter((e): e is ExperienceViewModel => e !== null)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}