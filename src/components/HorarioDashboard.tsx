import type { Horario } from '../types/horario.types';

interface HorarioDashboardProps {
    horarios: Horario[];
}

export const HorarioDashboard = ({ horarios }: HorarioDashboardProps) => {
    // Calcular estadísticas
    const totalClases = horarios.length;
    
    const totalCreditos = horarios.reduce((sum, h) => sum + (h.creditos || 0), 0);
    
    const totalHoras = horarios.reduce((sum, h) => {
        const [inicioH, inicioM] = h.horaInicio.split(':').map(Number);
        const [finH, finM] = h.horaFin.split(':').map(Number);
        const duracion = (finH * 60 + finM) - (inicioH * 60 + inicioM);
        return sum + duracion / 60;
    }, 0);

    const diasConClases = new Set(horarios.map(h => h.dia)).size;

    const stats = [
        {
            title: 'Total Clases',
            value: totalClases,
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            ),
            color: 'from-blue-500 to-indigo-600',
            bgLight: 'bg-blue-50',
            bgDark: 'dark:bg-blue-900/20',
        },
        {
            title: 'Créditos Totales',
            value: totalCreditos,
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
            ),
            color: 'from-purple-500 to-pink-600',
            bgLight: 'bg-purple-50',
            bgDark: 'dark:bg-purple-900/20',
        },
        {
            title: 'Horas Semanales',
            value: totalHoras.toFixed(1),
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            color: 'from-green-500 to-emerald-600',
            bgLight: 'bg-green-50',
            bgDark: 'dark:bg-green-900/20',
        },
        {
            title: 'Días con Clases',
            value: diasConClases,
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            ),
            color: 'from-orange-500 to-red-600',
            bgLight: 'bg-orange-50',
            bgDark: 'dark:bg-orange-900/20',
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat, index) => (
                <div
                    key={index}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-5 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                    <div className="flex items-center justify-between">
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                                {stat.title}
                            </p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white">
                                {stat.value}
                            </p>
                        </div>
                        <div className={`${stat.bgLight} ${stat.bgDark} p-3 rounded-xl`}>
                            <div className={`bg-gradient-to-br ${stat.color} p-2 rounded-lg text-white`}>
                                {stat.icon}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};
