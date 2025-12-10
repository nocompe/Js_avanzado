// ==================== AUTH TYPES ====================

/**
 * Usuario del sistema
 */
export interface User {
  id: string;
  nombre: string;
  email: string;
  password: string; // En producción, esto nunca se devuelve al frontend
  rol?: 'estudiante' | 'profesor' | 'admin';
}

/**
 * Credenciales de login
 */
export interface LoginCredentials {
  email: string;
  password: string;
}

/**
 * Datos para registro de nuevo usuario
 */
export interface RegisterData {
  nombre: string;
  email: string;
  password: string;
  rol?: 'estudiante' | 'profesor' | 'admin';
}

/**
 * Respuesta del login exitoso
 */
export interface LoginResponse {
  user: Omit<User, 'password'>; // Usuario sin contraseña
  token: string;
}

/**
 * Estado de autenticación
 */
export interface AuthState {
  user: Omit<User, 'password'> | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
