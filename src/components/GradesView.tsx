import { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  BookOpen, 
  TrendingUp, 
  Target, 
  Award,
  AlertCircle,
  CheckCircle,
  XCircle,
  Calculator,
  Percent,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useGrades } from '../hooks/useGrades';
import type { GradeSubject, GradeItem } from '../types/grades.types';

export const GradesView = () => {
  const {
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
  } = useGrades();

  const [showNewSubjectForm, setShowNewSubjectForm] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectAprobacion, setNewSubjectAprobacion] = useState(11.6);
  const [expandedSubjects, setExpandedSubjects] = useState<Set<string>>(new Set());
  const [editingSubject, setEditingSubject] = useState<string | null>(null);
  const [editSubjectName, setEditSubjectName] = useState('');
  const [editSubjectAprobacion, setEditSubjectAprobacion] = useState(11.6);

  // Estado para notas en edición
  const [editingGrade, setEditingGrade] = useState<{ subjectId: string; gradeId: string } | null>(null);
  const [editGradeNota, setEditGradeNota] = useState(0);
  const [editGradePorcentaje, setEditGradePorcentaje] = useState(0);

  // Estado para nuevas notas por materia
  const [newGrades, setNewGrades] = useState<Record<string, { nota: string; porcentaje: string }>>({});

  const handleCreateSubject = async () => {
    if (!newSubjectName.trim()) return;
    
    await createSubject(newSubjectName.trim(), newSubjectAprobacion);
    setNewSubjectName('');
    setNewSubjectAprobacion(11.6);
    setShowNewSubjectForm(false);
  };

  const handleDeleteSubject = async (id: string) => {
    if (window.confirm('¿Estás seguro de eliminar esta materia y todas sus notas?')) {
      await deleteSubject(id);
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedSubjects(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const startEditSubject = (subject: GradeSubject) => {
    setEditingSubject(subject.id);
    setEditSubjectName(subject.nombre);
    setEditSubjectAprobacion(subject.notaAprobacion);
  };

  const saveEditSubject = async (id: string) => {
    await updateSubject(id, { 
      nombre: editSubjectName, 
      notaAprobacion: editSubjectAprobacion 
    });
    setEditingSubject(null);
  };

  const handleAddGrade = async (subjectId: string) => {
    const gradeData = newGrades[subjectId];
    if (!gradeData) return;
    
    const nota = parseFloat(gradeData.nota);
    const porcentaje = parseFloat(gradeData.porcentaje);
    
    if (isNaN(nota) || isNaN(porcentaje)) return;
    if (nota < 0 || nota > 20 || porcentaje < 0 || porcentaje > 100) return;
    
    await addGrade(subjectId, nota, porcentaje);
    setNewGrades(prev => ({ ...prev, [subjectId]: { nota: '', porcentaje: '' } }));
  };

  const startEditGrade = (subjectId: string, grade: GradeItem) => {
    setEditingGrade({ subjectId, gradeId: grade.id });
    setEditGradeNota(grade.nota);
    setEditGradePorcentaje(grade.porcentaje);
  };

  const saveEditGrade = async () => {
    if (!editingGrade) return;
    
    await updateGrade(editingGrade.subjectId, editingGrade.gradeId, {
      nota: editGradeNota,
      porcentaje: editGradePorcentaje,
    });
    setEditingGrade(null);
  };

  const handleDeleteGrade = async (subjectId: string, gradeId: string) => {
    if (window.confirm('¿Estás seguro de eliminar esta nota?')) {
      await deleteGrade(subjectId, gradeId);
    }
  };

  const getNewGradeValue = (subjectId: string, field: 'nota' | 'porcentaje') => {
    return newGrades[subjectId]?.[field] || '';
  };

  const setNewGradeValue = (subjectId: string, field: 'nota' | 'porcentaje', value: string) => {
    setNewGrades(prev => ({
      ...prev,
      [subjectId]: {
        ...prev[subjectId],
        [field]: value,
      },
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-300">Cargando notas...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg flex items-center gap-3">
        <AlertCircle size={24} />
        <div>
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6 transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 sm:p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl">
              <Calculator size={24} className="sm:w-7 sm:h-7 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">Calculadora de Notas</h2>
              <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm">Calcula tu promedio por porcentajes</p>
            </div>
          </div>
          
          <button
            onClick={() => setShowNewSubjectForm(true)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-md"
          >
            <Plus size={20} />
            <span>Nueva Materia</span>
          </button>
        </div>
      </div>

      {/* Formulario Nueva Materia */}
      {showNewSubjectForm && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6 transition-colors animate-fadeIn">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <BookOpen size={20} />
            Nueva Materia
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Nombre de la materia
              </label>
              <input
                type="text"
                value={newSubjectName}
                onChange={(e) => setNewSubjectName(e.target.value)}
                placeholder="Ej: Cálculo II"
                className="w-full px-3 sm:px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-sm sm:text-base"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Nota de aprobación
              </label>
              <input
                type="number"
                value={newSubjectAprobacion}
                onChange={(e) => setNewSubjectAprobacion(Number(e.target.value))}
                min={0}
                max={20}
                step={0.1}
                className="w-full px-3 sm:px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-sm sm:text-base"
              />
            </div>
          </div>
          
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 mt-4">
            <button
              onClick={() => setShowNewSubjectForm(false)}
              className="w-full sm:w-auto px-4 py-2.5 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleCreateSubject}
              disabled={!newSubjectName.trim()}
              className="w-full sm:w-auto px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Save size={18} />
              Guardar
            </button>
          </div>
        </div>
      )}

      {/* Lista de Materias */}
      {subjects.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12 text-center transition-colors">
          <BookOpen size={64} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
          <p className="text-gray-500 dark:text-gray-400 text-lg">No hay materias registradas</p>
          <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">Crea una materia para comenzar a registrar tus notas</p>
        </div>
      ) : (
        <div className="space-y-4">
          {subjects.map((subject) => {
            const stats = calculateStats(subject);
            const isExpanded = expandedSubjects.has(subject.id);
            const isEditing = editingSubject === subject.id;
            
            return (
              <div
                key={subject.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg transition-colors overflow-hidden"
              >
                {/* Cabecera de Materia */}
                <div className="p-3 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                    {isEditing ? (
                      <div className="flex-1 flex flex-col gap-3">
                        <input
                          type="text"
                          value={editSubjectName}
                          onChange={(e) => setEditSubjectName(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white text-sm sm:text-base"
                        />
                        <div className="flex items-center gap-2">
                          <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Aprobación:</span>
                          <input
                            type="number"
                            value={editSubjectAprobacion}
                            onChange={(e) => setEditSubjectAprobacion(Number(e.target.value))}
                            min={0}
                            max={20}
                            step={0.1}
                            className="w-20 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white text-sm"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-white">
                          {subject.nombre}
                        </h3>
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-[10px] sm:text-xs text-gray-600 dark:text-gray-400">
                          Aprobación: {subject.notaAprobacion}
                        </span>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2">
                      {isEditing ? (
                        <>
                          <button
                            onClick={() => saveEditSubject(subject.id)}
                            className="p-2 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-lg transition-colors"
                            title="Guardar"
                          >
                            <Save size={18} />
                          </button>
                          <button
                            onClick={() => setEditingSubject(null)}
                            className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                            title="Cancelar"
                          >
                            <X size={18} />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => startEditSubject(subject)}
                            className="p-2 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                            title="Editar"
                          >
                            <Edit3 size={18} />
                          </button>
                          <button
                            onClick={() => handleDeleteSubject(subject.id)}
                            className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                            title="Eliminar"
                          >
                            <Trash2 size={18} />
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => toggleExpand(subject.id)}
                        className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </button>
                    </div>
                  </div>

                  {/* Estadísticas de la materia */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mt-4">
                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-2 sm:p-3">
                      <div className="flex items-center gap-1 sm:gap-2 text-blue-600 dark:text-blue-400 mb-1">
                        <TrendingUp size={14} className="sm:w-4 sm:h-4" />
                        <span className="text-[10px] sm:text-xs font-medium">Promedio</span>
                      </div>
                      <p className="text-lg sm:text-xl font-bold text-blue-700 dark:text-blue-300">
                        {stats.promedioActual.toFixed(1)}
                      </p>
                    </div>
                    
                    <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-2 sm:p-3">
                      <div className="flex items-center gap-1 sm:gap-2 text-purple-600 dark:text-purple-400 mb-1">
                        <Percent size={14} className="sm:w-4 sm:h-4" />
                        <span className="text-[10px] sm:text-xs font-medium">Evaluado</span>
                      </div>
                      <p className="text-lg sm:text-xl font-bold text-purple-700 dark:text-purple-300">
                        {stats.porcentajeAcumulado}%
                      </p>
                    </div>
                    
                    <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-2 sm:p-3">
                      <div className="flex items-center gap-1 sm:gap-2 text-orange-600 dark:text-orange-400 mb-1">
                        <Target size={14} className="sm:w-4 sm:h-4" />
                        <span className="text-[10px] sm:text-xs font-medium">Necesitas</span>
                      </div>
                      <p className="text-lg sm:text-xl font-bold text-orange-700 dark:text-orange-300">
                        {stats.notaNecesaria !== null ? stats.notaNecesaria.toFixed(1) : '-'}
                      </p>
                    </div>
                    
                    <div className={`rounded-lg p-2 sm:p-3 ${
                      stats.aprobado === null 
                        ? 'bg-gray-50 dark:bg-gray-700' 
                        : stats.aprobado 
                          ? 'bg-green-50 dark:bg-green-900/20' 
                          : 'bg-red-50 dark:bg-red-900/20'
                    }`}>
                      <div className={`flex items-center gap-1 sm:gap-2 mb-1 ${
                        stats.aprobado === null 
                          ? 'text-gray-600 dark:text-gray-400' 
                          : stats.aprobado 
                            ? 'text-green-600 dark:text-green-400' 
                            : 'text-red-600 dark:text-red-400'
                      }`}>
                        <Award size={14} className="sm:w-4 sm:h-4" />
                        <span className="text-[10px] sm:text-xs font-medium">Estado</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {stats.aprobado === null ? (
                          <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Pendiente</span>
                        ) : stats.aprobado ? (
                          <>
                            <CheckCircle size={16} className="sm:w-[18px] sm:h-[18px] text-green-600 dark:text-green-400" />
                            <span className="text-xs sm:text-sm font-medium text-green-700 dark:text-green-300">Aprobado</span>
                          </>
                        ) : (
                          <>
                            <XCircle size={16} className="sm:w-[18px] sm:h-[18px] text-red-600 dark:text-red-400" />
                            <span className="text-xs sm:text-sm font-medium text-red-700 dark:text-red-300">Reprobado</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Lista de Notas (expandible) */}
                {isExpanded && (
                  <div className="border-t border-gray-200 dark:border-gray-700 p-3 sm:p-6 bg-gray-50 dark:bg-gray-900/50 animate-fadeIn">
                    <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-4">
                      Notas registradas
                    </h4>
                    
                    {/* Vista móvil - Cards */}
                    <div className="sm:hidden space-y-3">
                      {subject.notas.map((grade, index) => {
                        const isEditingThis = editingGrade?.subjectId === subject.id && editingGrade?.gradeId === grade.id;
                        
                        return (
                          <div key={grade.id} className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                            <div className="flex items-center justify-between mb-3">
                              <span className="font-medium text-gray-700 dark:text-gray-300">Nota {index + 1}</span>
                              <div className="flex items-center gap-1">
                                {isEditingThis ? (
                                  <>
                                    <button
                                      onClick={saveEditGrade}
                                      className="p-2 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-lg"
                                    >
                                      <Save size={18} />
                                    </button>
                                    <button
                                      onClick={() => setEditingGrade(null)}
                                      className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                                    >
                                      <X size={18} />
                                    </button>
                                  </>
                                ) : (
                                  <>
                                    <button
                                      onClick={() => startEditGrade(subject.id, grade)}
                                      className="p-2 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg"
                                    >
                                      <Edit3 size={18} />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteGrade(subject.id, grade.id)}
                                      className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg"
                                    >
                                      <Trash2 size={18} />
                                    </button>
                                  </>
                                )}
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="text-xs text-gray-500 dark:text-gray-400">Valor</label>
                                {isEditingThis ? (
                                  <input
                                    type="number"
                                    value={editGradeNota}
                                    onChange={(e) => setEditGradeNota(Number(e.target.value))}
                                    min={0}
                                    max={20}
                                    step={0.1}
                                    className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                                  />
                                ) : (
                                  <p className={`text-lg font-bold ${grade.nota >= 11.6 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                    {grade.nota}
                                  </p>
                                )}
                              </div>
                              <div>
                                <label className="text-xs text-gray-500 dark:text-gray-400">Porcentaje</label>
                                {isEditingThis ? (
                                  <input
                                    type="number"
                                    value={editGradePorcentaje}
                                    onChange={(e) => setEditGradePorcentaje(Number(e.target.value))}
                                    min={0}
                                    max={100}
                                    className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                                  />
                                ) : (
                                  <p className="text-lg font-bold text-gray-700 dark:text-gray-300">{grade.porcentaje}%</p>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      
                      {/* Agregar nota - móvil */}
                      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border-2 border-dashed border-gray-300 dark:border-gray-600">
                        <span className="font-medium text-gray-500 dark:text-gray-400 block mb-3">Nota {subject.notas.length + 1}</span>
                        <div className="grid grid-cols-2 gap-3 mb-3">
                          <div>
                            <label className="text-xs text-gray-500 dark:text-gray-400">Valor</label>
                            <input
                              type="number"
                              value={getNewGradeValue(subject.id, 'nota')}
                              onChange={(e) => setNewGradeValue(subject.id, 'nota', e.target.value)}
                              placeholder="0-20"
                              min={0}
                              max={20}
                              step={0.1}
                              className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-gray-500 dark:text-gray-400">Porcentaje</label>
                            <input
                              type="number"
                              value={getNewGradeValue(subject.id, 'porcentaje')}
                              onChange={(e) => setNewGradeValue(subject.id, 'porcentaje', e.target.value)}
                              placeholder="0-100"
                              min={0}
                              max={100}
                              className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                            />
                          </div>
                        </div>
                        <button
                          onClick={() => handleAddGrade(subject.id)}
                          disabled={!getNewGradeValue(subject.id, 'nota') || !getNewGradeValue(subject.id, 'porcentaje')}
                          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Plus size={18} />
                          <span>Agregar nota</span>
                        </button>
                      </div>
                    </div>
                    
                    {/* Vista desktop - Tabla */}
                    <div className="hidden sm:block overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="text-left text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            <th className="pb-3 font-medium">Nota</th>
                            <th className="pb-3 font-medium">Valor</th>
                            <th className="pb-3 font-medium">Porcentaje</th>
                            <th className="pb-3 font-medium text-right">Acciones</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                          {subject.notas.map((grade, index) => {
                            const isEditingThis = editingGrade?.subjectId === subject.id && editingGrade?.gradeId === grade.id;
                            
                            return (
                              <tr key={grade.id} className="text-gray-700 dark:text-gray-300">
                                <td className="py-3 font-medium">Nota {index + 1}</td>
                                <td className="py-3">
                                  {isEditingThis ? (
                                    <input
                                      type="number"
                                      value={editGradeNota}
                                      onChange={(e) => setEditGradeNota(Number(e.target.value))}
                                      min={0}
                                      max={20}
                                      step={0.1}
                                      className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                                    />
                                  ) : (
                                    <span className={`font-semibold ${
                                      grade.nota >= 11.6 
                                        ? 'text-green-600 dark:text-green-400' 
                                        : 'text-red-600 dark:text-red-400'
                                    }`}>
                                      {grade.nota}
                                    </span>
                                  )}
                                </td>
                                <td className="py-3">
                                  {isEditingThis ? (
                                    <div className="flex items-center gap-1">
                                      <input
                                        type="number"
                                        value={editGradePorcentaje}
                                        onChange={(e) => setEditGradePorcentaje(Number(e.target.value))}
                                        min={0}
                                        max={100}
                                        className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                                      />
                                      <span className="text-gray-500">%</span>
                                    </div>
                                  ) : (
                                    <span>{grade.porcentaje}%</span>
                                  )}
                                </td>
                                <td className="py-3 text-right">
                                  {isEditingThis ? (
                                    <div className="flex justify-end gap-1">
                                      <button
                                        onClick={saveEditGrade}
                                        className="p-1.5 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/30 rounded transition-colors"
                                        title="Guardar"
                                      >
                                        <Save size={16} />
                                      </button>
                                      <button
                                        onClick={() => setEditingGrade(null)}
                                        className="p-1.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
                                        title="Cancelar"
                                      >
                                        <X size={16} />
                                      </button>
                                    </div>
                                  ) : (
                                    <div className="flex justify-end gap-1">
                                      <button
                                        onClick={() => startEditGrade(subject.id, grade)}
                                        className="p-1.5 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded transition-colors"
                                        title="Editar"
                                      >
                                        <Edit3 size={16} />
                                      </button>
                                      <button
                                        onClick={() => handleDeleteGrade(subject.id, grade.id)}
                                        className="p-1.5 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
                                        title="Eliminar"
                                      >
                                        <Trash2 size={16} />
                                      </button>
                                    </div>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                          
                          {/* Fila para agregar nueva nota */}
                          <tr className="text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800">
                            <td className="py-3 font-medium text-gray-500 dark:text-gray-400">
                              Nota {subject.notas.length + 1}
                            </td>
                            <td className="py-3">
                              <input
                                type="number"
                                value={getNewGradeValue(subject.id, 'nota')}
                                onChange={(e) => setNewGradeValue(subject.id, 'nota', e.target.value)}
                                placeholder="0-20"
                                min={0}
                                max={20}
                                step={0.1}
                                className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                              />
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-1">
                                <input
                                  type="number"
                                  value={getNewGradeValue(subject.id, 'porcentaje')}
                                  onChange={(e) => setNewGradeValue(subject.id, 'porcentaje', e.target.value)}
                                  placeholder="0-100"
                                  min={0}
                                  max={100}
                                  className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                                />
                                <span className="text-gray-500">%</span>
                              </div>
                            </td>
                            <td className="py-3 text-right">
                              <button
                                onClick={() => handleAddGrade(subject.id)}
                                disabled={!getNewGradeValue(subject.id, 'nota') || !getNewGradeValue(subject.id, 'porcentaje')}
                                className="flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white rounded hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                              >
                                <Plus size={16} />
                                <span>Agregar nota</span>
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* Mensaje si porcentaje > 100 */}
                    {stats.porcentajeAcumulado > 100 && (
                      <div className="mt-4 p-3 bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 rounded-lg flex items-center gap-2 text-yellow-700 dark:text-yellow-300">
                        <AlertCircle size={20} />
                        <span className="text-sm">El porcentaje total supera el 100%. Revisa los porcentajes ingresados.</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
