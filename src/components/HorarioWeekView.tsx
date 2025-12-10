import { useMemo } from 'react';
import { User } from 'lucide-react';
import type { Horario } from '../types/horario.types';

interface HorarioWeekViewProps {
    horarios: Horario[];
    onEditHorario?: (horario: Horario) => void;
}

export const HorarioWeekView: React.FC<HorarioWeekViewProps> = ({ horarios, onEditHorario }) => {
    const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    
    // Generar horas desde las 07:00 hasta las 00:00 (24 horas completo)
    const horas = useMemo(() => {
        const horasArray: string[] = [];
        for (let i = 7; i <= 23; i++) {
            horasArray.push(`${i.toString().padStart(2, '0')}:00`);
        }
        horasArray.push('00:00'); // Agregar medianoche
        return horasArray;
    }, []);

    // Organizar horarios por día y hora
    const horariosPorDiaYHora = useMemo(() => {
        const mapa: { [key: string]: Horario } = {};
        horarios.forEach(horario => {
            const key = `${horario.dia}-${horario.horaInicio}`;
            mapa[key] = horario;
        });
        return mapa;
    }, [horarios]);

    return (
        <div className="bg-white dark:bg-gray-900 rounded-xl sm:rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700 transition-colors">
            {/* Header */}
            <div className="p-3 sm:p-5 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 transition-colors">
                <div className="flex items-center gap-2 sm:gap-3">
                    <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 sm:p-2.5 rounded-lg sm:rounded-xl shadow-lg">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-base sm:text-xl font-bold text-gray-900 dark:text-white">Mi Horario Semanal</h2>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Organiza tus clases por día y horario</p>
                    </div>
                </div>
            </div>

            {/* Grid de horario */}
            <div className="overflow-x-auto">
                <div className="inline-block min-w-full">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-gray-200 dark:bg-gray-700">
                                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[10px] sm:text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-r border-gray-300 dark:border-gray-600 w-16 sm:w-24 sticky left-0 bg-gray-200 dark:bg-gray-700">
                                    Hora
                                </th>
                                {dias.map(dia => (
                                    <th key={dia} className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[10px] sm:text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-r border-gray-300 dark:border-gray-600 min-w-[80px] sm:min-w-[140px]">
                                        <span className="hidden sm:inline">{dia}</span>
                                        <span className="sm:hidden">{dia.substring(0, 3)}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {horas.map((hora, horaIdx) => (
                                <tr key={hora} className="border-b border-gray-200 dark:border-gray-700">
                                    <td className="px-2 sm:px-4 py-2 sm:py-4 text-[10px] sm:text-sm text-gray-700 dark:text-gray-300 border-r border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 font-semibold sticky left-0">
                                        {hora}
                                    </td>
                                    {dias.map(dia => {
                                        const key = `${dia}-${hora}`;
                                        const horario = horariosPorDiaYHora[key];
                                        
                                        const cellClasses = `px-1.5 sm:px-3 py-2 sm:py-4 border-r border-gray-300 dark:border-gray-600 transition-colors ${
                                            horaIdx % 2 === 0 
                                                ? 'bg-white dark:bg-gray-800' 
                                                : 'bg-gray-50 dark:bg-gray-750'
                                        } ${horario ? 'cursor-pointer hover:bg-indigo-50 dark:hover:bg-gray-700' : ''}`;
                                        
                                        return (
                                            <td 
                                                key={key} 
                                                onClick={() => horario && onEditHorario && onEditHorario(horario)}
                                                className={cellClasses}
                                            >
                                                {horario && (
                                                    <div className="flex flex-col gap-0.5 sm:gap-1">
                                                        <span 
                                                            className="inline-flex items-center px-1.5 sm:px-3 py-0.5 sm:py-1.5 rounded-full text-[9px] sm:text-xs font-bold text-white shadow-lg"
                                                            style={{ backgroundColor: horario.color || '#6366f1' }}
                                                        >
                                                            <span className="truncate max-w-[60px] sm:max-w-none">{horario.cursoId}</span>
                                                            {horario.creditos && horario.creditos > 0 && (
                                                                <span className="ml-1 sm:ml-1.5 text-[8px] sm:text-[10px] opacity-90 hidden sm:inline">({horario.creditos} cr)</span>
                                                            )}
                                                        </span>
                                                        {horario.profesor && (
                                                            <span className="text-[9px] sm:text-xs text-gray-600 dark:text-gray-400 font-medium items-center gap-1 hidden sm:flex">
                                                                <User size={10} className="sm:w-3 sm:h-3" /> {horario.profesor}
                                                            </span>
                                                        )}
                                                        <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-500">
                                                            <span className="sm:hidden">{horario.horaInicio.substring(0,2)}-{horario.horaFin.substring(0,2)}</span>
                                                            <span className="hidden sm:inline">{horario.horaInicio} - {horario.horaFin}</span>
                                                        </span>
                                                    </div>
                                                )}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Footer con estadísticas */}
            <div className="bg-gray-50 dark:bg-gray-800 px-3 sm:px-6 py-3 sm:py-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0">
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                        Total Clases: <span className="font-bold text-indigo-600 dark:text-indigo-400">{horarios.length}</span>
                    </span>
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                        Horas/Semana: <span className="font-bold text-indigo-600 dark:text-indigo-400">
                            {horarios.reduce((total, h) => {
                                const [inicioH, inicioM] = h.horaInicio.split(':').map(Number);
                                const [finH, finM] = h.horaFin.split(':').map(Number);
                                const duracion = (finH * 60 + finM) - (inicioH * 60 + inicioM);
                                return total + duracion / 60;
                            }, 0).toFixed(1)}h
                        </span>
                    </span>
                </div>
            </div>
        </div>
    );
};
