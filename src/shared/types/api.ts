export interface ApiResponse<T> {
  data: T | null;
  error: ApiError | null;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

export interface ApiError {
  code: string;
  message: string;
  hint?: string;
  details?: string;
}

export interface QueryResult<T> {
  data: T[] | null;
  isLoading: boolean;
  error: ApiError | null;
  refetch: () => void;
}