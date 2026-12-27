export interface ApiResponse<T> {
  data: T;
}

export interface PageMetadata {
  page: number;
  size: number;
  total_item: number;
  total_page: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  paging: PageMetadata;
}

export interface ApiError {
  errors: string | Record<string, string[]>;
}
