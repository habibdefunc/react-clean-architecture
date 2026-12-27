export const env = {
  appName: import.meta.env.VITE_APP_NAME || 'React Clean Architecture',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
} as const;
