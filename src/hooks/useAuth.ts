import { useState, useEffect, useCallback } from 'react';
import { authService } from '../services/auth.service';
import type { LoginCredentials, AuthState, RegisterData } from '../types/auth.types';
import toast from 'react-hot-toast';

/**
 * Hook de caso de uso para autenticación
 * Maneja login, registro, logout y estado de autenticación
 */
export const useAuth = () => {
    const [authState, setAuthState] = useState<AuthState>({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: true,
    });

    /**
     * Inicializar sesión desde localStorage
     */
    useEffect(() => {
        const initAuth = async () => {
            try {
                const session = authService.getSession();

                if (session) {
                    // Verificar que el token sea válido
                    const isValid = await authService.verifyToken(session.token);

                    if (isValid) {
                        setAuthState({
                            user: session.user,
                            token: session.token,
                            isAuthenticated: true,
                            isLoading: false,
                        });
                    } else {
                        authService.logout();
                        setAuthState({
                            user: null,
                            token: null,
                            isAuthenticated: false,
                            isLoading: false,
                        });
                    }
                } else {
                    setAuthState(prev => ({ ...prev, isLoading: false }));
                }
            } catch (error) {
                setAuthState({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                    isLoading: false,
                });
            }
        };

        initAuth();
    }, []);

    /**
     * Iniciar sesión
     */
    const login = useCallback(async (credentials: LoginCredentials) => {
        try {
            setAuthState(prev => ({ ...prev, isLoading: true }));

            const response = await authService.login(credentials);

            // Guardar sesión
            authService.saveSession(response.token, response.user);

            // Actualizar estado inmediatamente
            setAuthState({
                user: response.user,
                token: response.token,
                isAuthenticated: true,
                isLoading: false,
            });

            toast.success(`¡Bienvenido, ${response.user.nombre}!`);
            return response;
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Error al iniciar sesión';
            toast.error(message);
            setAuthState({
                user: null,
                token: null,
                isAuthenticated: false,
                isLoading: false,
            });
            throw err;
        }
    }, []);

    /**
     * Registrar nuevo usuario
     */
    const register = useCallback(async (data: RegisterData) => {
        try {
            setAuthState(prev => ({ ...prev, isLoading: true }));

            const response = await authService.register(data);

            // Guardar sesión
            authService.saveSession(response.token, response.user);

            // Actualizar estado inmediatamente
            setAuthState({
                user: response.user,
                token: response.token,
                isAuthenticated: true,
                isLoading: false,
            });

            toast.success(`¡Bienvenido, ${response.user.nombre}!`);
            return response;
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Error al registrar usuario';
            toast.error(message);
            setAuthState({
                user: null,
                token: null,
                isAuthenticated: false,
                isLoading: false,
            });
            throw err;
        }
    }, []);

    /**
     * Cerrar sesión
     */
    const logout = useCallback(() => {
        authService.logout();
        setAuthState({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
        });
        toast.success('Sesión cerrada exitosamente');
    }, []);

    return {
        ...authState,
        login,
        register,
        logout,
    };
};
