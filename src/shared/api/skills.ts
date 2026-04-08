// src/shared/api/skills.ts
import { supabase, type ApiResult } from './client';
import type { 
  Skill, SkillTranslation, SkillViewModel, 
  Language, SkillType, SkillCategory 
} from '@shared/types';

// === ЧТЕНИЕ ===
export async function getSkills(lang: Language): Promise<ApiResult<SkillViewModel[]>> {
  const {  skills, error: skillErr } = await supabase
    .from('skills')
    .select('*')
    .order('level', { ascending: false });

  if (skillErr) return { success: false, error: { code: skillErr.code, message: skillErr.message } };
  if (!skills) return { success: true, data: [] };

  const skillIds = skills.map(s => s.id);
  const {  translations, error: transErr } = await supabase
    .from('skill_translations')
    .select('*')
    .in('skill_id', skillIds)
    .eq('lang', lang);

  if (transErr) return { success: false, error: { code: transErr.code, message: transErr.message } };

  const transMap = new Map(translations?.map(t => [t.skill_id, t]));

  const viewModels: SkillViewModel[] = skills.map(s => {
    const t = transMap.get(s.id);
    return {
      id: s.id,
      name: s.name,
      type: s.type as SkillType,
      category: s.category as SkillCategory | undefined,
      level: s.level ?? undefined,
      iconName: s.icon_name ?? undefined,
      description: t?.description,
      detailedDescription: t?.detailed_description,
      achievements: t?.achievements,
      isGeneral: s.type === 'general',
      hasDetails: !!t?.detailed_description,
      createdAt: s.created_at,
      updatedAt: s.updated_at,
    };
  });

  return { success: true,  viewModels };
}

// === СОЗДАНИЕ ===
export interface CreateSkillInput {
  name: string;
  type: SkillType;
  category?: SkillCategory;
  level?: number;
  iconName?: string;
  translations: Record<Language, Omit<SkillTranslation, 'skillId' | 'lang'>>;
}

export async function createSkill(input: CreateSkillInput): Promise<ApiResult<Skill>> {
  const {  skill, error: skillErr } = await supabase
    .from('skills')
    .insert({
      name: input.name,
      type: input.type,
      category: input.category,
      level: input.level,
      icon_name: input.iconName,
    })
    .select()
    .single();

  if (skillErr) return { success: false, error: { code: skillErr.code, message: skillErr.message } };

  for (const [lang, trans] of Object.entries(input.translations) as [Language, any][]) {
    const { error: transErr } = await supabase.from('skill_translations').insert({
      skill_id: skill.id,
      lang,
      description: trans.description,
      detailed_description: trans.detailedDescription,
      achievements: trans.achievements,
    });
    if (transErr) {
      await supabase.from('skills').delete().eq('id', skill.id);
      return { success: false, error: { code: transErr.code, message: `Translation error (${lang}): ${transErr.message}` } };
    }
  }

  return { success: true,  skill };
}

// === ОБНОВЛЕНИЕ ===
export interface UpdateSkillInput {
  id: string;
  name?: string;
  type?: SkillType;
  category?: SkillCategory;
  level?: number;
  iconName?: string;
  translations?: Partial<Record<Language, Partial<Omit<SkillTranslation, 'skillId' | 'lang'>>>>;
}

export async function updateSkill(input: UpdateSkillInput): Promise<ApiResult<Skill>> {
  const updates: Record<string, any> = {};
  if (input.name !== undefined) updates.name = input.name;
  if (input.type !== undefined) updates.type = input.type;
  if (input.category !== undefined) updates.category = input.category;
  if (input.level !== undefined) updates.level = input.level;
  if (input.iconName !== undefined) updates.icon_name = input.iconName;

  if (Object.keys(updates).length > 0) {
    const { error: skillErr } = await supabase.from('skills').update(updates).eq('id', input.id);
    if (skillErr) return { success: false, error: { code: skillErr.code, message: skillErr.message } };
  }

  if (input.translations) {
    for (const [lang, trans] of Object.entries(input.translations) as [Language, any][]) {
      const transUpdates: Record<string, any> = {};
      if (trans.description !== undefined) transUpdates.description = trans.description;
      if (trans.detailedDescription !== undefined) transUpdates.detailed_description = trans.detailedDescription;
      if (trans.achievements !== undefined) transUpdates.achievements = trans.achievements;

      if (Object.keys(transUpdates).length > 0) {
        const { error: transErr } = await supabase
          .from('skill_translations')
          .update(transUpdates)
          .eq('skill_id', input.id)
          .eq('lang', lang);
        if (transErr) return { success: false, error: { code: transErr.code, message: `Translation error (${lang}): ${transErr.message}` } };
      }
    }
  }

  const { data, error } = await supabase.from('skills').select('*').eq('id', input.id).single();
  return error 
    ? { success: false, error: { code: error.code, message: error.message } }
    : { success: true,  data };
}

// === УДАЛЕНИЕ ===
export async function deleteSkill(id: string): Promise<ApiResult<void>> {
  const { error } = await supabase.from('skills').delete().eq('id', id);
  return error 
    ? { success: false, error: { code: error.code, message: error.message } }
    : { success: true,  undefined };
}