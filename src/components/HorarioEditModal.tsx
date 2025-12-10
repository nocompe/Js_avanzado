import { useState, useEffect, type FormEvent } from 'react';
import { BookOpen, Clock, User, BarChart3, Palette, FileText } from 'lucide-react';
import type { Horario } from '../types/horario.types';

interface HorarioEditModalProps {
    horario: Horario;
    onClose: () => void;
    onSave: (id: string, data: Omit<Horario, 'id'>) => Promise<void>;
    onDelete: (id: string) => Promise<void>;
}

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'] as const;

export const HorarioEditModal = ({ horario, onClose, onSave, onDelete }: HorarioEditModalProps) => {
    const [formData, setFormData] = useState({
        dia: horario.dia,
        horaInicio: horario.horaInicio,
        horaFin: horario.horaFin,
        cursoId: horario.cursoId,
        profesor: horario.profesor || '',
        nota: horario.nota || '',
        color: horario.color || '#6366f1',
        creditos: horario.creditos || 0,
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    // Cerrar modal con ESC
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [onClose]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await onSave(horario.id, formData as Omit<Horario, 'id'>);
            onClose();
        } catch (error) {
            // El error ya se maneja en el hook
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async () => {
        setIsSubmitting(true);
        try {
            await onDelete(horario.id);
            onClose();
        } catch (error) {
            // El error ya se maneja en el hook
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-gray-200 dark:border-gray-700">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-800">
                    <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2.5 rounded-xl shadow-lg">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Editar Horario</h2>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{formData.cursoId}</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition-colors"
                    >
                        <svg className="w-6 h-6 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Día */}
                        <div>
                            <label htmlFor="dia" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg> Día de la semana
                            </label>
                            <select
                                id="dia"
                                value={formData.dia}
                                onChange={(e) => setFormData({ ...formData, dia: e.target.value as Horario['dia'] })}
                                className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium"
                                required
                            >
                                {DIAS.map((dia) => (
                                    <option key={dia} value={dia}>
                                        {dia}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Curso ID */}
                        <div>
                            <label htmlFor="cursoId" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                                <BookOpen size={16} /> ID del Curso
                            </label>
                            <input
                                id="cursoId"
                                type="text"
                                value={formData.cursoId}
                                onChange={(e) => setFormData({ ...formData, cursoId: e.target.value })}
                                placeholder="Ej: CALC-II, FIS-III"
                                className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium"
                                required
                            />
                        </div>

                        {/* Hora Inicio */}
                        <div>
                            <label htmlFor="horaInicio" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                                <Clock size={16} /> Hora de Inicio
                            </label>
                            <input
                                id="horaInicio"
                                type="time"
                                value={formData.horaInicio}
                                onChange={(e) => setFormData({ ...formData, horaInicio: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium"
                                required
                            />
                        </div>

                        {/* Hora Fin */}
                        <div>
                            <label htmlFor="horaFin" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                                <Clock size={16} /> Hora de Fin
                            </label>
                            <input
                                id="horaFin"
                                type="time"
                                value={formData.horaFin}
                                onChange={(e) => setFormData({ ...formData, horaFin: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium"
                                required
                            />
                        </div>

                        {/* Profesor */}
                        <div>
                            <label htmlFor="profesor" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                                <User size={16} /> Profesor
                            </label>
                            <input
                                id="profesor"
                                type="text"
                                value={formData.profesor}
                                onChange={(e) => setFormData({ ...formData, profesor: e.target.value })}
                                placeholder="Nombre del profesor"
                                className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium"
                            />
                        </div>

                        {/* Créditos */}
                        <div>
                            <label htmlFor="creditos" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                                <BarChart3 size={16} /> Créditos
                            </label>
                            <input
                                id="creditos"
                                type="number"
                                min="0"
                                max="10"
                                step="1"
                                value={formData.creditos}
                                onChange={(e) => setFormData({ ...formData, creditos: parseInt(e.target.value) || 0 })}
                                placeholder="Ej: 3"
                                className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium"
                            />
                        </div>

                        {/* Color */}
                        <div className="sm:col-span-2">
                            <label htmlFor="color" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                                <Palette size={16} /> Color
                            </label>
                            <div className="flex gap-3">
                                <input
                                    id="color"
                                    type="color"
                                    value={formData.color}
                                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                                    className="h-12 w-24 border-2 border-gray-200 dark:border-gray-600 rounded-xl cursor-pointer"
                                />
                                <input
                                    type="text"
                                    value={formData.color}
                                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                                    placeholder="#6366f1"
                                    className="flex-1 px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium"
                                />
                            </div>
                        </div>

                        {/* Nota */}
                        <div className="sm:col-span-2">
                            <label htmlFor="nota" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                                <FileText size={16} /> Nota o Comentario
                            </label>
                            <textarea
                                id="nota"
                                value={formData.nota}
                                onChange={(e) => setFormData({ ...formData, nota: e.target.value })}
                                placeholder="Información adicional sobre la clase..."
                                rows={3}
                                className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium resize-none"
                            />
                        </div>
                    </div>
                </form>

                {/* Footer con botones */}
                <div className="flex flex-col sm:flex-row gap-3 p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-750">
                    {showDeleteConfirm ? (
                        <div className="flex-1 flex flex-col sm:flex-row gap-3">
                            <div className="flex-1 flex items-center gap-2 text-red-600 dark:text-red-400 font-semibold text-sm">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                                ¿Confirmas eliminar?
                            </div>
                            <button
                                onClick={handleDelete}
                                disabled={isSubmitting}
                                className="sm:w-auto bg-red-600 text-white py-3 px-6 rounded-xl hover:bg-red-700 disabled:opacity-50 transition-all font-semibold shadow-lg"
                            >
                                Sí, eliminar
                            </button>
                            <button
                                onClick={() => setShowDeleteConfirm(false)}
                                className="sm:w-auto bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 px-6 rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-all font-semibold"
                            >
                                Cancelar
                            </button>
                        </div>
                    ) : (
                        <>
                            <button
                                type="button"
                                onClick={() => setShowDeleteConfirm(true)}
                                className="sm:w-auto bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 py-3 px-6 rounded-xl hover:bg-red-200 dark:hover:bg-red-900/40 transition-all font-semibold flex items-center justify-center gap-2"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                Eliminar
                            </button>
                            <div className="flex-1 flex flex-col sm:flex-row gap-3">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 px-6 rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-all font-semibold"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                    className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-6 rounded-xl hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 transition-all font-semibold shadow-lg flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Guardando...
                                        </>
                                    ) : (
                                        <>
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            Guardar Cambios
                                        </>
                                    )}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};
