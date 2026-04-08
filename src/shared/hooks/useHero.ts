
// src/shared/hooks/useHero.ts
import { useQuery, useMutation, useQueryClient, UseQueryResult, UseMutationResult } from '@tanstack/react-query';
import { getHeroContent, updateHeroContent, type UpdateHeroInput } from '@/shared/api/hero';
import type { HeroViewModel, Language } from '@shared/types';

export function useHeroContent(language: Language): UseQueryResult<HeroViewModel, Error> {
  return useQuery({
    queryKey: ['hero', language],
    queryFn: async () => {
      const result = await getHeroContent(language);
      if (!result.success) throw new Error(result.error.message);
      return result.data;
    },
    staleTime: 1000 * 60 * 30, // Тексты меняются редко
    retry: 1,
  });
}

export function useUpdateHeroContent(): UseMutationResult<any, Error, UpdateHeroInput> {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateHeroContent,
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ['hero', 'ru'] });
        queryClient.invalidateQueries({ queryKey: ['hero', 'en'] });
      }
    },
  });
}