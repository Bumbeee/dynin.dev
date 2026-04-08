// src/shared/hooks/useExperience.ts
import { useQuery, useMutation, useQueryClient, UseQueryResult, UseMutationResult } from '@tanstack/react-query';
import { getExperience, createExperience, updateExperience, deleteExperience, type CreateExperienceInput, type UpdateExperienceInput } from '@/shared/api/experience';
import type { ExperienceViewModel, Language } from '@shared/types';

export function useExperience(language: Language): UseQueryResult<ExperienceViewModel[], Error> {
  return useQuery({
    queryKey: ['experience', language],
    queryFn: async () => {
      const result = await getExperience(language);
      if (!result.success) throw new Error(result.error.message);
      return result.data;
    },
    staleTime: 1000 * 60 * 10,
    retry: 1,
  });
}

export function useCreateExperience(): UseMutationResult<any, Error, CreateExperienceInput> {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createExperience,
    onSuccess: (res) => {
      if (res.success) queryClient.invalidateQueries({ queryKey: ['experience'] });
    },
  });
}

export function useUpdateExperience(): UseMutationResult<any, Error, UpdateExperienceInput> {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateExperience,
    onSuccess: (res, vars) => {
      if (res.success) {
        queryClient.invalidateQueries({ queryKey: ['experience'] });
        queryClient.invalidateQueries({ queryKey: ['experience-item', vars.id] });
      }
    },
  });
}

export function useDeleteExperience(): UseMutationResult<any, Error, string> {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteExperience,
    onSuccess: (res) => {
      if (res.success) queryClient.invalidateQueries({ queryKey: ['experience'] });
    },
  });
}