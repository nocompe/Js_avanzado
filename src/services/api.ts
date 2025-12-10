import type { Task } from '../types/task.types';
import { API_CONFIG } from '../constants/app.constants';

const API_URL = API_CONFIG.BASE_URL;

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

interface Settings {
  theme: 'light' | 'dark';
  notifications: boolean;
  pomodoroTime: number;
}

interface PomodoroSession {
  id: string;
  taskId: string;
  duration: number;
  completedAt: Date;
}

export const api = {
  // ==================== TASKS ====================
  async getTasks(): Promise<Task[]> {
    const response = await fetch(`${API_URL}/tasks`);
    const tasks: ApiTask[] = await response.json();
    
    // Convertir fechas de string a Date
    return tasks.map((task) => ({
      ...task,
      dueDate: new Date(task.dueDate),
      createdAt: new Date(task.createdAt),
      notes: task.notes?.map((note) => ({
        ...note,
        createdAt: new Date(note.createdAt)
      })) || [],
      links: task.links || [],
      priority: task.priority as Task['priority'],
      status: task.status as Task['status'],
    }));
  },

  async createTask(task: Task): Promise<Task> {
    const response = await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task),
    });
    return response.json();
  },

  async updateTask(id: string, updates: Partial<Task>): Promise<Task> {
    const response = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    return response.json();
  },

  async deleteTask(id: string): Promise<void> {
    await fetch(`${API_URL}/tasks/${id}`, {
      method: 'DELETE',
    });
  },

  // ==================== SETTINGS ====================
  async getSettings(): Promise<Settings> {
    const response = await fetch(`${API_URL}/settings`);
    return response.json();
  },

  async updateSettings(settings: Partial<Settings>): Promise<Settings> {
    const response = await fetch(`${API_URL}/settings`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    return response.json();
  },

  // ==================== POMODORO SESSIONS ====================
  async getPomodoroSessions(): Promise<PomodoroSession[]> {
    const response = await fetch(`${API_URL}/pomodoroSessions`);
    return response.json();
  },

  async createPomodoroSession(session: Omit<PomodoroSession, 'id'>): Promise<PomodoroSession> {
    const response = await fetch(`${API_URL}/pomodoroSessions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(session),
    });
    return response.json();
  },
};