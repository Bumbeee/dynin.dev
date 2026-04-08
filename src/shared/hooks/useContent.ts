// src/shared/hooks/useContent.ts
import { useQuery } from '@tanstack/react-query';
import { getContent, getMultipleContent } from '@/shared/api/content';
import type { ContentNamespace, Language, ContentMap } from '@shared/types';

/** Хук для одного неймспейса */
export function useContent<T extends ContentNamespace>(
  namespace: T, 
  lang: Language
) {
  return useQuery({
    queryKey: ['content', namespace, lang],
    queryFn: async () => {
      const result = await getContent(namespace, lang);
      if (!result.success) throw new Error(result.error.message);
      return result.data;
    },
    staleTime: 1000 * 60 * 30, // 30 минут кэш для текстов
    retry: 1,
  });
}

/** Хук для нескольких неймспейсов (оптимизация запросов) */
export function useMultipleContent(
  namespaces: ContentNamespace[], 
  lang: Language
) {
  return useQuery({
    queryKey: ['content', namespaces, lang],
    queryFn: async () => {
      const result = await getMultipleContent(namespaces, lang);
      if (!result.success) throw new Error(result.error.message);
      return result.data;
    },
    staleTime: 1000 * 60 * 30,
    retry: 1,
  });
}

/** Типизированный хук для удобного использования в компонентах */
export function useTypedContent<T extends ContentNamespace>(namespace: T, lang: Language) {
  const query = useContent(namespace, lang);
  return {
    ...query,
    // Типизированный доступ: content.home, content.title и т.д.
    ️: query.data,
  } as typeof query & { ️: ContentMap<T> | undefined };
}