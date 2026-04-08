
import type { Skill, SkillTranslation, Language, SkillViewModel } from '@shared/types';

export const SKILLS_BASE: Omit<Skill, 'id'>[] = [
  // Golang
  { name: 'Golang', type: 'tech', category: 'golang', level: 40, iconName: 'Code' },
  { name: 'REST APIs', type: 'tech', category: 'golang', level: 35, iconName: 'Zap' },
  { name: 'PostgreSQL', type: 'tech', category: 'golang', level: 30, iconName: 'Database' },
  { name: 'Docker', type: 'tech', category: 'golang', level: 25, iconName: 'Box' },
  { name: 'Redis', type: 'tech', category: 'golang', level: 20, iconName: 'Zap' },
  
  // Salesforce
  { name: 'Salesforce (Apex, LWC)', type: 'tech', category: 'salesforce', level: 95, iconName: 'Cloud' },
  { name: 'Marketing Cloud', type: 'tech', category: 'salesforce', level: 90, iconName: 'Cloud' },
  { name: 'Integration & APIs', type: 'tech', category: 'salesforce', level: 90, iconName: 'Link' },
  { name: 'Cloud Architecture', type: 'tech', category: 'salesforce', level: 85, iconName: 'Cloud' },
  { name: 'SOQL/SOSL', type: 'tech', category: 'salesforce', level: 90, iconName: 'Search' },
  
  // General
  { name: 'Agile/Scrum', type: 'general', category: 'general', level: undefined, iconName: 'Users' },
  { name: 'Git/GitHub', type: 'general', category: 'general', level: undefined, iconName: 'Git' },
  { name: 'CI/CD', type: 'general', category: 'general', level: undefined, iconName: 'RefreshCw' },
  { name: 'Problem Solving', type: 'general', category: 'general', level: undefined, iconName: 'Lightbulb' },
  { name: 'Team Work', type: 'general', category: 'general', level: undefined, iconName: 'Users' },
  { name: 'Communication', type: 'general', category: 'general', level: undefined, iconName: 'MessageSquare' },
];

