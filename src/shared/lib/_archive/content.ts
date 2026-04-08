import { Skill, GeneralSkill, ExperienceItem, Language, HeroContent } from '@shared/types';

export const getInitialHeroContent = (language: Language): HeroContent => ({
  name: language === 'ru' ? 'Иван Иванов' : 'Ivan Ivanov',
  title: 'Salesforce Developer',
  description:
    language === 'ru'
      ? 'Salesforce Developer с 5-летним опытом, сейчас осваиваю Golang для перехода в backend разработку. Специализируюсь на интеграциях, автоматизации бизнес-процессов и создании масштабируемых решений.'
      : 'Salesforce Developer with 5 years of experience, currently learning Golang for backend development transition. Specializing in integrations, business process automation, and scalable solutions.',
  inProgressText:
    language === 'ru'
      ? 'Активно изучаю Golang и создаю pet-проекты для портфолио'
      : 'Actively learning Golang and building pet projects for portfolio',
  availabilityStatus: language === 'ru' ? 'open_opportunities' : 'open_opportunities',
  yearsInIT: 5,
  projectsCount: 10,
  clientsCount: 8,
});

export const getInitialSkills = (): Skill[] => [
  // Golang skills
  {
    id: 'golang',
    name: 'Golang',
    level: 40,
    category: 'golang',
    description: 'Активно изучаю язык программирования Go',
    detailedDescription:
      'Изучаю Golang для перехода в backend разработку. Освоил основы языка, горутины и каналы, работу с базами данных через database/sql и pgx. Создал несколько pet-проектов для практики: REST API, микросервисы, CLI утилиты.',
    achievements: [
      'Создано 5+ pet-проектов на Golang',
      'Изучены горутины, каналы и конкурентность',
      'Опыт работы с PostgreSQL через pgx',
      'Понимание clean architecture',
      'Работа с Docker контейнерами',
    ],
  },
  {
    id: 'rest-api',
    name: 'REST APIs',
    level: 35,
    category: 'golang',
    description: 'Проектирование и разработка RESTful API',
    detailedDescription:
      'Разработка REST API на Golang с использованием различных роутеров (Chi, Gorilla Mux). Понимание принципов REST, HTTP методов, статус-кодов. Реализация JWT аутентификации, middleware для логирования и обработки ошибок.',
    achievements: [
      'Создано 3+ REST API сервиса',
      'Реализована JWT аутентификация',
      'Настроена документация через Swagger',
      'Использование middleware паттернов',
    ],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    level: 30,
    category: 'golang',
    description: 'Работа с реляционными базами данных',
    detailedDescription:
      'Опыт проектирования схем БД, написания SQL запросов, работы с транзакциями. Использование pgx для работы с PostgreSQL из Golang. Понимание индексов, оптимизации запросов, миграций.',
    achievements: [
      'Проектирование нормализованных схем БД',
      'Написание сложных SQL запросов',
      'Работа с транзакциями и изоляцией',
      'Настройка миграций через golang-migrate',
    ],
  },
  {
    id: 'docker',
    name: 'Docker',
    level: 25,
    category: 'golang',
    description: 'Контейнеризация приложений',
    detailedDescription:
      'Создание Dockerfile для Golang приложений, оптимизация образов (multi-stage builds). Работа с docker-compose для локальной разработки. Понимание основ оркестрации.',
    achievements: [
      'Контейнеризация всех pet-проектов',
      'Использование multi-stage builds',
      'Настройка docker-compose для разработки',
      'Оптимизация размера образов',
    ],
  },
  {
    id: 'redis',
    name: 'Redis',
    level: 20,
    category: 'golang',
    description: 'Кэширование и работа с in-memory БД',
    detailedDescription:
      'Базовое использование Redis для кэширования данных, session storage. Понимание различных типов данных Redis (strings, hashes, lists, sets). Работа через go-redis клиент.',
    achievements: [
      'Реализовано кэширование в проектах',
      'Работа с TTL и expiration',
      'Использование Redis pub/sub',
    ],
  },

  // Salesforce skills
  {
    id: 'salesforce',
    name: 'Salesforce (Apex, LWC)',
    level: 95,
    category: 'salesforce',
    description: 'Экспертное владение платформой Salesforce',
    detailedDescription:
      'Более 5 лет опыта разработки на платформе Salesforce. Глубокое понимание Apex, Lightning Web Components, Visualforce. Создание сложных бизнес-процессов, триггеров, batch-классов. Оптимизация производительности и работа с лимитами платформы.',
    achievements: [
      'Реализовано 25+ крупных проектов',
      'Оптимизация триггеров с учетом governor limits',
      'Создание переиспользуемых LWC компонентов',
      'Разработка сложных approval processes',
      'Настройка permission sets и sharing rules',
    ],
  },
  {
    id: 'marketing-cloud',
    name: 'Marketing Cloud',
    level: 90,
    category: 'salesforce',
    description: 'Автоматизация маркетинга и email кампаний',
    detailedDescription:
      'Экспертиза в Salesforce Marketing Cloud: Journey Builder, Email Studio, Automation Studio. Создание сложных customer journeys, сегментация аудитории, персонализация контента. Интеграция с Sales Cloud через Marketing Cloud Connect.',
    achievements: [
      'Настроено 50+ автоматических journey',
      'Сегментация аудитории через SQL queries',
      'A/B тестирование email кампаний',
      'Интеграция с внешними API',
      'Создание кастомных landing pages',
    ],
  },
  {
    id: 'integration',
    name: 'Integration & APIs',
    level: 90,
    category: 'salesforce',
    description: 'Интеграция Salesforce с внешними системами',
    detailedDescription:
      'Обширный опыт интеграции Salesforce с внешними системами через REST/SOAP API. Использование Platform Events, Streaming API, Change Data Capture. Реализация OAuth 2.0, настройка Named Credentials. Работа с middleware (MuleSoft, Dell Boomi).',
    achievements: [
      'Интеграция с 15+ внешними системами',
      'Реализация real-time синхронизации',
      'Настройка error handling и retry logic',
      'Использование Platform Events для decoupling',
      'Опыт работы с MuleSoft и Dell Boomi',
    ],
  },
  {
    id: 'cloud-architecture',
    name: 'Cloud Architecture',
    level: 85,
    category: 'salesforce',
    description: 'Проектирование облачных решений',
    detailedDescription:
      'Проектирование масштабируемых решений на платформе Salesforce. Понимание multi-org vs multi-tenant стратегий. Оптимизация производительности, работа с большими объемами данных. Планирование релизов и deployment strategies.',
    achievements: [
      'Спроектировано 10+ enterprise решений',
      'Оптимизация для работы с миллионами записей',
      'Разработка scalable data models',
      'Планирование CI/CD pipelines',
      'Code review и best practices enforcement',
    ],
  },
  {
    id: 'soql',
    name: 'SOQL/SOSL',
    level: 90,
    category: 'salesforce',
    description: 'Запросы к данным Salesforce',
    detailedDescription:
      'Экспертное владение SOQL и SOSL для работы с данными. Оптимизация запросов, использование relationship queries, aggregate functions. Понимание query optimizer и selective queries для работы с большими объемами данных.',
    achievements: [
      'Оптимизация медленных SOQL запросов',
      'Использование selective queries',
      'Работа с aggregate functions',
      'Понимание query plan и explain',
      'Избежание SOQL injection',
    ],
  },
];

