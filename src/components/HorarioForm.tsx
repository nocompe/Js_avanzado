import { useState, type FormEvent } from 'react';
import { BookOpen, Clock, User, BarChart3, Palette, FileText } from 'lucide-react';
import type { Horario } from '../types/horario.types';

interface HorarioFormProps {
    onSubmit: (horario: Omit<Horario, 'id'>) => Promise<void>;
    initialData?: Horario;
    onCancel?: () => void;
}

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'] as const;

/**
 * Formulario para crear/editar horarios - Totalmente responsivo
 */
export const HorarioForm = ({ onSubmit, initialData, onCancel }: HorarioFormProps) => {
    const [formData, setFormData] = useState({
        dia: initialData?.dia || 'Lunes',
        horaInicio: initialData?.horaInicio || '08:00',
        horaFin: initialData?.horaFin || '10:00',
        cursoId: initialData?.cursoId || '',
        profesor: initialData?.profesor || '',
        nota: initialData?.nota || '',
        color: initialData?.color || '#6366f1',
        creditos: initialData?.creditos || 0,
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await onSubmit(formData as Omit<Horario, 'id'>);
            // Resetear formulario si es creación
            if (!initialData) {
                setFormData({
                    dia: 'Lunes',
                    horaInicio: '08:00',
                    horaFin: '10:00',
                    cursoId: '',
                    profesor: '',
                    nota: '',
                    color: '#6366f1',
                    creditos: 0,
                });
            }
        } catch (error) {
            // Error manejado por el hook
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 border border-gray-200 dark:border-gray-700 transition-colors">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-1.5 sm:p-2 rounded-lg">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    {initialData ? 'Editar Horario' : 'Nuevo Horario'}
                </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {/* Día */}
                <div>
                    <label htmlFor="dia" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg> Día de la semana
                    </label>
                    <select
                        id="dia"
                        value={formData.dia}
                        onChange={(e) => setFormData({ ...formData, dia: e.target.value as Horario['dia'] })}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium text-sm sm:text-base"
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
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium text-sm sm:text-base"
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
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium text-sm sm:text-base"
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
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium text-sm sm:text-base"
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
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium text-sm sm:text-base"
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
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium text-sm sm:text-base"
                    />
                </div>

                {/* Color */}
                <div>
                    <label htmlFor="color" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                        <Palette size={16} /> Color
                    </label>
                    <div className="flex gap-2">
                        <input
                            id="color"
                            type="color"
                            value={formData.color}
                            onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                            className="h-11 w-20 border-2 border-gray-200 dark:border-gray-600 rounded-xl cursor-pointer"
                        />
                        <input
                            type="text"
                            value={formData.color}
                            onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                            placeholder="#6366f1"
                            className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium text-sm sm:text-base"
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
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 font-medium text-sm sm:text-base resize-none"
                    />
                </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-gray-200 dark:border-gray-700">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2.5 sm:py-3 px-4 sm:px-6 rounded-xl hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                    {isSubmitting ? (
                        <>
                            <svg className="animate-spin h-4 w-4 sm:h-5 sm:w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Guardando...
                        </>
                    ) : (
                        <>
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {initialData ? 'Actualizar Horario' : 'Crear Horario'}
                        </>
                    )}
                </button>
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="w-full sm:flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 py-2.5 sm:py-3 px-4 sm:px-6 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 font-semibold flex items-center justify-center gap-2 text-sm sm:text-base"
                    >
                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        Cancelar
                    </button>
                )}
            </div>
        </form>
    );
};
