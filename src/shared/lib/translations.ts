import type { ContentEntry, ContentNamespace, Language, ContentMap } from '@shared/types';

// === ПЛОСКИЙ СПИСОК ВСЕХ СТРОК ===
export const CONTENT_ENTRIES: ContentEntry[] = [
  // Nav
  { id: 'nav-home', namespace: 'nav', key: 'home', lang: 'ru', value: 'Главная' },
  { id: 'nav-home', namespace: 'nav', key: 'home', lang: 'en', value: 'Home' },
  { id: 'nav-skills', namespace: 'nav', key: 'skills', lang: 'ru', value: 'Навыки' },
  { id: 'nav-skills', namespace: 'nav', key: 'skills', lang: 'en', value: 'Skills' },
  { id: 'nav-experience', namespace: 'nav', key: 'experience', lang: 'ru', value: 'Опыт' },
  { id: 'nav-experience', namespace: 'nav', key: 'experience', lang: 'en', value: 'Experience' },
  { id: 'nav-projects', namespace: 'nav', key: 'projects', lang: 'ru', value: 'Проекты' },
  { id: 'nav-projects', namespace: 'nav', key: 'projects', lang: 'en', value: 'Projects' },
  { id: 'nav-contact', namespace: 'nav', key: 'contact', lang: 'ru', value: 'Контакты' },
  { id: 'nav-contact', namespace: 'nav', key: 'contact', lang: 'en', value: 'Contact' },
  { id: 'nav-contactBtn', namespace: 'nav', key: 'contactBtn', lang: 'ru', value: 'Связаться' },
  { id: 'nav-contactBtn', namespace: 'nav', key: 'contactBtn', lang: 'en', value: 'Contact Me' },
  { id: 'nav-admin', namespace: 'nav', key: 'admin', lang: 'ru', value: 'Админ-панель' },
  { id: 'nav-admin', namespace: 'nav', key: 'admin', lang: 'en', value: 'Admin Panel' },
  
  // Hero
  { id: 'hero-badge', namespace: 'hero', key: 'badge', lang: 'ru', value: 'Открыт для новых возможностей' },
  { id: 'hero-badge', namespace: 'hero', key: 'badge', lang: 'en', value: 'Open to new opportunities' },
  { id: 'hero-greeting', namespace: 'hero', key: 'greeting', lang: 'ru', value: 'Привет, я' },
  { id: 'hero-greeting', namespace: 'hero', key: 'greeting', lang: 'en', value: "Hi, I'm" },
  { id: 'hero-description', namespace: 'hero', key: 'description', lang: 'ru', value: 'Salesforce Developer с 5-летним опытом, сейчас осваиваю Golang для перехода в backend разработку. Специализируюсь на интеграциях, автоматизации бизнес-процессов и создании масштабируемых решений.' },
  { id: 'hero-description', namespace: 'hero', key: 'description', lang: 'en', value: 'Salesforce Developer with 5 years of experience, currently learning Golang for backend development transition. Specializing in integrations, business process automation, and scalable solutions.' },
  { id: 'hero-discussProject', namespace: 'hero', key: 'discussProject', lang: 'ru', value: 'Обсудить проект' },
  { id: 'hero-discussProject', namespace: 'hero', key: 'discussProject', lang: 'en', value: 'Discuss Project' },
  { id: 'hero-downloadCV', namespace: 'hero', key: 'downloadCV', lang: 'ru', value: 'Скачать резюме' },
  { id: 'hero-downloadCV', namespace: 'hero', key: 'downloadCV', lang: 'en', value: 'Download CV' },
  { id: 'hero-inProgress', namespace: 'hero', key: 'inProgress', lang: 'ru', value: 'В процессе:' },
  { id: 'hero-inProgress', namespace: 'hero', key: 'inProgress', lang: 'en', value: 'In Progress:' },
  { id: 'hero-learningGolang', namespace: 'hero', key: 'learningGolang', lang: 'ru', value: 'Активно изучаю Golang и создаю pet-проекты для портфолио' },
  { id: 'hero-learningGolang', namespace: 'hero', key: 'learningGolang', lang: 'en', value: 'Actively learning Golang and building pet projects for portfolio' },
  
  // Stats
  { id: 'stats-yearsInIT', namespace: 'stats', key: 'yearsInIT', lang: 'ru', value: 'Лет в Salesforce' },
  { id: 'stats-yearsInIT', namespace: 'stats', key: 'yearsInIT', lang: 'en', value: 'Years in Salesforce' },
  { id: 'stats-projects', namespace: 'stats', key: 'projects', lang: 'ru', value: 'Проектов' },
  { id: 'stats-projects', namespace: 'stats', key: 'projects', lang: 'en', value: 'Projects' },
  { id: 'stats-clients', namespace: 'stats', key: 'clients', lang: 'ru', value: 'Довольных клиентов' },
  { id: 'stats-clients', namespace: 'stats', key: 'clients', lang: 'en', value: 'Happy Clients' },
  
  // Skills
  { id: 'skills-title', namespace: 'skills', key: 'title', lang: 'ru', value: 'Технологический стек' },
  { id: 'skills-title', namespace: 'skills', key: 'title', lang: 'en', value: 'Technology Stack' },
  { id: 'skills-subtitle', namespace: 'skills', key: 'subtitle', lang: 'ru', value: 'Текущие навыки и направление развития' },
  { id: 'skills-subtitle', namespace: 'skills', key: 'subtitle', lang: 'en', value: 'Current skills and development direction' },
  { id: 'skills-learning', namespace: 'skills', key: 'learning', lang: 'ru', value: '(Изучаю)' },
  { id: 'skills-learning', namespace: 'skills', key: 'learning', lang: 'en', value: '(Learning)' },
  { id: 'skills-general', namespace: 'skills', key: 'general', lang: 'ru', value: 'Общие навыки' },
  { id: 'skills-general', namespace: 'skills', key: 'general', lang: 'en', value: 'General Skills' },
  { id: 'skills-generalDesc', namespace: 'skills', key: 'generalDesc', lang: 'ru', value: 'Софт скиллы и методологии разработки' },
  { id: 'skills-generalDesc', namespace: 'skills', key: 'generalDesc', lang: 'en', value: 'Soft skills and development methodologies' },
  { id: 'skills-filterBySkill', namespace: 'skills', key: 'filterBySkill', lang: 'ru', value: 'Фильтр по навыку' },
  { id: 'skills-filterBySkill', namespace: 'skills', key: 'filterBySkill', lang: 'en', value: 'Filter by Skill' },
  { id: 'skills-allProjects', namespace: 'skills', key: 'allProjects', lang: 'ru', value: 'Все проекты' },
  { id: 'skills-allProjects', namespace: 'skills', key: 'allProjects', lang: 'en', value: 'All Projects' },
  { id: 'skills-softSkills', namespace: 'skills', key: 'softSkills', lang: 'ru', value: 'Софт скиллы' },
  { id: 'skills-softSkills', namespace: 'skills', key: 'softSkills', lang: 'en', value: 'Soft Skills' },
  
  // GeneralSkills
  { id: 'generalSkills-title', namespace: 'generalSkills', key: 'title', lang: 'ru', value: 'Общие навыки' },
  { id: 'generalSkills-title', namespace: 'generalSkills', key: 'title', lang: 'en', value: 'General Skills' },
  { id: 'generalSkills-subtitle', namespace: 'generalSkills', key: 'subtitle', lang: 'ru', value: 'Софт скиллы и методологии разработки' },
  { id: 'generalSkills-subtitle', namespace: 'generalSkills', key: 'subtitle', lang: 'en', value: 'Soft skills and development methodologies' },
  
  // Experience
  { id: 'experience-title', namespace: 'experience', key: 'title', lang: 'ru', value: 'Карьерный путь' },
  { id: 'experience-title', namespace: 'experience', key: 'title', lang: 'en', value: 'Career Path' },
  { id: 'experience-subtitle', namespace: 'experience', key: 'subtitle', lang: 'ru', value: 'Мой профессиональный опыт' },
  { id: 'experience-subtitle', namespace: 'experience', key: 'subtitle', lang: 'en', value: 'My professional experience' },
  { id: 'experience-now', namespace: 'experience', key: 'now', lang: 'ru', value: 'Сейчас' },
  { id: 'experience-now', namespace: 'experience', key: 'now', lang: 'en', value: 'Now' },
  { id: 'experience-learningGolang', namespace: 'experience', key: 'learningGolang', lang: 'ru', value: 'Изучение Golang' },
  { id: 'experience-learningGolang', namespace: 'experience', key: 'learningGolang', lang: 'en', value: 'Learning Golang' },
  { id: 'experience-selfLearning', namespace: 'experience', key: 'selfLearning', lang: 'ru', value: 'Самостоятельное обучение' },
  { id: 'experience-selfLearning', namespace: 'experience', key: 'selfLearning', lang: 'en', value: 'Self-learning' },
  { id: 'experience-golangDesc', namespace: 'experience', key: 'golangDesc', lang: 'ru', value: 'Активно изучаю Golang для перехода в backend разработку. Создаю pet-проекты: REST API, микросервисы, работа с базами данных' },
  { id: 'experience-golangDesc', namespace: 'experience', key: 'golangDesc', lang: 'en', value: 'Actively learning Golang for backend development transition. Building pet projects: REST APIs, microservices, database operations' },
  { id: 'experience-seniorDev', namespace: 'experience', key: 'seniorDev', lang: 'ru', value: 'Senior Salesforce Developer' },
  { id: 'experience-seniorDev', namespace: 'experience', key: 'seniorDev', lang: 'en', value: 'Senior Salesforce Developer' },
  { id: 'experience-seniorDesc', namespace: 'experience', key: 'seniorDesc', lang: 'ru', value: 'Разработка сложных интеграций, руководство командой из 3 разработчиков, архитектура решений для Enterprise клиентов' },
  { id: 'experience-seniorDesc', namespace: 'experience', key: 'seniorDesc', lang: 'en', value: 'Developing complex integrations, leading a team of 3 developers, architecting Enterprise solutions' },
  { id: 'experience-developer', namespace: 'experience', key: 'developer', lang: 'ru', value: 'Salesforce Developer' },
  { id: 'experience-developer', namespace: 'experience', key: 'developer', lang: 'en', value: 'Salesforce Developer' },
  { id: 'experience-developerDesc', namespace: 'experience', key: 'developerDesc', lang: 'ru', value: 'Разработка Lightning компонентов, настройка автоматизации процессов, внедрение Marketing Cloud' },
  { id: 'experience-developerDesc', namespace: 'experience', key: 'developerDesc', lang: 'en', value: 'Developing Lightning components, configuring process automation, implementing Marketing Cloud' },
  
  // Projects
  { id: 'projects-title', namespace: 'projects', key: 'title', lang: 'ru', value: 'Портфолио проектов' },
  { id: 'projects-title', namespace: 'projects', key: 'title', lang: 'en', value: 'Project Portfolio' },
  { id: 'projects-subtitle', namespace: 'projects', key: 'subtitle', lang: 'ru', value: 'Реализованные решения и pet-проекты' },
  { id: 'projects-subtitle', namespace: 'projects', key: 'subtitle', lang: 'en', value: 'Completed solutions and pet projects' },
  { id: 'projects-addProject', namespace: 'projects', key: 'addProject', lang: 'ru', value: 'Добавить проект' },
  { id: 'projects-addProject', namespace: 'projects', key: 'addProject', lang: 'en', value: 'Add Project' },
  { id: 'projects-addProjectTitle', namespace: 'projects', key: 'addProjectTitle', lang: 'ru', value: 'Добавить Golang проект' },
  { id: 'projects-addProjectTitle', namespace: 'projects', key: 'addProjectTitle', lang: 'en', value: 'Add Golang Project' },
  { id: 'projects-projectName', namespace: 'projects', key: 'projectName', lang: 'ru', value: 'Название проекта' },
  { id: 'projects-projectName', namespace: 'projects', key: 'projectName', lang: 'en', value: 'Project Name' },
  { id: 'projects-projectNamePlaceholder', namespace: 'projects', key: 'projectNamePlaceholder', lang: 'ru', value: 'REST API для магазина' },
  { id: 'projects-projectNamePlaceholder', namespace: 'projects', key: 'projectNamePlaceholder', lang: 'en', value: 'REST API for Store' },
  { id: 'projects-description', namespace: 'projects', key: 'description', lang: 'ru', value: 'Описание' },
  { id: 'projects-description', namespace: 'projects', key: 'description', lang: 'en', value: 'Description' },
  { id: 'projects-descriptionPlaceholder', namespace: 'projects', key: 'descriptionPlaceholder', lang: 'ru', value: 'Описание проекта и чему научились' },
  { id: 'projects-descriptionPlaceholder', namespace: 'projects', key: 'descriptionPlaceholder', lang: 'en', value: 'Project description and learnings' },
  { id: 'projects-technologies', namespace: 'projects', key: 'technologies', lang: 'ru', value: 'Технологии (через запятую)' },
  { id: 'projects-technologies', namespace: 'projects', key: 'technologies', lang: 'en', value: 'Technologies (comma-separated)' },
  { id: 'projects-technologiesPlaceholder', namespace: 'projects', key: 'technologiesPlaceholder', lang: 'ru', value: 'Golang, PostgreSQL, Docker' },
  { id: 'projects-technologiesPlaceholder', namespace: 'projects', key: 'technologiesPlaceholder', lang: 'en', value: 'Golang, PostgreSQL, Docker' },
  { id: 'projects-githubUrl', namespace: 'projects', key: 'githubUrl', lang: 'ru', value: 'GitHub URL (опционально)' },
  { id: 'projects-githubUrl', namespace: 'projects', key: 'githubUrl', lang: 'en', value: 'GitHub URL (optional)' },
  { id: 'projects-githubUrlPlaceholder', namespace: 'projects', key: 'githubUrlPlaceholder', lang: 'ru', value: 'https://github.com/username/project' },
  { id: 'projects-githubUrlPlaceholder', namespace: 'projects', key: 'githubUrlPlaceholder', lang: 'en', value: 'https://github.com/username/project' },
  { id: 'projects-addBtn', namespace: 'projects', key: 'addBtn', lang: 'ru', value: 'Добавить проект' },
  { id: 'projects-addBtn', namespace: 'projects', key: 'addBtn', lang: 'en', value: 'Add Project' },
  { id: 'projects-noProjects', namespace: 'projects', key: 'noProjects', lang: 'ru', value: 'Пока нет проектов' },
  { id: 'projects-noProjects', namespace: 'projects', key: 'noProjects', lang: 'en', value: 'No projects yet' },
  { id: 'projects-addFirstProject', namespace: 'projects', key: 'addFirstProject', lang: 'ru', value: 'Добавить первый проект' },
  { id: 'projects-addFirstProject', namespace: 'projects', key: 'addFirstProject', lang: 'en', value: 'Add first project' },
  { id: 'projects-viewOnGithub', namespace: 'projects', key: 'viewOnGithub', lang: 'ru', value: 'Посмотреть на GitHub' },
  { id: 'projects-viewOnGithub', namespace: 'projects', key: 'viewOnGithub', lang: 'en', value: 'View on GitHub' },
  { id: 'projects-moreDetails', namespace: 'projects', key: 'moreDetails', lang: 'ru', value: 'Подробнее' },
  { id: 'projects-moreDetails', namespace: 'projects', key: 'moreDetails', lang: 'en', value: 'More Details' },
  { id: 'projects-duration', namespace: 'projects', key: 'duration', lang: 'ru', value: 'Длительность' },
  { id: 'projects-duration', namespace: 'projects', key: 'duration', lang: 'en', value: 'Duration' },
  { id: 'projects-team', namespace: 'projects', key: 'team', lang: 'ru', value: 'Команда' },
  { id: 'projects-team', namespace: 'projects', key: 'team', lang: 'en', value: 'Team' },
  { id: 'projects-status', namespace: 'projects', key: 'status', lang: 'ru', value: 'Статус' },
  { id: 'projects-status', namespace: 'projects', key: 'status', lang: 'en', value: 'Status' },
  
  // Contact
  { id: 'contact-title', namespace: 'contact', key: 'title', lang: 'ru', value: 'Давайте работать вместе' },
  { id: 'contact-title', namespace: 'contact', key: 'title', lang: 'en', value: "Let's Work Together" },
  { id: 'contact-subtitle', namespace: 'contact', key: 'subtitle', lang: 'ru', value: 'Ищу возможности для роста в Golang разработке или интересные Salesforce прокты' },
  { id: 'contact-subtitle', namespace: 'contact', key: 'subtitle', lang: 'en', value: 'Looking for opportunities in Golang development or interesting Salesforce projects' },
  { id: 'contact-contactsTitle', namespace: 'contact', key: 'contactsTitle', lang: 'ru', value: 'Выберите способ связи' },
  { id: 'contact-contactsTitle', namespace: 'contact', key: 'contactsTitle', lang: 'en', value: 'Choose Contact Method' },
  { id: 'contact-contactsDesc', namespace: 'contact', key: 'contactsDesc', lang: 'ru', value: 'Выберите удобный для вас способ связи со мной' },
  { id: 'contact-contactsDesc', namespace: 'contact', key: 'contactsDesc', lang: 'en', value: 'Choose your preferred way to contact me' },
  
  // Admin (сокращённо для примера, добавь остальные по аналогии)
  { id: 'admin-title', namespace: 'admin', key: 'title', lang: 'ru', value: 'Админ-панель' },
  { id: 'admin-title', namespace: 'admin', key: 'title', lang: 'en', value: 'Admin Panel' },
  { id: 'admin-password', namespace: 'admin', key: 'password', lang: 'ru', value: 'Пароль' },
  { id: 'admin-password', namespace: 'admin', key: 'password', lang: 'en', value: 'Password' },
  { id: 'admin-login', namespace: 'admin', key: 'login', lang: 'ru', value: 'Войти' },
  { id: 'admin-login', namespace: 'admin', key: 'login', lang: 'en', value: 'Login' },
  { id: 'admin-logout', namespace: 'admin', key: 'logout', lang: 'ru', value: 'Выйти' },
  { id: 'admin-logout', namespace: 'admin', key: 'logout', lang: 'en', value: 'Logout' },
  { id: 'admin-save', namespace: 'admin', key: 'save', lang: 'ru', value: 'Сохранить' },
  { id: 'admin-save', namespace: 'admin', key: 'save', lang: 'en', value: 'Save' },
  { id: 'admin-cancel', namespace: 'admin', key: 'cancel', lang: 'ru', value: 'Отмена' },
  { id: 'admin-cancel', namespace: 'admin', key: 'cancel', lang: 'en', value: 'Cancel' },
  // ... добавь остальные ключи admin по аналогии
];