export const getInitialGeneralSkills = (language: Language): GeneralSkill[] => [
  {
    id: 'agile',
    name: 'Agile/Scrum',
    description:
      language === 'ru'
        ? 'Опыт работы в Agile-командах, участие в спринтах, ретроспективах и планированиях'
        : 'Experience working in Agile teams, participating in sprints, retrospectives and planning',
  },
  {
    id: 'git',
    name: 'Git/GitHub',
    description:
      language === 'ru'
        ? 'Уверенное владение системами контроля версий, code review, работа с ветками'
        : 'Confident use of version control systems, code review, branch management',
  },
  {
    id: 'ci-cd',
    name: 'CI/CD',
    description:
      language === 'ru'
        ? 'Настройка пайплайнов, автоматизация развёртывания, опыт работы с Jenkins, GitHub Actions'
        : 'Pipeline setup, deployment automation, experience with Jenkins, GitHub Actions',
  },
  {
    id: 'problem-solving',
    name: language === 'ru' ? 'Решение проблем' : 'Problem Solving',
    description:
      language === 'ru'
        ? 'Аналитическое мышление, способность находить эффективные решения сложных задач'
        : 'Analytical thinking, ability to find effective solutions to complex problems',
  },
  {
    id: 'team-work',
    name: language === 'ru' ? 'Командная работа' : 'Team Work',
    description:
      language === 'ru'
        ? 'Опыт работы в распределённых командах, менторство junior разработчиков'
        : 'Experience in distributed teams, mentoring junior developers',
  },
  {
    id: 'communication',
    name: language === 'ru' ? 'Коммуникация' : 'Communication',
    description:
      language === 'ru'
        ? 'Эффективное взаимодействие с заказчиками, презентация технических решений'
        : 'Effective interaction with clients, presentation of technical solutions',
  },
];

