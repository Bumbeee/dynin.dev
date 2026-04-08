// src/shared/api/client.ts
import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types'; // сгенерируем позже

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables. Check .env.local');
}

export const supabase = createClient<Database>(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
  global: {
    headers: { 'x-application-name': 'dynin-portfolio' },
  },
});

// Тип для ответов с обработкой ошибок
export type ApiResult<T> = 
  | { success: true; data: T }
  | { success: false; error: { code: string; message: string; hint?: string } };

// Хелпер для обработки ответов Supabase
export function handleSupabaseResponse<T>(
  response: { data: T | null; error: any }
): ApiResult<T> {
  if (response.error) {
    return {
      success: false,
      error: {
        code: response.error.code || 'UNKNOWN',
        message: response.error.message,
        hint: response.error.hint,
      },
    };
  }
  if (!response.data) {
    return {
      success: false,
      error: { code: 'NOT_FOUND', message: 'Resource not found' },
    };
  }
  return { success: true, data: response.data };
}