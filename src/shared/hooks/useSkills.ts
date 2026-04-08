// src/shared/hooks/useSkills.ts
import { useQuery, useMutation, useQueryClient, UseQueryResult, UseMutationResult } from '@tanstack/react-query';
import { getSkills, createSkill, updateSkill, deleteSkill, type CreateSkillInput, type UpdateSkillInput } from '@/shared/api/skills';
import type { SkillViewModel, Language } from '@shared/types';

export function useSkills(language: Language): UseQueryResult<SkillViewModel[], Error> {
  return useQuery({
    queryKey: ['skills', language],
    queryFn: async () => {
      const result = await getSkills(language);
      if (!result.success) throw new Error(result.error.message);
      return result.data;
    },
    staleTime: 1000 * 60 * 10,
    retry: 1,
  });
}

export function useCreateSkill(): UseMutationResult<any, Error, CreateSkillInput> {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createSkill,
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ['skills', 'ru'] });
        queryClient.invalidateQueries({ queryKey: ['skills', 'en'] });
      }
    },
  });
}

export function useUpdateSkill(): UseMutationResult<any, Error, UpdateSkillInput> {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateSkill,
    onSuccess: (res, vars) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ['skills', 'ru'] });
        queryClient.invalidateQueries({ queryKey: ['skills', 'en'] });
      }
    },
  });
}

export function useDeleteSkill(): UseMutationResult<any, Error, string> {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteSkill,
    onSuccess: (res) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ['skills', 'ru'] });
        queryClient.invalidateQueries({ queryKey: ['skills', 'en'] });
      }
    },
  });
}