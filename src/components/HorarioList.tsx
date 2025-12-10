import { useState } from 'react';
import { useHorarios } from '../hooks/useHorarios';
import { HorarioForm } from './HorarioForm';
import { HorarioWeekView } from './HorarioWeekView';
import { HorarioEditModal } from './HorarioEditModal';
import { HorarioDashboard } from './HorarioDashboard';
import type { Horario } from '../types/horario.types';

/**
 * Componente principal de gestión de horarios
 * Muestra lista de horarios con CRUD completo - Totalmente responsivo
 */
export const HorarioList = () => {
    const { horarios, loading, createHorario, updateHorario, deleteHorario } = useHorarios();
    const [editingHorario, setEditingHorario] = useState<Horario | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedHorario, setSelectedHorario] = useState<Horario | null>(null);

    const handleCreate = async (horario: Omit<Horario, 'id'>) => {
        await createHorario(horario);
        setShowForm(false);
    };

    const handleUpdate = async (horario: Omit<Horario, 'id'>) => {
        if (editingHorario) {
            await updateHorario(editingHorario.id, horario);
            setEditingHorario(null);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('¿Estás seguro de eliminar este horario?')) {
            await deleteHorario(id);
        }
    };

    if (loading && horarios.length === 0) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-indigo-600 mx-auto"></div>
                    <p className="mt-4 text-sm sm:text-base text-gray-600 dark:text-gray-300">Cargando horarios...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-4 sm:space-y-6">
            {/* Dashboard de estadísticas */}
            {horarios.length > 0 && (
                <div className="animate-fadeIn">
                    <HorarioDashboard horarios={horarios} />
                </div>
            )}

            {/* Vista semanal de horarios */}
            {horarios.length > 0 && (
                <div className="animate-fadeIn">
                    <HorarioWeekView 
                        horarios={horarios} 
                        onEditHorario={(horario) => {
                            setSelectedHorario(horario);
                            setShowEditModal(true);
                        }}
                    />
                </div>
            )}

            {/* Modal de edición */}
            {showEditModal && selectedHorario && (
                <HorarioEditModal
                    horario={selectedHorario}
                    onClose={() => {
                        setShowEditModal(false);
                        setSelectedHorario(null);
                    }}
                    onSave={updateHorario}
                    onDelete={deleteHorario}
                />
            )}

            {/* Header mejorado y responsivo */}
            <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700 transition-colors">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 sm:p-3 rounded-lg sm:rounded-xl shadow-md">
                            <svg className="w-5 h-5 sm:w-7 sm:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">Gestión de Horarios</h1>
                            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1">Organiza tus clases semanales</p>
                        </div>
                    </div>
                    <button
                        onClick={() => {
                            setShowForm(!showForm);
                            setEditingHorario(null);
                        }}
                        className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
                    >
                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        {showForm ? 'Cancelar' : 'Nuevo Horario'}
                    </button>
                </div>
            </div>

            {/* Form */}
            {(showForm || editingHorario) && (
                <div className="animate-fadeIn">
                    <HorarioForm
                        onSubmit={editingHorario ? handleUpdate : handleCreate}
                        initialData={editingHorario || undefined}
                        onCancel={() => {
                            setShowForm(false);
                            setEditingHorario(null);
                        }}
                    />
                </div>
            )}

            {/* List */}
            {horarios.length === 0 ? (
                <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg p-8 sm:p-12 text-center border border-gray-200 dark:border-gray-700 transition-colors">
                    <div className="max-w-md mx-auto">
                        <div className="bg-gradient-to-br from-indigo-100 to-purple-100 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg
                                className="w-8 h-8 sm:w-10 sm:h-10 text-indigo-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">No hay horarios registrados</h3>
                        <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mb-6">Comienza creando tu primer horario de clases</p>
                        <button
                            onClick={() => setShowForm(true)}
                            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 font-semibold inline-flex items-center gap-2 shadow-lg text-sm sm:text-base"
                        >
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            Crear Primer Horario
                        </button>
                    </div>
                </div>
            ) : (
                <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    {horarios.map((horario) => (
                        <div
                            key={horario.id}
                            className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 transform hover:-translate-y-1"
                        >
                            <div className="flex justify-between items-start mb-3 sm:mb-4">
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <div className="w-3 h-3 sm:w-4 sm:h-4 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full shadow-md"></div>
                                    <h3 className="font-bold text-lg sm:text-xl text-gray-900 dark:text-white">{horario.dia}</h3>
                                </div>
                                <span className="text-xs bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-800 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full font-semibold border border-indigo-200">
                                    {horario.cursoId}
                                </span>
                            </div>

                            <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-5">
                                <div className="flex items-center gap-2 sm:gap-3 text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 p-2.5 sm:p-3 rounded-xl transition-colors">
                                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                        />
                                    </svg>
                                    <span className="font-semibold text-xs sm:text-sm">
                                        {horario.horaInicio} - {horario.horaFin}
                                    </span>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => {
                                        setEditingHorario(horario);
                                        setShowForm(false);
                                    }}
                                    className="flex-1 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl hover:from-blue-100 hover:to-indigo-100 transition-all duration-200 text-xs sm:text-sm font-semibold border border-blue-200 flex items-center justify-center gap-1.5 sm:gap-2"
                                >
                                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                    Editar
                                </button>
                                <button
                                    onClick={() => handleDelete(horario.id)}
                                    className="flex-1 bg-gradient-to-r from-red-50 to-pink-50 text-red-700 py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl hover:from-red-100 hover:to-pink-100 transition-all duration-200 text-xs sm:text-sm font-semibold border border-red-200 flex items-center justify-center gap-1.5 sm:gap-2"
                                >
                                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                    Eliminar
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
