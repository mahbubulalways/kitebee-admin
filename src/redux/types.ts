export interface TApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface TPaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
