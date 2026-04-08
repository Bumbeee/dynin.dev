// === COMMON ===
export type { 
  Language, ViewMode, 
  ProjectCategory, SkillCategory, SkillType,
  EntityId, Timestamps, Localizable 
} from './common';

// === ENTITIES ===
export type { 
  Project, ProjectTranslation, ProjectViewModel 
} from './project';
export type { 
  Skill, SkillTranslation, SkillViewModel 
} from './skill';
export type { 
  Experience, ExperienceTranslation, ExperienceViewModel 
} from './experience';

// === CONTENT & I18N ===
export type { 
  ContentNamespace, ContentKey, ContentEntry, ContentMap 
} from './content';

// === OTHER ===
export type { HeroContent, HeroViewModel } from './hero';
export type { Contact, ContactTranslation, ContactViewModel } from './contact';
export type { LucideIconName, IconProps } from './icons';

// === API ===
export type { ApiResponse, ApiError, QueryResult } from './api';