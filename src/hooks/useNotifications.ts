import { useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import type { Task } from '../types/task.types';

export const useNotifications = (tasks: Task[]) => {
  // Solicitar permisos de notificación del navegador
  const requestNotificationPermission = useCallback(async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  }, []);

  // Mostrar notificación del navegador
  const showBrowserNotification = useCallback((title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: '/favicon.ico',
        badge: '/favicon.ico',
      });
    }
  }, []);

  // Verificar tareas próximas a vencer (cada minuto)
  useEffect(() => {
    requestNotificationPermission();

    const checkUpcomingTasks = () => {
      const now = new Date();
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(23, 59, 59, 999);

      tasks.forEach(task => {
        if (task.status === 'completada') return;

        const dueDate = new Date(task.dueDate);
        const hoursUntilDue = (dueDate.getTime() - now.getTime()) / (1000 * 60 * 60);

        // Notificar si faltan menos de 24 horas
        if (hoursUntilDue > 0 && hoursUntilDue <= 24) {
          const hasNotified = localStorage.getItem(`notified-${task.id}`);
          
          if (!hasNotified) {
            const message = hoursUntilDue < 1 
              ? `¡La tarea "${task.title}" vence en menos de 1 hora!`
              : `La tarea "${task.title}" vence mañana`;

            showBrowserNotification('⏰ Recordatorio de Tarea', message);
            toast.error(message, { duration: 5000 });
            
            localStorage.setItem(`notified-${task.id}`, 'true');
          }
        }

        // Notificar tareas vencidas
        if (hoursUntilDue < 0) {
          const hasOverdueNotified = localStorage.getItem(`overdue-${task.id}`);
          
          if (!hasOverdueNotified) {
            const daysOverdue = Math.abs(Math.floor(hoursUntilDue / 24));
            const message = `¡La tarea "${task.title}" está vencida hace ${daysOverdue} día(s)!`;
            
            showBrowserNotification('⚠️ Tarea Vencida', message);
            toast.error(message, { duration: 6000 });
            
            localStorage.setItem(`overdue-${task.id}`, 'true');
          }
        }
      });
    };

    // Verificar inmediatamente
    checkUpcomingTasks();

    // Verificar cada 5 minutos
    const interval = setInterval(checkUpcomingTasks, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [tasks, requestNotificationPermission, showBrowserNotification]);

  // Notificación de éxito
  const notifySuccess = useCallback((message: string) => {
    toast.success(message, { 
      duration: 3000,
      style: {
        background: '#10b981',
        color: '#fff',
      },
    });
  }, []);

  // Notificación de error
  const notifyError = useCallback((message: string) => {
    toast.error(message, { 
      duration: 4000,
      style: {
        background: '#ef4444',
        color: '#fff',
      },
    });
  }, []);

  // Notificación de información
  const notifyInfo = useCallback((message: string) => {
    toast(message, { 
      duration: 3000,
      icon: 'ℹ️',
      style: {
        background: '#3b82f6',
        color: '#fff',
      },
    });
  }, []);

  return {
    notifySuccess,
    notifyError,
    notifyInfo,
    requestNotificationPermission,
  };
};