// src/shared/api/content.ts
import { supabase, type ApiResult } from './client';
import type { ContentNamespace, Language, ContentMap } from '@shared/types';

/** Получить все строки для неймспейса и языка */
export async function getContent<T extends ContentNamespace>(
  namespace: T, 
  lang: Language
): Promise<ApiResult<ContentMap<T>>> {
  const { data, error } = await supabase
    .from('content')
    .select('key, value')
    .eq('namespace', namespace)
    .eq('lang', lang);

  if (error) return { success: false, error: { code: error.code, message: error.message } };

  const map = (data || []).reduce((acc, item) => {
    acc[item.key as keyof ContentMap<T>] = item.value as ContentMap<T>[keyof ContentMap<T>];
    return acc;
  }, {} as Record<string, string>) as ContentMap<T>;

  return { success: true, data: map };
}

/** Получить несколько неймспейсов одним запросом */
export async function getMultipleContent(
  namespaces: ContentNamespace[], 
  lang: Language
): Promise<ApiResult<Record<ContentNamespace, ContentMap<ContentNamespace>>>> {
  const { data, error } = await supabase
    .from('content')
    .select('namespace, key, value')
    .in('namespace', namespaces)
    .eq('lang', lang);

  if (error) return { success: false, error: { code: error.code, message: error.message } };

  const result = {} as Record<ContentNamespace, ContentMap<ContentNamespace>>;
  
  for (const ns of namespaces) {
    result[ns] = (data || [])
      .filter(item => item.namespace === ns)
      .reduce((acc, item) => {
        acc[item.key] = item.value;
        return acc;
      }, {} as Record<string, string>) as ContentMap<typeof ns>;
  }

  return { success: true, data: result };
}   