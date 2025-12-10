import { useState, useEffect, useCallback } from 'react';
import type { SubjectColors } from '../types/task.types';

const DEFAULT_COLORS = [
  '#3b82f6', // blue
  '#8b5cf6', // purple
  '#ec4899', // pink
  '#f59e0b', // amber
  '#10b981', // emerald
  '#ef4444', // red
  '#06b6d4', // cyan
  '#84cc16', // lime
  '#f97316', // orange
  '#6366f1', // indigo
];

export const useSubjectColors = () => {
  const [subjectColors, setSubjectColors] = useState<SubjectColors>(() => {
    const saved = localStorage.getItem('studytasker-subject-colors');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('studytasker-subject-colors', JSON.stringify(subjectColors));
  }, [subjectColors]);

  const getSubjectColor = useCallback((subject: string): string => {
    if (subjectColors[subject]) {
      return subjectColors[subject];
    }
    
    // Asignar un color aleatorio si no existe
    const colorIndex = Object.keys(subjectColors).length % DEFAULT_COLORS.length;
    const newColor = DEFAULT_COLORS[colorIndex];
    setSubjectColors(prev => ({ ...prev, [subject]: newColor }));
    return newColor;
  }, [subjectColors]);

  const setSubjectColor = useCallback((subject: string, color: string) => {
    setSubjectColors(prev => ({ ...prev, [subject]: color }));
  }, []);

  const getAllSubjects = useCallback(() => {
    return Object.keys(subjectColors);
  }, [subjectColors]);

  return {
    subjectColors,
    getSubjectColor,
    setSubjectColor,
    getAllSubjects,
  };
};