// ==================== COMMON TYPES ====================
export type ViewMode = 'dashboard' | 'list' | 'horarios' | 'calendar' | 'analytics' | 'grades';

export interface DragEndEvent {
  active: { id: string };
  over: { id: string } | null;
}

export interface SubjectCategory {
  name: string;
  color: string;
  icon?: string;
}

export interface SubjectColors {
  [key: string]: string;
}

export interface Note {
  id: string;
  content: string;
  createdAt: Date;
}
