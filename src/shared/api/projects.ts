// src/shared/api/projects.ts
import { supabase, handleSupabaseResponse, type ApiResult } from './client';
import type { 
  Project, ProjectTranslation, ProjectViewModel, 
  Language, ProjectCategory 
} from '@shared/types';

// === ЧТЕНИЕ ===

/** Получить все проекты с переводами для языка */
export async function getProjects(lang: Language): Promise<ApiResult<ProjectViewModel[]>> {
  // 1. Загружаем базовые данные
  const { data: projects, error: projErr } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  if (projErr) return { success: false, error: { code: projErr.code, message: projErr.message } };
  if (!projects) return { success: true, data: [] };

  // 2. Загружаем переводы
  const projectIds = projects.map(p => p.id);
  const { data: translations, error: transErr } = await supabase
    .from('project_translations')
    .select('*')
    .in('project_id', projectIds)
    .eq('lang', lang);

  if (transErr) return { success: false, error: { code: transErr.code, message: transErr.message } };

  // 3. Объединяем
  const transMap = new Map(translations?.map(t => [t.project_id, t]));
  
  const viewModels: ProjectViewModel[] = projects.map(p => {
    const t = transMap.get(p.id);
    return {
      id: p.id,
      category: p.category as ProjectCategory,
      featured: p.featured,
      imageUrl: p.image_url,
      githubUrl: p.github_url,
      demoUrl: p.demo_url,
      tags: p.tags || [],
      technologies: p.technologies || [],
      skillKeys: p.skill_keys || [],
      title: t?.title || '',
      description: t?.description || '',
      fullDescription: t?.full_description,
      impact: t?.impact,
      duration: t?.duration,
      team: t?.team,
      status: t?.status,
      achievements: t?.achievements,
      isFeatured: p.featured,
      hasDetails: !!t?.full_description,
    };
  });

  return { success: true, data: viewModels };
}

/** Получить один проект по ID */
export async function getProjectById(id: string, lang: Language): Promise<ApiResult<ProjectViewModel>> {
  const { data: project, error } = await supabase
    .from('projects')
    .select(`
      *,
      project_translations (
        title, description, full_description, impact, duration, team, status, achievements
      )
    `)
    .eq('id', id)
    .eq('project_translations.lang', lang)
    .single();

  if (error) return { success: false, error: { code: error.code, message: error.message } };
  if (!project) return { success: false, error: { code: 'NOT_FOUND', message: 'Project not found' } };

  const t = project.project_translations?.[0];
  
  const viewModel: ProjectViewModel = {
    id: project.id,
    category: project.category as ProjectCategory,
    featured: project.featured,
    imageUrl: project.image_url,
    githubUrl: project.github_url,
    demoUrl: project.demo_url,
    tags: project.tags || [],
    technologies: project.technologies || [],
    skillKeys: project.skill_keys || [],
    title: t?.title || '',
    description: t?.description || '',
    fullDescription: t?.full_description,
    impact: t?.impact,
    duration: t?.duration,
    team: t?.team,
    status: t?.status,
    achievements: t?.achievements,
    isFeatured: project.featured,
    hasDetails: !!t?.full_description,
  };

  return { success: true, data: viewModel };
}

// === СОЗДАНИЕ ===

export interface CreateProjectInput {
  category: ProjectCategory;
  featured?: boolean;
  imageUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
  tags?: string[];
  technologies?: string[];
  skillKeys?: string[];
  translations: Record<Language, Omit<ProjectTranslation, 'projectId' | 'lang'>>;
}

