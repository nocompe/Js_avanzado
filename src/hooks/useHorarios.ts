import { useState, useEffect, useCallback } from 'react';
import { horarioService } from '../services/horario.service';
import type { Horario } from '../types/horario.types';
import toast from 'react-hot-toast';

/**
 * Hook de caso de uso para gestión de horarios
 * Implementa la lógica de negocio para CRUD de horarios
 */
export const useHorarios = () => {
    const [horarios, setHorarios] = useState<Horario[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    /**
     * Cargar todos los horarios
     */
    const loadHorarios = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await horarioService.getAll();
            setHorarios(data);
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Error al cargar horarios';
            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Crear un nuevo horario
     */
    const createHorario = useCallback(async (horario: Omit<Horario, 'id'>) => {
        setLoading(true);
        setError(null);
        try {
            const newHorario = await horarioService.create(horario);
            setHorarios(prev => [...prev, newHorario]);
            toast.success('Horario creado exitosamente');
            return newHorario;
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Error al crear horario';
            setError(message);
            toast.error(message);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Actualizar un horario existente
     */
    const updateHorario = useCallback(async (id: string, updates: Partial<Horario>) => {
        setLoading(true);
        setError(null);
        try {
            const updatedHorario = await horarioService.update(id, updates);
            setHorarios(prev =>
                prev.map(h => (h.id === id ? updatedHorario : h))
            );
            toast.success('Horario actualizado exitosamente');
            return updatedHorario;
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Error al actualizar horario';
            setError(message);
            toast.error(message);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Eliminar un horario
     */
    const deleteHorario = useCallback(async (id: string) => {
        setLoading(true);
        setError(null);
        try {
            await horarioService.delete(id);
            setHorarios(prev => prev.filter(h => h.id !== id));
            toast.success('Horario eliminado exitosamente');
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Error al eliminar horario';
            setError(message);
            toast.error(message);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Obtener horarios por curso
     */
    const getHorariosByCurso = useCallback(async (cursoId: string) => {
        setLoading(true);
        setError(null);
        try {
            const data = await horarioService.getByCurso(cursoId);
            return data;
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Error al cargar horarios del curso';
            setError(message);
            toast.error(message);
            return [];
        } finally {
            setLoading(false);
        }
    }, []);

    // Cargar horarios al montar el componente
    useEffect(() => {
        loadHorarios();
    }, [loadHorarios]);

    return {
        horarios,
        loading,
        error,
        loadHorarios,
        createHorario,
        updateHorario,
        deleteHorario,
        getHorariosByCurso,
    };
};
