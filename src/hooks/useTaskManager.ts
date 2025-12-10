import { useState, useEffect, useMemo, useCallback } from 'react';
import type { Task, TaskFormData } from '../types/task.types';
import type { TaskStats } from '../types/stats.types';
import type { Note } from '../types/common.types';
import { api } from '../services/api';
import { STORAGE_KEYS, ERROR_MESSAGES } from '../constants/app.constants';

interface ApiTask {
  id: string;
  title: string;
  description: string;
  subject: string;
  priority: string;
  status: string;
  dueDate: string;
  createdAt: string;
  tags: string[];
  notes?: Array<{
    id: string;
    content: string;
    createdAt: string;
  }>;
  links?: string[];
  color?: string;
}

export const useTaskManager = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Cargar tareas desde la API al inicio
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const tasksFromApi = await api.getTasks();
        setTasks(tasksFromApi);
        setError(null);
      } catch (err) {
        setError(ERROR_MESSAGES.API_CONNECTION);
        
        // Fallback a localStorage si la API falla
        const saved = localStorage.getItem(STORAGE_KEYS.TASKS);
        if (saved) {
          try {
            const parsed = JSON.parse(saved);
            setTasks(parsed.map((task: ApiTask) => ({
              ...task,
              dueDate: new Date(task.dueDate),
              createdAt: new Date(task.createdAt),
              notes: task.notes?.map((note) => ({
                ...note,
                createdAt: new Date(note.createdAt)
              })) || [],
              links: task.links || [],
            })));
          } catch (parseError) {
            console.error('Error al parsear tareas del localStorage:', parseError);
          }
        }
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  // Backup a localStorage cuando cambian las tareas
  useEffect(() => {
    if (!loading && tasks.length > 0) {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    }
  }, [tasks, loading]);

  const addTask = useCallback(async (taskData: TaskFormData) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: taskData.title,
      description: taskData.description,
      subject: taskData.subject,
      priority: taskData.priority,
      status: 'pendiente',
      dueDate: new Date(taskData.dueDate),
      createdAt: new Date(),
      tags: taskData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
      notes: [],
      links: [],
      color: taskData.color,
    };

    // Actualizar UI inmediatamente (optimistic update)
    setTasks(prev => [...prev, newTask]);

    try {
      const createdTask = await api.createTask(newTask);
      
      // Actualizar con la respuesta del servidor
      setTasks(prev => prev.map(task => 
        task.id === newTask.id 
          ? { 
              ...createdTask, 
              dueDate: new Date(createdTask.dueDate), 
              createdAt: new Date(createdTask.createdAt) 
            }
          : task
      ));
    } catch (err) {
      setError(ERROR_MESSAGES.SAVE_ERROR);
      // La tarea ya está en la UI, solo se guarda en localStorage
    }
  }, []);

  const updateTask = useCallback(async (id: string, updates: Partial<Task>) => {
    // Actualizar UI inmediatamente
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, ...updates } : task
    ));

    try {
      await api.updateTask(id, updates);
    } catch (err) {
      setError(ERROR_MESSAGES.UPDATE_ERROR);
    }
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    // Actualizar UI inmediatamente
    setTasks(prev => prev.filter(task => task.id !== id));

    try {
      await api.deleteTask(id);
    } catch (err) {
      setError(ERROR_MESSAGES.DELETE_ERROR);
    }
  }, []);

  const reorderTasks = useCallback((activeId: string, overId: string) => {
    setTasks(prev => {
      const oldIndex = prev.findIndex(task => task.id === activeId);
      const newIndex = prev.findIndex(task => task.id === overId);
      
      if (oldIndex === -1 || newIndex === -1) return prev;
      
      const newTasks = [...prev];
      const [movedTask] = newTasks.splice(oldIndex, 1);
      newTasks.splice(newIndex, 0, movedTask);
      
      return newTasks;
    });
  }, []);

  const addNote = useCallback(async (taskId: string, content: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const newNote: Note = {
      id: Date.now().toString(),
      content,
      createdAt: new Date(),
    };

    const updatedNotes = [...task.notes, newNote];
    await updateTask(taskId, { notes: updatedNotes });
  }, [tasks, updateTask]);

  const deleteNote = useCallback(async (taskId: string, noteId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const updatedNotes = task.notes.filter(note => note.id !== noteId);
    await updateTask(taskId, { notes: updatedNotes });
  }, [tasks, updateTask]);

  const updateNote = useCallback(async (taskId: string, noteId: string, content: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const updatedNotes = task.notes.map(note =>
      note.id === noteId ? { ...note, content } : note
    );
    await updateTask(taskId, { notes: updatedNotes });
  }, [tasks, updateTask]);

  const addLink = useCallback(async (taskId: string, link: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const updatedLinks = [...task.links, link];
    await updateTask(taskId, { links: updatedLinks });
  }, [tasks, updateTask]);

  const deleteLink = useCallback(async (taskId: string, linkIndex: number) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const updatedLinks = [...task.links];
    updatedLinks.splice(linkIndex, 1);
    await updateTask(taskId, { links: updatedLinks });
  }, [tasks, updateTask]);

  const stats = useMemo<TaskStats>(() => ({
    total: tasks.length,
    pendiente: tasks.filter(t => t.status === 'pendiente').length,
    enProgreso: tasks.filter(t => t.status === 'en-progreso').length,
    completada: tasks.filter(t => t.status === 'completada').length
  }), [tasks]);

  return { 
    tasks, 
    addTask, 
    updateTask, 
    deleteTask, 
    reorderTasks, 
    stats,
    addNote,
    deleteNote,
    updateNote,
    addLink,
    deleteLink,
    loading,
    error,
  };
};