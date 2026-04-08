import type { EntityId, Timestamps, Language, SkillType, SkillCategory } from './common';

export interface Skill extends Timestamps {
  id: EntityId;
  name: string;
  type: SkillType;
  category?: SkillCategory;
  level?: number;
  iconName?: string;
}

export interface SkillTranslation {
  skillId: EntityId;
  lang: Language;
  
  description?: string;
  detailedDescription?: string;
  achievements?: string[];
}

export interface SkillViewModel extends Skill, Omit<SkillTranslation, 'skillId' | 'lang'> {
  isGeneral: boolean;
  hasDetails: boolean;
}