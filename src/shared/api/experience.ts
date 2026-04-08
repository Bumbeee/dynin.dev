// src/shared/api/experience.ts
import { supabase, type ApiResult } from './client';
import type { 
  Experience, ExperienceTranslation, ExperienceViewModel, Language 
} from '@shared/types';

// === ЧТЕНИЕ ===
export async function getExperience(lang: Language): Promise<ApiResult<ExperienceViewModel[]>> {
  const {  items, error: itemErr } = await supabase
    .from('experience')
    .select('*')
    .order('display_order', { ascending: true });

  if (itemErr) return { success: false, error: { code: itemErr.code, message: itemErr.message } };
  if (!items) return { success: true, data: [] };

  const itemIds = items.map(i => i.id);
  const {  translations, error: transErr } = await supabase
    .from('experience_translations')
    .select('*')
    .in('experience_id', itemIds)
    .eq('lang', lang);

  if (transErr) return { success: false, error: { code: transErr.code, message: transErr.message } };

  const transMap = new Map(translations?.map(t => [t.experience_id, t]));

  const viewModels: ExperienceViewModel[] = items.map(e => {
    const t = transMap.get(e.id);
    return {
      id: e.id,
      period: e.period,
      title: e.title,
      company: e.company,
      isCurrent: e.is_current,
      displayOrder: e.display_order,
      technologies: e.technologies || [],
      description: t?.description || '',
      fullDescription: t?.full_description,
      achievements: t?.achievements,
      responsibilities: t?.responsibilities,
      isCurrentlyLearning: e.is_current && e.title.toLowerCase().includes('learning'),
      createdAt: e.created_at,
      updatedAt: e.updated_at,
    };
  });

  return { success: true,  viewModels };
}

// === СОЗДАНИЕ ===
export interface CreateExperienceInput {
  period: string;
  title: string;
  company: string;
  isCurrent?: boolean;
  displayOrder?: number;
  technologies?: string[];
  translations: Record<Language, Omit<ExperienceTranslation, 'experienceId' | 'lang'>>;
}

export async function createExperience(input: CreateExperienceInput): Promise<ApiResult<Experience>> {
  const {  exp, error: expErr } = await supabase
    .from('experience')
    .insert({
      period: input.period,
      title: input.title,
      company: input.company,
      is_current: input.isCurrent ?? false,
      display_order: input.displayOrder ?? 0,
      technologies: input.technologies,
    })
    .select()
    .single();

  if (expErr) return { success: false, error: { code: expErr.code, message: expErr.message } };

  for (const [lang, trans] of Object.entries(input.translations) as [Language, any][]) {
    const { error: transErr } = await supabase.from('experience_translations').insert({
      experience_id: exp.id,
      lang,
      description: trans.description,
      full_description: trans.fullDescription,
      achievements: trans.achievements,
      responsibilities: trans.responsibilities,
    });
    if (transErr) {
      await supabase.from('experience').delete().eq('id', exp.id);
      return { success: false, error: { code: transErr.code, message: `Translation error (${lang}): ${transErr.message}` } };
    }
  }

  return { success: true,  exp };
}

// === ОБНОВЛЕНИЕ ===
export interface UpdateExperienceInput {
  id: string;
  period?: string;
  title?: string;
  company?: string;
  isCurrent?: boolean;
  displayOrder?: number;
  technologies?: string[];
  translations?: Partial<Record<Language, Partial<Omit<ExperienceTranslation, 'experienceId' | 'lang'>>>>;
}

export async function updateExperience(input: UpdateExperienceInput): Promise<ApiResult<Experience>> {
  const updates: Record<string, any> = {};
  if (input.period !== undefined) updates.period = input.period;
  if (input.title !== undefined) updates.title = input.title;
  if (input.company !== undefined) updates.company = input.company;
  if (input.isCurrent !== undefined) updates.is_current = input.isCurrent;
  if (input.displayOrder !== undefined) updates.display_order = input.displayOrder;
  if (input.technologies !== undefined) updates.technologies = input.technologies;

  if (Object.keys(updates).length > 0) {
    const { error: expErr } = await supabase.from('experience').update(updates).eq('id', input.id);
    if (expErr) return { success: false, error: { code: expErr.code, message: expErr.message } };
  }

  if (input.translations) {
    for (const [lang, trans] of Object.entries(input.translations) as [Language, any][]) {
      const transUpdates: Record<string, any> = {};
      if (trans.description !== undefined) transUpdates.description = trans.description;
      if (trans.fullDescription !== undefined) transUpdates.full_description = trans.fullDescription;
      if (trans.achievements !== undefined) transUpdates.achievements = trans.achievements;
      if (trans.responsibilities !== undefined) transUpdates.responsibilities = trans.responsibilities;

      if (Object.keys(transUpdates).length > 0) {
        const { error: transErr } = await supabase
          .from('experience_translations')
          .update(transUpdates)
          .eq('experience_id', input.id)
          .eq('lang', lang);
        if (transErr) return { success: false, error: { code: transErr.code, message: `Translation error (${lang}): ${transErr.message}` } };
      }
    }
  }

  const { data, error } = await supabase.from('experience').select('*').eq('id', input.id).single();
  return error 
    ? { success: false, error: { code: error.code, message: error.message } }
    : { success: true,  data };
}

// === УДАЛЕНИЕ ===
export async function deleteExperience(id: string): Promise<ApiResult<void>> {
  const { error } = await supabase.from('experience').delete().eq('id', id);
  return error 
    ? { success: false, error: { code: error.code, message: error.message } }
    : { success: true,  undefined };
}