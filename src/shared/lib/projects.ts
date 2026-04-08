import type { Project, ProjectTranslation, Language, ProjectViewModel } from '@shared/types';

// === БАЗОВЫЕ ДАННЫЕ ===
export const PROJECTS_BASE: Omit<Project, 'id'>[] = [
  // Salesforce
  {
    category: 'salesforce',
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1555371363-27a37f8e8c46?w=1080',
    githubUrl: null,
    demoUrl: null,
    tags: ['Apex', 'Lightning Web Components', 'REST API'],
    technologies: [],
    skillKeys: ['salesforce', 'integration', 'cloud-architecture'],
  },
  {
    category: 'salesforce',
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1771923082503-0a3381c46cef?w=1080',
    githubUrl: null,
    demoUrl: null,
    tags: ['Marketing Cloud', 'AMPscript', 'Journey Builder'],
    technologies: [],
    skillKeys: ['salesforce', 'marketing-cloud', 'integration'],
  },
  {
    category: 'salesforce',
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1667984390538-3dea7a3fe33d?w=1080',
    githubUrl: null,
    demoUrl: null,
    tags: ['Integration', 'SOAP/REST', 'Mulesoft'],
    technologies: [],
    skillKeys: ['salesforce', 'integration', 'cloud-architecture'],
  },
  {
    category: 'salesforce',
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1556155092-8707de31f9c4?w=1080',
    githubUrl: null,
    demoUrl: null,
    tags: ['Service Cloud', 'Einstein Bot', 'Omnichannel'],
    technologies: [],
    skillKeys: ['salesforce', 'cloud-architecture', 'integration'],
  },
  {
    category: 'salesforce',
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1080',
    githubUrl: null,
    demoUrl: null,
    tags: ['Einstein Analytics', 'SAQL', 'Tableau CRM'],
    technologies: [],
    skillKeys: ['salesforce', 'cloud-architecture', 'soql'],
  },
  // Golang
  {
    category: 'golang',
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1565687981296-535f09db714e?w=1080',
    githubUrl: 'https://github.com/yourusername/task-api',
    demoUrl: null,
    tags: [],
    technologies: ['Golang', 'PostgreSQL', 'JWT', 'Docker'],
    skillKeys: ['golang', 'rest-api', 'postgresql', 'docker'],
  },
  {
    category: 'golang',
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1765226410758-9ae3d34cd791?w=1080',
    githubUrl: '',
    demoUrl: null,
    tags: [],
    technologies: ['Golang', 'Stripe API', 'PostgreSQL', 'Redis'],
    skillKeys: ['golang', 'rest-api', 'postgresql', 'redis'],
  },
  {
    category: 'golang',
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1740479048951-e108521f0004?w=1080',
    githubUrl: 'https://github.com/yourusername/url-shortener',
    demoUrl: null,
    tags: [],
    technologies: ['Golang', 'PostgreSQL', 'Redis', 'Chi Router'],
    skillKeys: ['golang', 'rest-api', 'postgresql', 'redis'],
  },
  {
    category: 'golang',
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1762163516269-3c143e04175c?w=1080',
    githubUrl: '',
    demoUrl: null,
    tags: [],
    technologies: ['Golang', 'Cobra CLI', 'AWS S3', 'PostgreSQL'],
    skillKeys: ['golang', 'postgresql', 'docker'],
  },
  {
    category: 'golang',
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1662974770404-468fd9660389?w=1080',
    githubUrl: '',
    demoUrl: null,
    tags: [],
    technologies: ['Golang', 'WebSocket', 'PostgreSQL', 'Gorilla'],
    skillKeys: ['golang', 'postgresql', 'rest-api'],
  },
];

