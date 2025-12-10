import type { Horario } from '../types/horario.types';

const API_URL = 'http://localhost:3001';

/**
 * Servicio de infraestructura para Horarios
 * Maneja la comunicación con JSON-Server
 */
export const horarioService = {
    /**
     * Obtener todos los horarios
     */
    async getAll(): Promise<Horario[]> {
        const response = await fetch(`${API_URL}/horarios`);
        if (!response.ok) {
            throw new Error('Error al obtener horarios');
        }
        return response.json();
    },

    /**
     * Obtener un horario por ID
     */
    async getById(id: string): Promise<Horario> {
        const response = await fetch(`${API_URL}/horarios/${id}`);
        if (!response.ok) {
            throw new Error('Error al obtener el horario');
        }
        return response.json();
    },

    /**
     * Obtener horarios por curso
     */
    async getByCurso(cursoId: string): Promise<Horario[]> {
        const response = await fetch(`${API_URL}/horarios?cursoId=${cursoId}`);
        if (!response.ok) {
            throw new Error('Error al obtener horarios del curso');
        }
        return response.json();
    },

    /**
     * Crear un nuevo horario
     */
    async create(horario: Omit<Horario, 'id'>): Promise<Horario> {
        const response = await fetch(`${API_URL}/horarios`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(horario),
        });
        if (!response.ok) {
            throw new Error('Error al crear el horario');
        }
        return response.json();
    },

    /**
     * Actualizar un horario existente
     */
    async update(id: string, updates: Partial<Horario>): Promise<Horario> {
        const response = await fetch(`${API_URL}/horarios/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updates),
        });
        if (!response.ok) {
            throw new Error('Error al actualizar el horario');
        }
        return response.json();
    },

    /**
     * Eliminar un horario
     */
    async delete(id: string): Promise<void> {
        const response = await fetch(`${API_URL}/horarios/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Error al eliminar el horario');
        }
    },
};