export async function createProject(input: CreateProjectInput): Promise<ApiResult<Project>> {
  // 1. Создаём базовую запись
  const { data: project, error: projErr } = await supabase
    .from('projects')
    .insert({
      category: input.category,
      featured: input.featured || false,
      image_url: input.imageUrl,
      github_url: input.githubUrl,
      demo_url: input.demoUrl,
      tags: input.tags,
      technologies: input.technologies,
      skill_keys: input.skillKeys,
    })
    .select()
    .single();

  if (projErr) return { success: false, error: { code: projErr.code, message: projErr.message } };

  // 2. Создаём переводы
  for (const [lang, trans] of Object.entries(input.translations) as [Language, any][]) {
    const { error: transErr } = await supabase.from('project_translations').insert({
      project_id: project.id,
      lang,
      title: trans.title,
      description: trans.description,
      full_description: trans.fullDescription,
      impact: trans.impact,
      duration: trans.duration,
      team: trans.team,
      status: trans.status,
      achievements: trans.achievements,
    });
    if (transErr) {
      // Откат: удаляем проект, если не удалось создать перевод
      await supabase.from('projects').delete().eq('id', project.id);
      return { success: false, error: { code: transErr.code, message: `Translation error (${lang}): ${transErr.message}` } };
    }
  }

  return { success: true, data: project };
}

// === ОБНОВЛЕНИЕ ===

export interface UpdateProjectInput {
  id: string;
  category?: ProjectCategory;
  featured?: boolean;
  imageUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
  tags?: string[];
  technologies?: string[];
  skillKeys?: string[];
  translations?: Partial<Record<Language, Partial<Omit<ProjectTranslation, 'projectId' | 'lang'>>>>;
}

export async function updateProject(input: UpdateProjectInput): Promise<ApiResult<Project>> {
  // 1. Обновляем базовые поля
  const updates: Record<string, any> = {};
  if (input.category !== undefined) updates.category = input.category;
  if (input.featured !== undefined) updates.featured = input.featured;
  if (input.imageUrl !== undefined) updates.image_url = input.imageUrl;
  if (input.githubUrl !== undefined) updates.github_url = input.githubUrl;
  if (input.demoUrl !== undefined) updates.demo_url = input.demoUrl;
  if (input.tags !== undefined) updates.tags = input.tags;
  if (input.technologies !== undefined) updates.technologies = input.technologies;
  if (input.skillKeys !== undefined) updates.skill_keys = input.skillKeys;

  if (Object.keys(updates).length > 0) {
    const { error: projErr } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', input.id);
    if (projErr) return { success: false, error: { code: projErr.code, message: projErr.message } };
  }

  // 2. Обновляем переводы
  if (input.translations) {
    for (const [lang, trans] of Object.entries(input.translations) as [Language, any][]) {
      const updateFields: Record<string, any> = {};
      if (trans.title !== undefined) updateFields.title = trans.title;
      if (trans.description !== undefined) updateFields.description = trans.description;
      if (trans.fullDescription !== undefined) updateFields.full_description = trans.fullDescription;
      if (trans.impact !== undefined) updateFields.impact = trans.impact;
      if (trans.duration !== undefined) updateFields.duration = trans.duration;
      if (trans.team !== undefined) updateFields.team = trans.team;
      if (trans.status !== undefined) updateFields.status = trans.status;
      if (trans.achievements !== undefined) updateFields.achievements = trans.achievements;

      if (Object.keys(updateFields).length > 0) {
        const { error: transErr } = await supabase
          .from('project_translations')
          .update(updateFields)
          .eq('project_id', input.id)
          .eq('lang', lang);
        if (transErr) return { success: false, error: { code: transErr.code, message: `Translation error (${lang}): ${transErr.message}` } };
      }
    }
  }

  // Возвращаем обновлённый проект
  const { data, error } = await supabase.from('projects').select('*').eq('id', input.id).single();
  if (error) return { success: false, error: { code: error.code, message: error.message } };
  
  return { success: true, data };
}

// === УДАЛЕНИЕ ===

export async function deleteProject(id: string): Promise<ApiResult<void>> {
  // Благодаря ON DELETE CASCADE, переводы удалятся автоматически
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) return { success: false, error: { code: error.code, message: error.message } };
  return { success: true, data: undefined };
}