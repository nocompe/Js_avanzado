import type { LoginCredentials, LoginResponse, User, RegisterData } from '../types/auth.types';

const API_URL = 'http://localhost:3001';

/**
 * Servicio de autenticación
 * Maneja login, logout y validación de tokens
 */
export const authService = {
    /**
     * Iniciar sesión
     * Valida credenciales contra JSON-Server y genera un token simulado
     */
    async login(credentials: LoginCredentials): Promise<LoginResponse> {
        try {
            // Buscar usuario por email
            const response = await fetch(`${API_URL}/users?email=${credentials.email}`);
            if (!response.ok) {
                throw new Error('Error al conectar con el servidor');
            }

            const users: User[] = await response.json();

            // Validar que existe el usuario
            if (users.length === 0) {
                throw new Error('Usuario no encontrado');
            }

            const user = users[0];

            // Validar contraseña (en producción esto se haría en el backend con hash)
            if (user.password !== credentials.password) {
                throw new Error('Contraseña incorrecta');
            }

            // Generar token simulado (en producción esto vendría del backend)
            const token = this.generateToken(user);

            // Remover password del objeto user
            const { password, ...userWithoutPassword } = user;

            return {
                user: userWithoutPassword,
                token,
            };
        } catch (error) {
            if (error instanceof Error) {
                throw error;
            }
            throw new Error('Error al iniciar sesión');
        }
    },

    /**
     * Registrar nuevo usuario
     * Crea un nuevo usuario en JSON-Server
     */
    async register(data: RegisterData): Promise<LoginResponse> {
        try {
            // Verificar si el email ya existe
            const checkResponse = await fetch(`${API_URL}/users?email=${data.email}`);
            if (!checkResponse.ok) {
                throw new Error('Error al verificar el email');
            }

            const existingUsers: User[] = await checkResponse.json();
            if (existingUsers.length > 0) {
                throw new Error('El email ya está registrado');
            }

            // Crear nuevo usuario
            const newUser: Omit<User, 'id'> = {
                nombre: data.nombre,
                email: data.email,
                password: data.password,
                rol: data.rol || 'estudiante',
            };

            const response = await fetch(`${API_URL}/users`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newUser),
            });

            if (!response.ok) {
                throw new Error('Error al crear el usuario');
            }

            const createdUser: User = await response.json();

            // Generar token
            const token = this.generateToken(createdUser);

            // Remover password del objeto user
            const { password, ...userWithoutPassword } = createdUser;

            return {
                user: userWithoutPassword,
                token,
            };
        } catch (error) {
            if (error instanceof Error) {
                throw error;
            }
            throw new Error('Error al registrar usuario');
        }
    },

    /**
     * Cerrar sesión
     */
    logout(): void {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
    },

    /**
     * Guardar sesión en localStorage
     */
    saveSession(token: string, user: Omit<User, 'password'>): void {
        localStorage.setItem('auth_token', token);
        localStorage.setItem('auth_user', JSON.stringify(user));
    },

    /**
     * Obtener sesión guardada
     */
    getSession(): { token: string; user: Omit<User, 'password'> } | null {
        const token = localStorage.getItem('auth_token');
        const userStr = localStorage.getItem('auth_user');

        if (!token || !userStr) {
            return null;
        }

        try {
            const user = JSON.parse(userStr);
            return { token, user };
        } catch {
            return null;
        }
    },

    /**
     * Verificar si el token es válido
     * En producción, esto haría una llamada al backend
     */
    async verifyToken(token: string): Promise<boolean> {
        // Simulación de verificación
        // En producción, esto haría una llamada al backend
        return token.startsWith('token_');
    },

    /**
     * Generar token simulado
     * En producción, esto se haría en el backend con JWT
     */
    generateToken(user: User): string {
        const timestamp = Date.now();
        const randomStr = Math.random().toString(36).substring(7);
        return `token_${user.id}_${timestamp}_${randomStr}`;
    },
};
