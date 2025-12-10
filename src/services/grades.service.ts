import type { GradeSubject, GradeItem } from '../types/grades.types';
import { API_CONFIG } from '../constants/app.constants';

const API_URL = API_CONFIG.BASE_URL;

export const gradesService = {
  // Obtener todas las materias con notas
  async getGradeSubjects(): Promise<GradeSubject[]> {
    const response = await fetch(`${API_URL}/gradeSubjects`);
    if (!response.ok) throw new Error('Error al cargar materias');
    return response.json();
  },

  // Crear una nueva materia
  async createGradeSubject(subject: Omit<GradeSubject, 'id' | 'createdAt' | 'updatedAt'>): Promise<GradeSubject> {
    const newSubject = {
      ...subject,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    const response = await fetch(`${API_URL}/gradeSubjects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newSubject),
    });
    
    if (!response.ok) throw new Error('Error al crear materia');
    return response.json();
  },

  // Actualizar una materia
  async updateGradeSubject(id: string, updates: Partial<GradeSubject>): Promise<GradeSubject> {
    const response = await fetch(`${API_URL}/gradeSubjects/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...updates,
        updatedAt: new Date().toISOString(),
      }),
    });
    
    if (!response.ok) throw new Error('Error al actualizar materia');
    return response.json();
  },

  // Eliminar una materia
  async deleteGradeSubject(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/gradeSubjects/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) throw new Error('Error al eliminar materia');
  },

  // Agregar nota a una materia
  async addGradeToSubject(subjectId: string, gradeItem: Omit<GradeItem, 'id'>): Promise<GradeSubject> {
    // Primero obtener la materia actual
    const response = await fetch(`${API_URL}/gradeSubjects/${subjectId}`);
    if (!response.ok) throw new Error('Error al obtener materia');
    
    const subject: GradeSubject = await response.json();
    
    const newGradeItem: GradeItem = {
      ...gradeItem,
      id: crypto.randomUUID(),
    };
    
    const updatedNotas = [...subject.notas, newGradeItem];
    
    return gradesService.updateGradeSubject(subjectId, { notas: updatedNotas });
  },

  // Actualizar nota de una materia
  async updateGradeInSubject(subjectId: string, gradeId: string, updates: Partial<GradeItem>): Promise<GradeSubject> {
    const response = await fetch(`${API_URL}/gradeSubjects/${subjectId}`);
    if (!response.ok) throw new Error('Error al obtener materia');
    
    const subject: GradeSubject = await response.json();
    
    const updatedNotas = subject.notas.map(nota =>
      nota.id === gradeId ? { ...nota, ...updates } : nota
    );
    
    return gradesService.updateGradeSubject(subjectId, { notas: updatedNotas });
  },

  // Eliminar nota de una materia
  async deleteGradeFromSubject(subjectId: string, gradeId: string): Promise<GradeSubject> {
    const response = await fetch(`${API_URL}/gradeSubjects/${subjectId}`);
    if (!response.ok) throw new Error('Error al obtener materia');
    
    const subject: GradeSubject = await response.json();
    
    const updatedNotas = subject.notas.filter(nota => nota.id !== gradeId);
    
    return gradesService.updateGradeSubject(subjectId, { notas: updatedNotas });
  },
};