// === ПЕРЕВОДЫ ===
export const PROJECTS_TRANSLATIONS: Record<string, Record<Language, Omit<ProjectTranslation, 'projectId' | 'lang'>>> = {
  'salesforce-crm-enterprise': {
    ru: {
      title: 'CRM Система для Enterprise',
      description: 'Разработка комплексной CRM системы с автоматизацией продаж и интеграцией с внешними системами',
      fullDescription: 'Создание полнофункциональной CRM системы для крупной корпорации с более чем 500 пользователями. Система включает автоматизацию воронки продаж, интеграцию с внешними системами учёта, кастомные дашборды для различных уровней управления и мобильное приложение для полевых сотрудников.',
      impact: '+40% эффективность продаж',
      duration: '8 месяцев',
      team: 'Команда из 5 разработчиков',
      status: 'Завершён',
      achievements: [
        'Увеличение конверсии лидов на 40%',
        'Сокращение времени обработки заказов на 60%',
        'Интеграция с 5+ внешними системами',
        'Обучение и онбординг 500+ пользователей',
      ],
    },
    en: {
      title: 'Enterprise CRM System',
      description: 'Development of comprehensive CRM system with sales automation and external system integration',
      fullDescription: 'Creating a full-featured CRM system for a large corporation with over 500 users. The system includes sales funnel automation, integration with external accounting systems, custom dashboards for different management levels, and a mobile app for field staff.',
      impact: '+40% sales efficiency',
      duration: '8 months',
      team: 'Team of 5 developers',
      status: 'Completed',
      achievements: [
        'Increased lead conversion by 40%',
        'Reduced order processing time by 60%',
        'Integration with 5+ external systems',
        'Training and onboarding of 500+ users',
      ],
    },
  },
  'salesforce-marketing': {
    ru: {
      title: 'Автоматизация Маркетинга',
      description: 'Внедрение Marketing Cloud с настройкой триггерных кампаний и аналитикой',
      fullDescription: 'Комплексное внедрение Salesforce Marketing Cloud для автоматизации маркетинговых кампаний. Разработка сложных customer journeys, настройка email-кампаний, SMS-уведомлений и интеграция с веб-аналитикой для полного отслеживания эффективности.',
      impact: '50K+ обработанных лидов',
      duration: '6 месяцев',
      team: 'Команда из 3 специалистов',
      status: 'Завершён',
      achievements: [
        'Обработка 50,000+ лидов в месяц',
        'Настройка 20+ автоматизированных journey',
        'Повышение open rate на 35%',
        'Сегментация аудитории по 15+ параметрам',
      ],
    },
    en: {
      title: 'Marketing Automation',
      description: 'Marketing Cloud implementation with trigger campaigns and analytics',
      fullDescription: 'Comprehensive Salesforce Marketing Cloud implementation for marketing campaign automation. Developing complex customer journeys, setting up email campaigns, SMS notifications, and integrating with web analytics for complete effectiveness tracking.',
      impact: '50K+ processed leads',
      duration: '6 months',
      team: 'Team of 3 specialists',
      status: 'Completed',
      achievements: [
        'Processing 50,000+ leads per month',
        'Setting up 20+ automated journeys',
        'Increased open rate by 35%',
        'Audience segmentation by 15+ parameters',
      ],
    },
  },
  'salesforce-erp': {
    ru: {
      title: 'Интеграция с ERP',
      description: 'Разработка двусторонней синхронизации между Salesforce и корпоративной ERP системой',
      fullDescription: 'Реализация real-time интеграции между Salesforce и корпоративной ERP системой SAP. Разработка middleware на платформе Mulesoft для обеспечения надёжной двусторонней синхронизации данных о клиентах, заказах и инвентаре.',
      impact: 'Реал-тайм синхронизация',
      duration: '5 месяцев',
      team: 'Команда из 4 разработчиков',
      status: 'Завершён',
      achievements: [
        'Синхронизация 100,000+ записей в день',
        'Обработка данных в реальном времени',
        'Настройка error handling и retry механизмов',
        '99.9% uptime интеграции',
      ],
    },
    en: {
      title: 'ERP Integration',
      description: 'Development of bidirectional synchronization between Salesforce and corporate ERP system',
      fullDescription: 'Implementation of real-time integration between Salesforce and SAP corporate ERP system. Developing middleware on Mulesoft platform to ensure reliable bidirectional synchronization of customer, order, and inventory data.',
      impact: 'Real-time sync',
      duration: '5 months',
      team: 'Team of 4 developers',
      status: 'Completed',
      achievements: [
        'Synchronizing 100,000+ records per day',
        'Real-time data processing',
        'Error handling and retry mechanisms setup',
        '99.9% integration uptime',
      ],
    },
  },
  'salesforce-service': {
    ru: {
      title: 'Service Cloud для техподдержки',
      description: 'Внедрение Service Cloud с омниканальностью и AI-чат ботом',
      fullDescription: 'Разработка комплексной системы техподдержки на базе Salesforce Service Cloud. Включает омниканальную маршрутизацию обращений, интеграцию с Einstein Bot для автоматизации первичной обработки запросов, knowledge base и портал самообслуживания.',
      impact: '-35% время обработки обращений',
      duration: '7 месяцев',
      team: 'Команда из 4 разработчиков',
      status: 'Завершён',
      achievements: [
        'Сокращение времени обработки на 35%',
        'Автоматизация 60% обращений через бота',
        'Интеграция 5 каналов связи',
        'Повышение CSAT до 4.5/5',
      ],
    },
    en: {
      title: 'Service Cloud for Support',
      description: 'Service Cloud implementation with omnichannel and AI chatbot',
      fullDescription: 'Development of comprehensive support system based on Salesforce Service Cloud. Includes omnichannel case routing, Einstein Bot integration for initial request automation, knowledge base and self-service portal.',
      impact: '-35% case processing time',
      duration: '7 months',
      team: 'Team of 4 developers',
      status: 'Completed',
      achievements: [
        'Reduced processing time by 35%',
        'Automated 60% of cases through bot',
        'Integrated 5 communication channels',
        'Increased CSAT to 4.5/5',
      ],
    },
  },
  'salesforce-analytics': {
    ru: {
      title: 'Финансовая аналитика',
      description: 'Разработка аналитических дашбордов с Einstein Analytics',
      fullDescription: 'Создание комплексной системы финансовой аналитики с использованием Einstein Analytics (Tableau CRM). Разработка интерактивных дашбордов для топ-менеджмента с прогнозированием выручки, анализом трендов и KPI мониторингом.',
      impact: 'Визуализация $50M+ выручки',
      duration: '4 месяца',
      team: 'Команда из 3 специалистов',
      status: 'Завершён',
      achievements: [
        '15+ интерактивных дашбордов',
        'Прогнозирование выручки с точностью 92%',
        'Интеграция с внешними BI системами',
        'Real-time обновление данных',
      ],
    },
    en: {
      title: 'Financial Analytics',
      description: 'Development of analytical dashboards with Einstein Analytics',
      fullDescription: 'Creating comprehensive financial analytics system using Einstein Analytics (Tableau CRM). Developing interactive dashboards for top management with revenue forecasting, trend analysis and KPI monitoring.',
      impact: '$50M+ revenue visualization',
      duration: '4 months',
      team: 'Team of 3 specialists',
      status: 'Completed',
      achievements: [
        '15+ interactive dashboards',
        'Revenue forecasting with 92% accuracy',
        'Integration with external BI systems',
        'Real-time data updates',
      ],
    },
  },
  'golang-task-api': {
    ru: {
      title: 'REST API для управления задачами',
      description: 'Полноценный REST API для управления задачами с аутентификацией и базой данных',
      fullDescription: 'Разработка REST API сервиса на Golang с использованием clean architecture. Реализована JWT аутентификация, CRUD операции для задач и пользователей, middleware для логирования и обработки ошибок. Использованы паттерны repository и service layer для разделения бизнес-логики.',
      impact: null,
      duration: null,
      team: null,
      status: 'Завершён',
      achievements: [
        'Реализована структура проекта по Clean Architecture',
        'Настроена работа с PostgreSQL через pgx',
        'Добавлена JWT аутентификация',
        'Написаны unit-тесты (покрытие 80%)',
        'Docker контейнеризация',
      ],
    },
    en: {
      title: 'Task Management REST API',
      description: 'Full-featured REST API for task management with authentication and database',
      fullDescription: 'Development of REST API service in Golang using clean architecture. Implemented JWT authentication, CRUD operations for tasks and users, middleware for logging and error handling. Used repository and service layer patterns to separate business logic.',
      impact: null,
      duration: null,
      team: null,
      status: 'Completed',
      achievements: [
        'Implemented project structure using Clean Architecture',
        'Configured PostgreSQL work through pgx',
        'Added JWT authentication',
        'Written unit tests (80% coverage)',
        'Docker containerization',
      ],
    },
  },
  'golang-payments': {
    ru: {
      title: 'Микросервис обработки платежей',
      description: 'Микросервис для обработки платежей с интеграцией Stripe API',
      fullDescription: 'Pet-проект микросервиса на Golang для обработки платежей. Изучение работы с внешними API (Stripe), обработка вебхуков, работа с транзакциями в PostgreSQL, реализация idempotency для безопасности платежей.',
      impact: null,
      duration: null,
      team: null,
      status: 'В процессе',
      achievements: [
        'Интеграция с Stripe API',
        'Обработка webhook событий',
        'Использование Redis для кэширования',
        'Реализация idempotency ключей',
      ],
    },
    en: {
      title: 'Payment Processing Microservice',
      description: 'Microservice for payment processing with Stripe API integration',
      fullDescription: 'Pet project of microservice in Golang for payment processing. Learning to work with external APIs (Stripe), webhook processing, PostgreSQL transactions, implementing idempotency for payment safety.',
      impact: null,
      duration: null,
      team: null,
      status: 'In Progress',
      achievements: [
        'Stripe API integration',
        'Webhook events processing',
        'Using Redis for caching',
        'Idempotency keys implementation',
      ],
    },
  },
  'golang-url-shortener': {
    ru: {
      title: 'URL Shortener сервис',
      description: 'Сервис сокращения ссылок с аналитикой переходов и кэшированием',
      fullDescription: 'Создание сервиса сокращения ссылок на Golang. Реализован алгоритм генерации коротких ссылок, хранение в PostgreSQL, кэширование популярных ссылок в Redis, сбор аналитики переходов с использованием горутин.',
      impact: null,
      duration: null,
      team: null,
      status: 'Завершён',
      achievements: [
        'Генерация уникальных коротких ссылок',
        'Двухуровневое кэширование (Redis + In-Memory)',
        'Асинхронная обработка аналитики через горутины',
        'Rate limiting для защиты от злоупотреблений',
      ],
    },
    en: {
      title: 'URL Shortener Service',
      description: 'URL shortening service with click analytics and caching',
      fullDescription: 'Creating URL shortening service in Golang. Implemented short link generation algorithm, PostgreSQL storage, popular links caching in Redis, click analytics collection using goroutines.',
      impact: null,
      duration: null,
      team: null,
      status: 'Completed',
      achievements: [
        'Unique short link generation',
        'Two-level caching (Redis + In-Memory)',
        'Asynchronous analytics processing via goroutines',
        'Rate limiting for abuse protection',
      ],
    },
  },
  'golang-backup-cli': {
    ru: {
      title: 'CLI утилита для бэкапа БД',
      description: 'Консольная утилита для автоматического бэкапа PostgreSQL баз данных',
      fullDescription: 'Разработка CLI утилиты на Golang для автоматизации бэкапов баз данных. Поддержка различных стратегий бэкапа, сжатие данных, загрузка в S3, настройка через конфиг файлы, логирование процесса.',
      impact: null,
      duration: null,
      team: null,
      status: 'В процессе',
      achievements: [
        'Использование Cobra для CLI интерфейса',
        'Поддержка full и incremental бэкапов',
        'Загрузка в AWS S3',
        'Конфигурация через YAML',
      ],
    },
    en: {
      title: 'DB Backup CLI Tool',
      description: 'CLI utility for automated PostgreSQL database backups',
      fullDescription: 'Development of CLI utility in Golang for database backup automation. Support for different backup strategies, data compression, S3 upload, configuration through config files, process logging.',
      impact: null,
      duration: null,
      team: null,
      status: 'In Progress',
      achievements: [
        'Using Cobra for CLI interface',
        'Support for full and incremental backups',
        'Upload to AWS S3',
        'Configuration via YAML',
      ],
    },
  },
  'golang-websocket-chat': {
    ru: {
      title: 'WebSocket чат-сервер',
      description: 'Реалтайм чат на WebSocket с комнатами и историей сообщений',
      fullDescription: 'Создание чат-сервера на Golang с использованием WebSocket. Реализованы комнаты для общения, история сообщений в PostgreSQL, онлайн статусы пользователей, использование каналов и горутин для управления соединениями.',
      impact: null,
      duration: null,
      team: null,
      status: 'В процессе',
      achievements: [
        'Работа с WebSocket соединениями',
        'Использование Go каналов для broadcast',
        'Хранение истории сообщений',
        'Управление комнатами и пользователями',
      ],
    },
    en: {
      title: 'WebSocket Chat Server',
      description: 'Real-time WebSocket chat with rooms and message history',
      fullDescription: 'Creating chat server in Golang using WebSocket. Implemented chat rooms, message history in PostgreSQL, user online statuses, using channels and goroutines for connection management.',
      impact: null,
      duration: null,
      team: null,
      status: 'In Progress',
      achievements: [
        'Working with WebSocket connections',
        'Using Go channels for broadcast',
        'Message history storage',
        'Room and user management',
      ],
    },
  },
};

// === МАППЕР ===
export function getProjectViewModel(
  baseIndex: number, 
  translationKey: string, 
  lang: Language
): ProjectViewModel {
  const base = PROJECTS_BASE[baseIndex];
  const trans = PROJECTS_TRANSLATIONS[translationKey]?.[lang];
  
  if (!base || !trans) {
    throw new Error(`Project not found: index=${baseIndex}, key=${translationKey}, lang=${lang}`);
  }
  
  return {
    id: `proj-${baseIndex}-${translationKey}`,
    ...base,
    ...trans,
    isFeatured: base.featured || false,
    hasDetails: !!trans.fullDescription,
  };
}

// === LEGACY ===
/** @deprecated Используй отдельные хуки + маппинг */
export function getInitialProjects(language: Language): ProjectViewModel[] {
  const keys = Object.keys(PROJECTS_TRANSLATIONS);
  return keys.map((key, idx) => getProjectViewModel(idx, key, language));
}