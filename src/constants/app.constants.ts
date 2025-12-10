/**
 * Constantes de configuración de la aplicación
 * Centraliza valores mágicos y configuraciones reutilizables
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: 'http://localhost:3001',
  TIMEOUT: 5000,
} as const;

// LocalStorage Keys
export const STORAGE_KEYS = {
  TASKS: 'studytasker-tasks',
  USER: 'studytasker-user',
  THEME: 'studytasker-theme',
  SUBJECT_COLORS: 'studytasker-subject-colors',
} as const;

// Pomodoro Settings
export const POMODORO_CONFIG = {
  WORK_DURATION: 25 * 60, // 25 minutos en segundos
  SHORT_BREAK: 5 * 60, // 5 minutos
  LONG_BREAK: 15 * 60, // 15 minutos
} as const;

// Task Status
export const TASK_STATUS = {
  PENDING: 'pendiente',
  IN_PROGRESS: 'en-progreso',
  COMPLETED: 'completada',
} as const;

// Task Priority
export const TASK_PRIORITY = {
  LOW: 'baja',
  MEDIUM: 'media',
  HIGH: 'alta',
} as const;

// Default Colors
export const DEFAULT_COLORS = {
  PRIMARY: '#3b82f6',
  SECONDARY: '#8b5cf6',
  SUCCESS: '#10b981',
  WARNING: '#f59e0b',
  ERROR: '#ef4444',
  INFO: '#06b6d4',
} as const;

// Animation Durations (ms)
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  API_CONNECTION: 'No se pudo conectar con el servidor. Usando datos locales.',
  SAVE_ERROR: 'Error al guardar en el servidor',
  UPDATE_ERROR: 'Error al actualizar en el servidor',
  DELETE_ERROR: 'Error al eliminar del servidor',
  PARSE_ERROR: 'Error al procesar los datos',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  TASK_CREATED: '✅ Tarea creada exitosamente',
  TASK_UPDATED: '✅ Tarea actualizada',
  TASK_COMPLETED: '🎉 ¡Tarea completada!',
  TASK_DELETED: '🗑️ Tarea eliminada',
  TASK_IN_PROGRESS: '⏳ Tarea en progreso',
} as const;

// Validation Rules
export const VALIDATION_RULES = {
  MIN_TITLE_LENGTH: 3,
  MAX_TITLE_LENGTH: 100,
  MAX_DESCRIPTION_LENGTH: 500,
  MAX_TAGS: 10,
} as const;
