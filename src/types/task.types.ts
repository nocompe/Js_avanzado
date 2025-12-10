// ==================== TASK TYPES ====================
import type { Note } from './common.types';

// Re-export Note for convenience
export type { Note };

export interface Task {
  id: string;
  title: string;
  description: string;
  subject: string;
  priority: 'baja' | 'media' | 'alta';
  status: 'pendiente' | 'en-progreso' | 'completada';
  dueDate: Date;
  createdAt: Date;
  tags: string[];
  notes: Note[];
  links: string[];
  color?: string; // Color personalizado para la materia
}

export interface TaskFormData {
  title: string;
  description: string;
  subject: string;
  priority: 'baja' | 'media' | 'alta';
  dueDate: string;
  tags: string;
  color?: string;
}