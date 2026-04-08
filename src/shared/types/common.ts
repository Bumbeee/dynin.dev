// === ЯЗЫКИ И КАТЕГОРИИ ===
export type Language = 'ru' | 'en';
export type ViewMode = 'carousel' | 'grid';

export type ProjectCategory = 'salesforce' | 'golang';
export type SkillCategory = 'golang' | 'salesforce' | 'general';
export type SkillType = 'tech' | 'general';

// === ID И МЕТА-ПОЛЯ ===
export type EntityId = string;

export interface Timestamps {
  createdAt?: string;
  updatedAt?: string;
}

export interface Localizable {
  i18nKey?: string;
}