export const SKILLS_TRANSLATIONS: Record<string, Record<Language, Omit<SkillTranslation, 'skillId' | 'lang'>>> = {
  'golang': {
    ru: {
      description: 'Активно изучаю язык программирования Go',
      detailedDescription: 'Изучаю Golang для перехода в backend разработку. Освоил основы языка, горутины и каналы, работу с базами данных через database/sql и pgx. Создал несколько pet-проектов для практики: REST API, микросервисы, CLI утилиты.',
      achievements: [
        'Создано 5+ pet-проектов на Golang',
        'Изучены горутины, каналы и конкурентность',
        'Опыт работы с PostgreSQL через pgx',
        'Понимание clean architecture',
        'Работа с Docker контейнерами',
      ],
    },
    en: {
      description: 'Actively learning Go programming language',
      detailedDescription: 'Learning Golang for backend development transition. Mastered language basics, goroutines and channels, database work via database/sql and pgx. Built several pet projects: REST APIs, microservices, CLI utilities.',
      achievements: [
        'Created 5+ pet projects in Golang',
        'Learned goroutines, channels and concurrency',
        'Experience with PostgreSQL via pgx',
        'Understanding of clean architecture',
        'Working with Docker containers',
      ],
    },
  },
  'rest-api': {
    ru: {
      description: 'Проектирование и разработка RESTful API',
      detailedDescription: 'Разработка REST API на Golang с использованием различных роутеров (Chi, Gorilla Mux). Понимание принципов REST, HTTP методов, статус-кодов. Реализация JWT аутентификации, middleware для логирования и обработки ошибок.',
      achievements: [
        'Создано 3+ REST API сервиса',
        'Реализована JWT аутентификация',
        'Настроена документация через Swagger',
        'Использование middleware паттернов',
      ],
    },
    en: {
      description: 'Designing and developing RESTful APIs',
      detailedDescription: 'Developing REST APIs in Golang using various routers (Chi, Gorilla Mux). Understanding REST principles, HTTP methods, status codes. Implementing JWT authentication, middleware for logging and error handling.',
      achievements: [
        'Created 3+ REST API services',
        'Implemented JWT authentication',
        'Configured Swagger documentation',
        'Using middleware patterns',
      ],
    },
  },
  'postgresql': {
    ru: {
      description: 'Работа с реляционными базами данных',
      detailedDescription: 'Опыт проектирования схем БД, написания SQL запросов, работы с транзакциями. Использование pgx для работы с PostgreSQL из Golang. Понимание индексов, оптимизации запросов, миграций.',
      achievements: [
        'Проектирование нормализованных схем БД',
        'Написание сложных SQL запросов',
        'Работа с транзакциями и изоляцией',
        'Настройка миграций через golang-migrate',
      ],
    },
    en: {
      description: 'Working with relational databases',
      detailedDescription: 'Experience designing database schemas, writing SQL queries, working with transactions. Using pgx for PostgreSQL work from Golang. Understanding indexes, query optimization, migrations.',
      achievements: [
        'Designing normalized database schemas',
        'Writing complex SQL queries',
        'Working with transactions and isolation',
        'Configuring migrations via golang-migrate',
      ],
    },
  },
  'docker': {
    ru: {
      description: 'Контейнеризация приложений',
      detailedDescription: 'Создание Dockerfile для Golang приложений, оптимизация образов (multi-stage builds). Работа с docker-compose для локальной разработки. Понимание основ оркестрации.',
      achievements: [
        'Контейнеризация всех pet-проектов',
        'Использование multi-stage builds',
        'Настройка docker-compose для разработки',
        'Оптимизация размера образов',
      ],
    },
    en: {
      description: 'Application containerization',
      detailedDescription: 'Creating Dockerfiles for Golang applications, optimizing images (multi-stage builds). Working with docker-compose for local development. Understanding orchestration basics.',
      achievements: [
        'Containerized all pet projects',
        'Using multi-stage builds',
        'Configuring docker-compose for development',
        'Optimizing image sizes',
      ],
    },
  },
  'redis': {
    ru: {
      description: 'Кэширование и работа с in-memory БД',
      detailedDescription: 'Базовое использование Redis для кэширования данных, session storage. Понимание различных типов данных Redis (strings, hashes, lists, sets). Работа через go-redis клиент.',
      achievements: [
        'Реализовано кэширование в проектах',
        'Работа с TTL и expiration',
        'Использование Redis pub/sub',
      ],
    },
    en: {
      description: 'Caching and in-memory database work',
      detailedDescription: 'Basic Redis usage for data caching, session storage. Understanding various Redis data types (strings, hashes, lists, sets). Working via go-redis client.',
      achievements: [
        'Implemented caching in projects',
        'Working with TTL and expiration',
        'Using Redis pub/sub',
      ],
    },
  },
  'salesforce': {
    ru: {
      description: 'Экспертное владение платформой Salesforce',
      detailedDescription: 'Более 5 лет опыта разработки на платформе Salesforce. Глубокое понимание Apex, Lightning Web Components, Visualforce. Создание сложных бизнес-процессов, триггеров, batch-классов. Оптимизация производительности и работа с лимитами платформы.',
      achievements: [
        'Реализовано 25+ крупных проектов',
        'Оптимизация триггеров с учетом governor limits',
        'Создание переиспользуемых LWC компонентов',
        'Разработка сложных approval processes',
        'Настройка permission sets и sharing rules',
      ],
    },
    en: {
      description: 'Expert-level Salesforce platform mastery',
      detailedDescription: 'Over 5 years of Salesforce development experience. Deep understanding of Apex, Lightning Web Components, Visualforce. Building complex business processes, triggers, batch classes. Performance optimization and working with platform limits.',
      achievements: [
        'Delivered 25+ major projects',
        'Optimized triggers respecting governor limits',
        'Created reusable LWC components',
        'Developed complex approval processes',
        'Configured permission sets and sharing rules',
      ],
    },
  },
  'marketing-cloud': {
    ru: {
      description: 'Автоматизация маркетинга и email кампаний',
      detailedDescription: 'Экспертиза в Salesforce Marketing Cloud: Journey Builder, Email Studio, Automation Studio. Создание сложных customer journeys, сегментация аудитории, персонализация контента. Интеграция с Sales Cloud через Marketing Cloud Connect.',
      achievements: [
        'Настроено 50+ автоматических journey',
        'Сегментация аудитории через SQL queries',
        'A/B тестирование email кампаний',
        'Интеграция с внешними API',
        'Создание кастомных landing pages',
      ],
    },
    en: {
      description: 'Marketing automation and email campaigns',
      detailedDescription: 'Expertise in Salesforce Marketing Cloud: Journey Builder, Email Studio, Automation Studio. Building complex customer journeys, audience segmentation, content personalization. Integration with Sales Cloud via Marketing Cloud Connect.',
      achievements: [
        'Configured 50+ automated journeys',
        'Audience segmentation via SQL queries',
        'A/B testing email campaigns',
        'Integration with external APIs',
        'Creating custom landing pages',
      ],
    },
  },
  'integration': {
    ru: {
      description: 'Интеграция Salesforce с внешними системами',
      detailedDescription: 'Обширный опыт интеграции Salesforce с внешними системами через REST/SOAP API. Использование Platform Events, Streaming API, Change Data Capture. Реализация OAuth 2.0, настройка Named Credentials. Работа с middleware (MuleSoft, Dell Boomi).',
      achievements: [
        'Интеграция с 15+ внешними системами',
        'Реализация real-time синхронизации',
        'Настройка error handling и retry logic',
        'Использование Platform Events для decoupling',
        'Опыт работы с MuleSoft и Dell Boomi',
      ],
    },
    en: {
      description: 'Salesforce integration with external systems',
      detailedDescription: 'Extensive experience integrating Salesforce with external systems via REST/SOAP APIs. Using Platform Events, Streaming API, Change Data Capture. Implementing OAuth 2.0, configuring Named Credentials. Working with middleware (MuleSoft, Dell Boomi).',
      achievements: [
        'Integrated with 15+ external systems',
        'Implemented real-time synchronization',
        'Configured error handling and retry logic',
        'Using Platform Events for decoupling',
        'Experience with MuleSoft and Dell Boomi',
      ],
    },
  },
  'cloud-architecture': {
    ru: {
      description: 'Проектирование облачных решений',
      detailedDescription: 'Проектирование масштабируемых решений на платформе Salesforce. Понимание multi-org vs multi-tenant стратегий. Оптимизация производительности, работа с большими объемами данных. Планирование релизов и deployment strategies.',
      achievements: [
        'Спроектировано 10+ enterprise решений',
        'Оптимизация для работы с миллионами записей',
        'Разработка scalable data models',
        'Планирование CI/CD pipelines',
        'Code review и best practices enforcement',
      ],
    },
    en: {
      description: 'Cloud solution architecture',
      detailedDescription: 'Designing scalable solutions on Salesforce platform. Understanding multi-org vs multi-tenant strategies. Performance optimization, working with large data volumes. Release planning and deployment strategies.',
      achievements: [
        'Architected 10+ enterprise solutions',
        'Optimized for working with millions of records',
        'Developing scalable data models',
        'Planning CI/CD pipelines',
        'Code review and best practices enforcement',
      ],
    },
  },
  'soql': {
    ru: {
      description: 'Запросы к данным Salesforce',
      detailedDescription: 'Экспертное владение SOQL и SOSL для работы с данными. Оптимизация запросов, использование relationship queries, aggregate functions. Понимание query optimizer и selective queries для работы с большими объемами данных.',
      achievements: [
        'Оптимизация медленных SOQL запросов',
        'Использование selective queries',
        'Работа с aggregate functions',
        'Понимание query plan и explain',
        'Избежание SOQL injection',
      ],
    },
    en: {
      description: 'Salesforce data querying',
      detailedDescription: 'Expert mastery of SOQL and SOSL for data work. Query optimization, using relationship queries, aggregate functions. Understanding query optimizer and selective queries for working with large data volumes.',
      achievements: [
        'Optimizing slow SOQL queries',
        'Using selective queries',
        'Working with aggregate functions',
        'Understanding query plan and explain',
        'Avoiding SOQL injection',
      ],
    },
  },
  // General skills
  'agile': {
    ru: { description: 'Опыт работы в Agile-командах, участие в спринтах, ретроспективах и планированиях' },
    en: { description: 'Experience working in Agile teams, participating in sprints, retrospectives and planning' },
  },
  'git': {
    ru: { description: 'Уверенное владение системами контроля версий, code review, работа с ветками' },
    en: { description: 'Confident use of version control systems, code review, branch management' },
  },
  'ci-cd': {
    ru: { description: 'Настройка пайплайнов, автоматизация развёртывания, опыт работы с Jenkins, GitHub Actions' },
    en: { description: 'Pipeline setup, deployment automation, experience with Jenkins, GitHub Actions' },
  },
  'problem-solving': {
    ru: { description: 'Аналитическое мышление, способность находить эффективные решения сложных задач' },
    en: { description: 'Analytical thinking, ability to find effective solutions to complex problems' },
  },
  'team-work': {
    ru: { description: 'Опыт работы в распределённых командах, менторство junior разработчиков' },
    en: { description: 'Experience in distributed teams, mentoring junior developers' },
  },
  'communication': {
    ru: { description: 'Эффективное взаимодействие с заказчиками, презентация технических решений' },
    en: { description: 'Effective interaction with clients, presentation of technical solutions' },
  },
};

export function getSkillViewModel(skillKey: string, lang: Language): SkillViewModel | null {
  const base = SKILLS_BASE.find(s => 
    s.name.toLowerCase().replace(/\s+/g, '-') === skillKey || 
    s.name === skillKey
  );
  const trans = SKILLS_TRANSLATIONS[skillKey]?.[lang];
  
  if (!base || !trans) return null;
  
  return {
    id: `skill-${skillKey}`,
    ...base,
    ...trans,
    isGeneral: base.type === 'general',
    hasDetails: !!trans.detailedDescription,
  };
}

export function getAllSkillsViewModels(lang: Language): SkillViewModel[] {
  return Object.keys(SKILLS_TRANSLATIONS)
    .map(key => getSkillViewModel(key, lang))
    .filter((s): s is SkillViewModel => s !== null);
}