export const getInitialExperience = (language: Language): ExperienceItem[] => [
  {
    id: 'exp-1',
    period: language === 'ru' ? 'Сейчас' : 'Now',
    title: language === 'ru' ? 'Изучение Golang' : 'Learning Golang',
    company: language === 'ru' ? 'Самостоятельное обучение' : 'Self-learning',
    description:
      language === 'ru'
        ? 'Активно изучаю Golang для перехода в backend разработку. Создаю pet-проекты: REST API, микросервисы, работа с базами данных'
        : 'Actively learning Golang for backend development transition. Building pet projects: REST APIs, microservices, database operations',
    isCurrentlyLearning: true,
    order: 1,
    fullDescription:
      language === 'ru'
        ? 'Интенсивное изучение Go (Golang) для карьерного перехода в backend разработку. Фокус на создании реальных проектов и получении практического опыта.'
        : 'Intensive learning of Go (Golang) for career transition to backend development. Focus on building real projects and gaining practical experience.',
    achievements:
      language === 'ru'
        ? [
            'Создал REST API для e-commerce с PostgreSQL',
            'Реализовал микросервис платежной системы',
            'Разработал CLI инструмент для автоматизации',
            'Изучил Docker и контейнеризацию приложений',
          ]
        : [
            'Built REST API for e-commerce with PostgreSQL',
            'Implemented payment system microservice',
            'Developed CLI tool for automation',
            'Learned Docker and application containerization',
          ],
    responsibilities:
      language === 'ru'
        ? [
            'Изучение синтаксиса и особенностей Go',
            'Создание pet-проектов для портфолио',
            'Изучение best practices и паттернов',
            'Работа с базами данных PostgreSQL',
          ]
        : [
            'Learning Go syntax and features',
            'Building pet projects for portfolio',
            'Studying best practices and patterns',
            'Working with PostgreSQL databases',
          ],
    technologies: ['Golang', 'PostgreSQL', 'Docker', 'REST API', 'Git'],
  },
  {
    id: 'exp-2',
    period: language === 'ru' ? '2021 - Настоящее время (3 года)' : '2021 - Present (3 years)',
    title: language === 'ru' ? 'Senior Salesforce Developer' : 'Senior Salesforce Developer',
    company: 'Tech Solutions Corp',
    description:
      language === 'ru'
        ? 'Разработка сложных интеграций, рукоодство командой из 3 разработчиков, архитектура решений для Enterprise клиентов'
        : 'Developing complex integrations, leading a team of 3 developers, architecting Enterprise solutions',
    order: 2,
    fullDescription:
      language === 'ru'
        ? 'Руководство разработкой Enterprise решений на Salesforce. Проектирование архитектуры интеграций, менторство команды, внедрение best practices.'
        : 'Leading Enterprise Salesforce solution development. Designing integration architecture, team mentoring, implementing best practices.',
    achievements:
      language === 'ru'
        ? [
            'Спроектировал и реализовал интеграцию с 5+ внешними системами',
            'Сократил время обработки данных на 60% через оптимизацию',
            'Вырастил 2 junior разработчиков до middle уровня',
            'Внедрил CI/CD процессы в команде',
            'Разработал архитектуру для проекта с 50,000+ пользователей',
          ]
        : [
            'Designed and implemented integration with 5+ external systems',
            'Reduced data processing time by 60% through optimization',
            'Grew 2 junior developers to middle level',
            'Implemented CI/CD processes in the team',
            'Architected solution for project with 50,000+ users',
          ],
    responsibilities:
      language === 'ru'
        ? [
            'Разработка сложных интеграций с внешними API',
            'Проектирование архитектуры решений',
            'Руководство командой из 3 разработчиков',
            'Code review и менторство',
            'Общение с заказчиками и сбор требований',
            'Оптимизация производительности системы',
          ]
        : [
            'Developing complex integrations with external APIs',
            'Designing solution architecture',
            'Leading team of 3 developers',
            'Code review and mentoring',
            'Client communication and requirements gathering',
            'System performance optimization',
          ],
    technologies: ['Salesforce', 'Apex', 'LWC', 'SOQL', 'REST API', 'Marketing Cloud', 'Jenkins'],
  },
  {
    id: 'exp-3',
    period: language === 'ru' ? '2019 - 2021 (2 года)' : '2019 - 2021 (2 years)',
    title: language === 'ru' ? 'Salesforce Developer' : 'Salesforce Developer',
    company: 'CloudTech Services',
    description:
      language === 'ru'
        ? 'Разработка Lightning компонентов, настройка автоматизации процессов, внедрение Marketing Cloud'
        : 'Developing Lightning components, configuring process automation, implementing Marketing Cloud',
    order: 3,
    fullDescription:
      language === 'ru'
        ? 'Разработка и кастомизация Salesforce решений. Создание Lightning компонентов, настройка автоматизации, внедрение Marketing Cloud для email кампаний.'
        : 'Developing and customizing Salesforce solutions. Building Lightning components, configuring automation, implementing Marketing Cloud for email campaigns.',
    achievements:
      language === 'ru'
        ? [
            'Разработал 15+ переиспользуемых Lightning компонентов',
            'Автоматизировал бизнес-процессы для 3 отделов',
            'Внедрил Marketing Cloud с 20+ email journey',
            'Сократил ручной ввод данных на 40%',
          ]
        : [
            'Developed 15+ reusable Lightning components',
            'Automated business processes for 3 departments',
            'Implemented Marketing Cloud with 20+ email journeys',
            'Reduced manual data entry by 40%',
          ],
    responsibilities:
      language === 'ru'
        ? [
            'Разработка Lightning Web Components',
            'Создание Apex классов и триггеров',
            'Настройка Process Builder и Flow',
            'Внедрение Marketing Cloud',
            'Написание тестов (95% покрытие)',
            'Техническая документация',
          ]
        : [
            'Developing Lightning Web Components',
            'Creating Apex classes and triggers',
            'Configuring Process Builder and Flow',
            'Implementing Marketing Cloud',
            'Writing tests (95% coverage)',
            'Technical documentation',
          ],
    technologies: ['Salesforce', 'Apex', 'Lightning', 'SOQL', 'Marketing Cloud', 'Flow'],
  },
];
