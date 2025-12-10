import { useMemo } from 'react';
import type { Task} from '../types/task.types';
import type{ProductivityData, PriorityDistribution, WeeklyProgress } from '../types/stats.types';

export const useAnalytics = (tasks: Task[]) => {
  // Productividad de los últimos 7 días
  const productivityData = useMemo<ProductivityData[]>(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      date.setHours(0, 0, 0, 0);
      return date;
    });

    return last7Days.map(date => {
      const dateStr = date.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' });
      const nextDay = new Date(date);
      nextDay.setDate(nextDay.getDate() + 1);

      const completed = tasks.filter(task => {
        const updatedDate = new Date(task.createdAt);
        return task.status === 'completada' && 
               updatedDate >= date && 
               updatedDate < nextDay;
      }).length;

      const created = tasks.filter(task => {
        const createdDate = new Date(task.createdAt);
        return createdDate >= date && createdDate < nextDay;
      }).length;

      return {
        date: dateStr,
        completed,
        created,
      };
    });
  }, [tasks]);

  // Distribución de prioridades
  const priorityDistribution = useMemo<PriorityDistribution[]>(() => {
    const alta = tasks.filter(t => t.priority === 'alta' && t.status !== 'completada').length;
    const media = tasks.filter(t => t.priority === 'media' && t.status !== 'completada').length;
    const baja = tasks.filter(t => t.priority === 'baja' && t.status !== 'completada').length;

    return [
      { name: 'Alta', value: alta, color: '#ef4444' },
      { name: 'Media', value: media, color: '#f59e0b' },
      { name: 'Baja', value: baja, color: '#10b981' },
    ].filter(item => item.value > 0);
  }, [tasks]);

  // Progreso semanal
  const weeklyProgress = useMemo<WeeklyProgress[]>(() => {
    const weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    const today = new Date();
    const currentDay = today.getDay();

    return weekDays.map((day, index) => {
      const dayDiff = index - currentDay;
      const targetDate = new Date(today);
      targetDate.setDate(today.getDate() + dayDiff);
      targetDate.setHours(0, 0, 0, 0);
      
      const nextDay = new Date(targetDate);
      nextDay.setDate(targetDate.getDate() + 1);

      const tareas = tasks.filter(task => {
        const taskDate = new Date(task.dueDate);
        taskDate.setHours(0, 0, 0, 0);
        return taskDate >= targetDate && taskDate < nextDay;
      }).length;

      return { day, tareas };
    });
  }, [tasks]);

  // Tasa de completación
  const completionRate = useMemo(() => {
    if (tasks.length === 0) return 0;
    const completed = tasks.filter(t => t.status === 'completada').length;
    return Math.round((completed / tasks.length) * 100);
  }, [tasks]);

  // Tareas vencidas
  const overdueTasks = useMemo(() => {
    const now = new Date();
    return tasks.filter(task => 
      task.status !== 'completada' && new Date(task.dueDate) < now
    ).length;
  }, [tasks]);

  // Racha actual
  const currentStreak = useMemo(() => {
    const sortedTasks = [...tasks]
      .filter(t => t.status === 'completada')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      
      const hasTaskOnDay = sortedTasks.some(task => {
        const taskDate = new Date(task.createdAt);
        taskDate.setHours(0, 0, 0, 0);
        return taskDate.getTime() === checkDate.getTime();
      });

      if (hasTaskOnDay) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }

    return streak;
  }, [tasks]);

  // Tiempo promedio hasta completar
  const avgCompletionTime = useMemo(() => {
    const completedTasks = tasks.filter(t => t.status === 'completada');
    if (completedTasks.length === 0) return 0;

    const totalDays = completedTasks.reduce((acc, task) => {
      const created = new Date(task.createdAt).getTime();
      const due = new Date(task.dueDate).getTime();
      const days = Math.abs(Math.ceil((due - created) / (1000 * 60 * 60 * 24)));
      return acc + days;
    }, 0);

    return Math.round(totalDays / completedTasks.length);
  }, [tasks]);

  return {
    productivityData,
    priorityDistribution,
    weeklyProgress,
    completionRate,
    overdueTasks,
    currentStreak,
    avgCompletionTime,
  };
};