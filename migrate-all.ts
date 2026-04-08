// migrate-all.ts
import * as dotenv from 'dotenv';
import * as path from 'path';

// Загружаем .env.local вручную для Node.js
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

import { createClient } from '@supabase/supabase-js';
import { getInitialProjects } from './src/shared/lib/projects';
import { translations } from './src/shared/lib/translations';
import { getInitialSkills, getInitialGeneralSkills, getInitialExperience, getInitialHeroContent } from './src/shared/lib/content';
import type { Language } from './src/shared/types';

// === КЛИЕНТ SUPABASE ===
// Для миграций используем service_role ключ (обходит RLS)
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase environment variables:');
  console.error('  VITE_SUPABASE_URL:', supabaseUrl ? '[OK]' : 'undefined');
  console.error('  SUPABASE_SERVICE_ROLE_KEY:', process.env.SUPABASE_SERVICE_ROLE_KEY ? '[OK]' : 'undefined');
  console.error('  VITE_SUPABASE_ANON_KEY:', process.env.VITE_SUPABASE_ANON_KEY ? '[OK]' : 'undefined');
  console.error('\n💡 Решение:');
  console.error('  1. Проверь файл .env.local');
  console.error('  2. Для миграций добавь SUPABASE_SERVICE_ROLE_KEY (без префикса VITE_)');
  console.error('  3. Скопируй ключ из Supabase Dashboard → Settings → API → Service Role');
  process.exit(1);
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false } // Отключаем сохранение сессии для скрипта
});

// === ВСПОМОГАТЕЛЬНАЯ ФУНКЦИЯ: проверка ошибки ===
function handleError(error: any, context: string) {
  if (error) {
    console.error(`❌ ${context}:`, error.message, error.hint || '');
    return true;
  }
  return false;
}

// === PROJECTS ===
async function migrateProjects() {
  console.log('📦 Миграция проектов...');
  
  const projectsRu = getInitialProjects('ru');
  const projectsEn = getInitialProjects('en');
  
  for (let i = 0; i < projectsRu.length; i++) {
    const pRu = projectsRu[i];
    const pEn = projectsEn[i];
    
    // 1. Базовая запись (язык-независимые поля)
    const {  project, error: pErr } = await supabase
      .from('projects')
      .insert({
        category: pRu.category,
        featured: pRu.featured || false,
        image_url: pRu.image,
        github_url: pRu.githubUrl,
        demo_url: pRu.demoUrl,
        tags: pRu.tags,
        technologies: pRu.technologies,
        skills: pRu.skills,
      })
      .select()
      .single();
    
    if (handleError(pErr, `Project #${i + 1} insert`)) continue;
    if (!project) { console.error('❌ Project is undefined'); continue; }
    
    // 2. Перевод RU
    const { error: trRuErr } = await supabase.from('project_translations').insert({
      project_id: project.id,
      lang: 'ru',
      title: pRu.title,
      description: pRu.description,
      full_description: pRu.fullDescription,
      impact: pRu.impact,
      duration: pRu.duration,
      team: pRu.team,
      status: pRu.status,
      achievements: pRu.achievements,
    });
    if (handleError(trRuErr, `Project #${i + 1} RU translation`)) continue;
    
    // 3. Перевод EN
    const { error: trEnErr } = await supabase.from('project_translations').insert({
      project_id: project.id,
      lang: 'en',
      title: pEn.title,
      description: pEn.description,
      full_description: pEn.fullDescription,
      impact: pEn.impact,
      duration: pEn.duration,
      team: pEn.team,
      status: pEn.status,
      achievements: pEn.achievements,
    });
    if (handleError(trEnErr, `Project #${i + 1} EN translation`)) continue;
    
    console.log(`  ✅ Проект #${i + 1}: "${pRu.title}"`);
  }
  console.log('✅ Проекты залиты');
}

// === SKILLS ===
async function migrateSkills() {
  console.log('📦 Миграция навыков...');
  
  const techSkills = getInitialSkills();
  const generalSkillsRu = getInitialGeneralSkills('ru');
  const generalSkillsEn = getInitialGeneralSkills('en');
  
  // Технические навыки
  for (const skill of techSkills) {
    const {  s, error: sErr } = await supabase
      .from('skills')
      .insert({
        name: skill.name,
        type: 'tech',
        category: skill.category,
        level: skill.level,
      })
      .select()
      .single();
    
    if (handleError(sErr, `Skill "${skill.name}" insert`)) continue;
    if (!s) { console.error('❌ Skill is undefined'); continue; }
    
    // Переводы (для tech skills в твоём коде описание одинаковое для RU/EN)
    const { error: trErr } = await supabase.from('skill_translations').insert([
      {
        skill_id: s.id,
        lang: 'ru',
        description: skill.description,
        detailed_description: skill.detailedDescription,
        achievements: skill.achievements,
      },
      {
        skill_id: s.id,
        lang: 'en',
        description: skill.description,
        detailed_description: skill.detailedDescription,
        achievements: skill.achievements,
      }
    ]);
    if (handleError(trErr, `Skill "${skill.name}" translations`)) continue;
    
    console.log(`  ✅ Навык: "${skill.name}"`);
  }
  
  // Общие навыки (мультиязычные)
  for (let i = 0; i < generalSkillsRu.length; i++) {
    const ru = generalSkillsRu[i];
    const en = generalSkillsEn[i];
    
    const {  s, error: sErr } = await supabase
      .from('skills')
      .insert({ name: ru.name, type: 'general' })
      .select()
      .single();
    
    if (handleError(sErr, `GeneralSkill "${ru.name}" insert`)) continue;
    if (!s) { console.error('❌ GeneralSkill is undefined'); continue; }
    
    const { error: trErr } = await supabase.from('skill_translations').insert([
      { skill_id: s.id, lang: 'ru', description: ru.description },
      { skill_id: s.id, lang: 'en', description: en.description }
    ]);
    if (handleError(trErr, `GeneralSkill "${ru.name}" translations`)) continue;
    
    console.log(`  ✅ Общий навык: "${ru.name}"`);
  }
  console.log('✅ Навыки залиты');
}

