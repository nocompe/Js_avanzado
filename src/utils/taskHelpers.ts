import type { Task, CalendarDay } from '../types/task.types';

// ==================== UTILITY FUNCTIONS ====================
export const getPriorityColor = (priority: string): string => {
  const colors = {
    'alta': 'bg-red-100 text-red-700 border-red-300',
    'media': 'bg-yellow-100 text-yellow-700 border-yellow-300',
    'baja': 'bg-green-100 text-green-700 border-green-300'
  };
  return colors[priority as keyof typeof colors] || '';
};

export const getStatusColor = (status: string): string => {
  const colors = {
    'pendiente': 'text-orange-500',
    'en-progreso': 'text-blue-500',
    'completada': 'text-green-500'
  };
  return colors[status as keyof typeof colors] || '';
};

export const generateCalendarDays = (currentDate: Date, tasks: Task[]): CalendarDay[] => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - startDate.getDay());
  
  const days: CalendarDay[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  for (let i = 0; i < 42; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    date.setHours(0, 0, 0, 0);
    
    const dayTasks = tasks.filter(task => {
      const taskDate = new Date(task.dueDate);
      taskDate.setHours(0, 0, 0, 0);
      return taskDate.getTime() === date.getTime();
    });
    
    days.push({
      date,
      tasks: dayTasks,
      isCurrentMonth: date.getMonth() === month,
      isToday: date.getTime() === today.getTime()
    });
  }
  
  return days;
};