// src/shared/hooks/useProjects.ts
import { 
  useQuery, useMutation, useQueryClient, 
  UseQueryResult, UseMutationResult 
} from '@tanstack/react-query';
import { 
  getProjects, getProjectById, 
  createProject, updateProject, deleteProject,
  type CreateProjectInput, type UpdateProjectInput 
} from '@/shared/api/projects';
import type { ProjectViewModel, Language } from '@shared/types';
import { handleSupabaseResponse } from '@/shared/api/client';

// === QUERY HOOKS ===

export function useProjects(language: Language): UseQueryResult<ProjectViewModel[], Error> {
  return useQuery({
    queryKey: ['projects', language],
    queryFn: async () => {
      const result = await getProjects(language);
      if (!result.success) throw new Error(result.error.message);
      return result.data;
    },
    staleTime: 1000 * 60 * 5, // 5 минут кэш
    retry: 1,
  });
}

export function useProject(id: string | undefined, language: Language): UseQueryResult<ProjectViewModel, Error> {
  return useQuery({
    queryKey: ['project', id, language],
    queryFn: async () => {
      if (!id) throw new Error('Project ID is required');
      const result = await getProjectById(id, language);
      if (!result.success) throw new Error(result.error.message);
      return result.data;
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
}

// === MUTATION HOOKS ===

export function useCreateProject() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (input: CreateProjectInput) => createProject(input),
    onSuccess: (result) => {
      if (result.success) {
        // Инвалидируем кэш проектов для обоих языков
        queryClient.invalidateQueries({ queryKey: ['projects', 'ru'] });
        queryClient.invalidateQueries({ queryKey: ['projects', 'en'] });
      }
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (input: UpdateProjectInput) => updateProject(input),
    onSuccess: (result, variables) => {
      if (result.success) {
        // Обновляем конкретный проект в кэше + списки
        queryClient.invalidateQueries({ queryKey: ['project', variables.id] });
        queryClient.invalidateQueries({ queryKey: ['projects', 'ru'] });
        queryClient.invalidateQueries({ queryKey: ['projects', 'en'] });
      }
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: deleteProject,
    onSuccess: (result) => {
      if (result.success) {
        queryClient.invalidateQueries({ queryKey: ['projects', 'ru'] });
        queryClient.invalidateQueries({ queryKey: ['projects', 'en'] });
      }
    },
  });
}