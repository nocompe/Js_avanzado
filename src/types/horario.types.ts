// ==================== HORARIO TYPES ====================

/**
 * Entidad de Dominio: Horario
 * Representa un horario de clase asociado a un curso
 */
export interface Horario {
    id: string;
    dia: 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo';
    horaInicio: string; // Formato: "HH:mm" (ej: "08:00")
    horaFin: string;    // Formato: "HH:mm" (ej: "10:00")
    cursoId: string;    // Referencia al curso/materia
    profesor?: string;  // Nombre del profesor
    nota?: string;      // Nota o comentario adicional
    color?: string;     // Color para identificar la clase
    creditos?: number;  // Número de créditos del curso
}

/**
 * DTO para crear o actualizar un horario
 */
export interface HorarioFormData {
    dia: string;
    horaInicio: string;
    horaFin: string;
    cursoId: string;
    profesor?: string;
    nota?: string;
    color?: string;
    creditos?: number;
}

/**
 * Horario con información del curso incluida
 */
export interface HorarioConCurso extends Horario {
    cursoNombre?: string;
}
