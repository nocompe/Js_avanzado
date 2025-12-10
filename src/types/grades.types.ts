// ==================== GRADES TYPES ====================

export interface GradeItem {
  id: string;
  nota: number;
  porcentaje: number;
}

export interface GradeSubject {
  id: string;
  nombre: string;
  notas: GradeItem[];
  notaAprobacion: number;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface GradeStats {
  promedioActual: number;
  porcentajeAcumulado: number;
  porcentajeRestante: number;
  notaNecesaria: number | null;
  aprobado: boolean | null;
}