// === ХЕЛПЕР ДЛЯ КОМПОНЕНТОВ ===
export function getContentMap<T extends ContentNamespace>(
  namespace: T, 
  lang: Language
): ContentMap<T> {
  const entries = CONTENT_ENTRIES.filter(e => e.namespace === namespace && e.lang === lang);
  return entries.reduce((acc, e) => {
    (acc as Record<string, string>)[e.key] = e.value;
    return acc;
  }, {} as Record<string, string>) as ContentMap<T>;
}

// === LEGACY (для старого кода) ===
/** @deprecated Используй getContentMap<'nav'>('nav', lang) */
export const translations: Record<Language, Record<ContentNamespace, Record<string, string>>> = {
  ru: {
    nav: getContentMap('nav', 'ru'),
    hero: getContentMap('hero', 'ru'),
    stats: getContentMap('stats', 'ru'),
    skills: getContentMap('skills', 'ru'),
    generalSkills: getContentMap('generalSkills', 'ru'),
    experience: getContentMap('experience', 'ru'),
    projects: getContentMap('projects', 'ru'),
    contact: getContentMap('contact', 'ru'),
    admin: getContentMap('admin', 'ru'),
  } as any,
  en: {
    nav: getContentMap('nav', 'en'),
    hero: getContentMap('hero', 'en'),
    stats: getContentMap('stats', 'en'),
    skills: getContentMap('skills', 'en'),
    generalSkills: getContentMap('generalSkills', 'en'),
    experience: getContentMap('experience', 'en'),
    projects: getContentMap('projects', 'en'),
    contact: getContentMap('contact', 'en'),
    admin: getContentMap('admin', 'en'),
  } as any,
};