// ==================== STATS TYPES ====================
export interface TaskStats {
  total: number;
  pendiente: number;
  enProgreso: number;
  completada: number;
}

export interface PomodoroSession {
  taskId: string;
  duration: number;
  completedAt: Date;
}

export interface PomodoroStats {
  total: number;
  today: number;
  thisWeek: number;
}

export interface ProductivityData {
  date: string;
  completed: number;
  created: number;
}

export interface PriorityDistribution {
  name: string;
  value: number;
  color: string;
}

export interface WeeklyProgress {
  day: string;
  tareas: number;
}
