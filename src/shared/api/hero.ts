// src/shared/api/hero.ts
import { supabase, type ApiResult } from './client';
import type { HeroContent, HeroViewModel, Language } from '@shared/types';

const HERO_ID = '00000000-0000-0000-0000-000000000001';

// === ЧТЕНИЕ ===`
export async function getHeroContent(lang: Language): Promise<ApiResult<HeroViewModel>> {
  const {  data, error } = await supabase
    .from('hero_content')
    .select('*')
    .eq('id', HERO_ID)
    .single();

  if (error) return { success: false, error: { code: error.code, message: error.message } };
  if (!data) return { success: false, error: { code: 'NOT_FOUND', message: 'Hero content not found' } };

  const viewModel: HeroViewModel = {
    id: data.id,
    name: lang === 'ru' ? data.name_ru : data.name_en,
    title: data.title,
    description: lang === 'ru' ? data.description_ru : data.description_en,
    inProgressText: lang === 'ru' ? data.in_progress_text_ru : data.in_progress_text_en,
    availabilityStatus: data.availability_status,
    yearsInIt: data.years_in_it,
    projectsCount: data.projects_count,
    clientsCount: data.clients_count,
    updatedAt: data.updated_at,
  };

  return { success: true,  viewModel };
}

// === ОБНОВЛЕНИЕ (Upsert) ===
export interface UpdateHeroInput {
  nameRu?: string;
  nameEn?: string;
  title?: string;
  descriptionRu?: string;
  descriptionEn?: string;
  inProgressTextRu?: string;
  inProgressTextEn?: string;
  availabilityStatus?: string;
  yearsInIt?: number;
  projectsCount?: number;
  clientsCount?: number;
}

export async function updateHeroContent(input: UpdateHeroInput): Promise<ApiResult<HeroViewModel>> {
  const updates: Record<string, any> = { id: HERO_ID };
  if (input.nameRu !== undefined) updates.name_ru = input.nameRu;
  if (input.nameEn !== undefined) updates.name_en = input.nameEn;
  if (input.title !== undefined) updates.title = input.title;
  if (input.descriptionRu !== undefined) updates.description_ru = input.descriptionRu;
  if (input.descriptionEn !== undefined) updates.description_en = input.descriptionEn;
  if (input.inProgressTextRu !== undefined) updates.in_progress_text_ru = input.inProgressTextRu;
  if (input.inProgressTextEn !== undefined) updates.in_progress_text_en = input.inProgressTextEn;
  if (input.availabilityStatus !== undefined) updates.availability_status = input.availabilityStatus;
  if (input.yearsInIt !== undefined) updates.years_in_it = input.yearsInIt;
  if (input.projectsCount !== undefined) updates.projects_count = input.projectsCount;
  if (input.clientsCount !== undefined) updates.clients_count = input.clientsCount;

  const { data, error } = await supabase
    .from('hero_content')
    .upsert(updates, { onConflict: 'id' })
    .select()
    .single();

  if (error) return { success: false, error: { code: error.code, message: error.message } };

  // Возвращаем ViewModel для RU (или можно сделать динамически, но для админки удобнее вернуть сырые данные)
  const viewModel: HeroViewModel = {
    id: data.id,
    name: data.name_ru,
    title: data.title,
    description: data.description_ru,
    inProgressText: data.in_progress_text_ru,
    availabilityStatus: data.availability_status,
    yearsInIt: data.years_in_it,
    projectsCount: data.projects_count,
    clientsCount: data.clients_count,
    updatedAt: data.updated_at,
  };

  return { success: true,  viewModel };
}