// === EXPERIENCE ===
async function migrateExperience() {
  console.log('📦 Миграция опыта...');
  
  const expRu = getInitialExperience('ru');
  const expEn = getInitialExperience('en');
  
  for (let i = 0; i < expRu.length; i++) {
    const eRu = expRu[i];
    const eEn = expEn[i];
    
    const {  exp, error: eErr } = await supabase
      .from('experience')
      .insert({
        period: eRu.period,
        title: eRu.title,
        company: eRu.company,
        is_current: eRu.isCurrentlyLearning || false,
        display_order: eRu.order,
        technologies: eRu.technologies,
      })
      .select()
      .single();
    
    if (handleError(eErr, `Experience "${eRu.title}" insert`)) continue;
    if (!exp) { console.error('❌ Experience is undefined'); continue; }
    
    const { error: trErr } = await supabase.from('experience_translations').insert([
      {
        experience_id: exp.id,
        lang: 'ru',
        description: eRu.description,
        full_description: eRu.fullDescription,
        achievements: eRu.achievements,
        responsibilities: eRu.responsibilities,
      },
      {
        experience_id: exp.id,
        lang: 'en',
        description: eEn.description,
        full_description: eEn.fullDescription,
        achievements: eEn.achievements,
        responsibilities: eEn.responsibilities,
      }
    ]);
    if (handleError(trErr, `Experience "${eRu.title}" translations`)) continue;
    
    console.log(`  ✅ Опыт: "${eRu.title}" @ ${eRu.company}`);
  }
  console.log('✅ Опыт залит');
}

// === CONTENT (UI-строки) ===
async function migrateContent() {
  console.log('📦 Миграция UI-строк...');
  
  const namespaces = Object.keys(translations.ru) as Array<keyof typeof translations.ru>;
  let count = 0;
  
  for (const ns of namespaces) {
    const ru = translations.ru[ns];
    const en = translations.en[ns];
    
    for (const [key, ruVal] of Object.entries(ru)) {
      if (typeof ruVal === 'string') {
        const enVal = (en as any)[key];
        
        const { error: err } = await supabase.from('content').insert([
          { namespace: ns, key, lang: 'ru', value: ruVal },
          { namespace: ns, key, lang: 'en', value: enVal || ruVal }
        ]);
        
        if (handleError(err, `Content "${ns}.${key}"`)) continue;
        count += 2;
      }
    }
  }
  console.log(`✅ UI-строки залиты: ${count} записей`);
}

// === HERO_CONTENT ===
async function migrateHero() {
  console.log('📦 Миграция hero-секции...');
  
  const ru = getInitialHeroContent('ru');
  const en = getInitialHeroContent('en');
  
  const { error: err } = await supabase.from('hero_content').upsert({
    id: '00000000-0000-0000-0000-000000000001',
    name_ru: ru.name,
    name_en: en.name,
    title: ru.title,
    description_ru: ru.description,
    description_en: en.description,
    in_progress_text_ru: ru.inProgressText,
    in_progress_text_en: en.inProgressText,
    availability_status: ru.availabilityStatus,
    years_in_it: ru.yearsInIT,
    projects_count: ru.projectsCount,
    clients_count: ru.clientsCount,
  }, { onConflict: 'id' });
  
  if (handleError(err, 'Hero content upsert')) return;
  console.log('✅ Hero залит');
}

// === MAIN ===
async function main() {
  console.log('🚀 Начинаю миграцию данных в Supabase...\n');
  
  // Быстрый тест подключения
  const { error: testErr } = await supabase.from('projects').select('count', { count: 'exact', head: true });
  if (testErr) {
    console.error('❌ Не удалось подключиться к Supabase:');
    console.error('  URL:', supabaseUrl);
    console.error('  Ошибка:', testErr.message);
    console.error('  Подсказка:', testErr.hint);
    console.error('\n💡 Проверь:');
    console.error('  1. SUPABASE_SERVICE_ROLE_KEY в .env.local (без VITE_)');
    console.error('  2. URL проекта в VITE_SUPABASE_URL');
    console.error('  3. Доступ к проекту в Supabase Dashboard');
    process.exit(1);
  }
  console.log('✅ Подключение к Supabase успешно\n');
  
  await migrateProjects();
  await migrateSkills();
  await migrateExperience();
  await migrateContent();
  await migrateHero();
  
  console.log('\n🎉 Все данные мигрированы в PostgreSQL');
  console.log('🔗 Проверь в Supabase Dashboard → Table Editor');
}

main().catch(err => {
  console.error('💥 Критическая ошибка миграции:', err);
  process.exit(1);
});