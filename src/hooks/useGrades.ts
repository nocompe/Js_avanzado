import { useState, useEffect, useCallback } from 'react';
import type { GradeSubject, GradeItem, GradeStats } from '../types/grades.types';
import { gradesService } from '../services/grades.service';

export const useGrades = () => {
  const [subjects, setSubjects] = useState<GradeSubject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Cargar materias al inicio
  const loadSubjects = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await gradesService.getGradeSubjects();
      setSubjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar materias');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSubjects();
  }, [loadSubjects]);

  // Crear materia
  const createSubject = async (nombre: string, notaAprobacion: number = 11.6) => {
    try {
      const newSubject = await gradesService.createGradeSubject({
        nombre,
        notas: [],
        notaAprobacion,
        userId: '1', // TODO: obtener del contexto de auth
      });
      setSubjects(prev => [...prev, newSubject]);
      return newSubject;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear materia');
      throw err;
    }
  };

  // Actualizar materia
  const updateSubject = async (id: string, updates: Partial<GradeSubject>) => {
    try {
      const updated = await gradesService.updateGradeSubject(id, updates);
      setSubjects(prev => prev.map(s => s.id === id ? updated : s));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar materia');
      throw err;
    }
  };

  // Eliminar materia
  const deleteSubject = async (id: string) => {
    try {
      await gradesService.deleteGradeSubject(id);
      setSubjects(prev => prev.filter(s => s.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar materia');
      throw err;
    }
  };

  // Agregar nota
  const addGrade = async (subjectId: string, nota: number, porcentaje: number) => {
    try {
      const updated = await gradesService.addGradeToSubject(subjectId, { nota, porcentaje });
      setSubjects(prev => prev.map(s => s.id === subjectId ? updated : s));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al agregar nota');
      throw err;
    }
  };

  // Actualizar nota
  const updateGrade = async (subjectId: string, gradeId: string, updates: Partial<GradeItem>) => {
    try {
      const updated = await gradesService.updateGradeInSubject(subjectId, gradeId, updates);
      setSubjects(prev => prev.map(s => s.id === subjectId ? updated : s));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar nota');
      throw err;
    }
  };

  // Eliminar nota
  const deleteGrade = async (subjectId: string, gradeId: string) => {
    try {
      const updated = await gradesService.deleteGradeFromSubject(subjectId, gradeId);
      setSubjects(prev => prev.map(s => s.id === subjectId ? updated : s));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar nota');
      throw err;
    }
  };

  // Calcular estadísticas de una materia
  const calculateStats = (subject: GradeSubject): GradeStats => {
    const { notas, notaAprobacion } = subject;
    
    if (notas.length === 0) {
      return {
        promedioActual: 0,
        porcentajeAcumulado: 0,
        porcentajeRestante: 100,
        notaNecesaria: null,
        aprobado: null,
      };
    }

    // Calcular promedio ponderado actual
    const sumaPonderada = notas.reduce((acc, n) => acc + (n.nota * n.porcentaje / 100), 0);
    const porcentajeAcumulado = notas.reduce((acc, n) => acc + n.porcentaje, 0);
    const porcentajeRestante = 100 - porcentajeAcumulado;
    
    // Promedio actual basado en los porcentajes evaluados
    const promedioActual = porcentajeAcumulado > 0 
      ? (sumaPonderada / porcentajeAcumulado) * 100 
      : 0;

    // Calcular nota necesaria para aprobar
    let notaNecesaria: number | null = null;
    let aprobado: boolean | null = null;

    if (porcentajeRestante > 0) {
      // Nota necesaria = (notaAprobacion - sumaPonderada) / porcentajeRestante * 100
      notaNecesaria = ((notaAprobacion - sumaPonderada) / porcentajeRestante) * 100;
      
      if (notaNecesaria <= 0) {
        aprobado = true;
        notaNecesaria = 0;
      } else if (notaNecesaria > 100) {
        aprobado = false;
        notaNecesaria = null; // Imposible aprobar
      }
    } else {
      // Ya se evaluó todo
      aprobado = sumaPonderada >= notaAprobacion;
    }

    return {
      promedioActual: Math.round(promedioActual * 100) / 100,
      porcentajeAcumulado,
      porcentajeRestante,
      notaNecesaria: notaNecesaria !== null ? Math.round(notaNecesaria * 100) / 100 : null,
      aprobado,
    };
  };

  return {
    subjects,
    loading,
    error,
    createSubject,
    updateSubject,
    deleteSubject,
    addGrade,
    updateGrade,
    deleteGrade,
    calculateStats,
    reload: loadSubjects,
  };
};
