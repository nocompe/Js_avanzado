import { useMemo } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, AlertCircle, Award, Clock, Target, BarChart3, Lightbulb, CheckCircle, AlertTriangle, Pin, Flame, Zap, Timer } from 'lucide-react';
import type { Task } from '../types/task.types';
import { useAnalytics } from '../hooks/useAnalytics';
import { useSubjectColors } from '../hooks/useSubjectColors';

interface CombinedAnalyticsProps {
  tasks: Task[];
}

export const CombinedAnalytics: React.FC<CombinedAnalyticsProps> = ({ tasks }) => {
  const {
    productivityData,
    priorityDistribution,
    weeklyProgress,
    completionRate,
    overdueTasks,
    currentStreak,
    avgCompletionTime,
  } = useAnalytics(tasks);

  const { getSubjectColor } = useSubjectColors();

  const subjectStats = useMemo(() => {
    const stats: Record<string, number> = {};
    tasks.forEach(task => {
      stats[task.subject] = (stats[task.subject] || 0) + 1;
    });
    return Object.entries(stats).sort((a, b) => b[1] - a[1]);
  }, [tasks]);

  const upcomingTasks = useMemo(() => {
    const now = new Date();
    return tasks
      .filter(t => t.status !== 'completada' && t.dueDate >= now)
      .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())
      .slice(0, 5);
  }, [tasks]);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Métricas Principales */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-3 sm:p-6 shadow-lg">
          <div className="flex items-center justify-between mb-1 sm:mb-2">
            <Target size={24} className="opacity-80 sm:w-8 sm:h-8" />
            <span className="text-xl sm:text-3xl font-bold">{completionRate}%</span>
          </div>
          <p className="text-[10px] sm:text-sm opacity-90">Tasa de Completación</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-xl p-3 sm:p-6 shadow-lg">
          <div className="flex items-center justify-between mb-1 sm:mb-2">
            <AlertCircle size={24} className="opacity-80 sm:w-8 sm:h-8" />
            <span className="text-xl sm:text-3xl font-bold">{overdueTasks}</span>
          </div>
          <p className="text-[10px] sm:text-sm opacity-90">Tareas Vencidas</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-500 text-white rounded-xl p-3 sm:p-6 shadow-lg">
          <div className="flex items-center justify-between mb-1 sm:mb-2">
            <Award size={24} className="opacity-80 sm:w-8 sm:h-8" />
            <span className="text-xl sm:text-3xl font-bold">{currentStreak}</span>
          </div>
          <p className="text-[10px] sm:text-sm opacity-90">Días de Racha</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-xl p-3 sm:p-6 shadow-lg">
          <div className="flex items-center justify-between mb-1 sm:mb-2">
            <Clock size={24} className="opacity-80 sm:w-8 sm:h-8" />
            <span className="text-xl sm:text-3xl font-bold">{avgCompletionTime}d</span>
          </div>
          <p className="text-[10px] sm:text-sm opacity-90">Tiempo Promedio</p>
        </div>
      </div>

      {/* Gráfico de Productividad */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6 transition-colors">
        <h3 className="text-base sm:text-xl font-bold mb-3 sm:mb-4 flex items-center text-gray-800 dark:text-white">
          <TrendingUp className="mr-2" size={20} />
          Productividad (Últimos 7 días)
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={productivityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
            <XAxis 
              dataKey="date" 
              stroke="#6b7280" 
              style={{ fontSize: '10px' }}
              tick={{ fontSize: 10 }}
            />
            <YAxis 
              stroke="#6b7280" 
              style={{ fontSize: '10px' }}
              tick={{ fontSize: 10 }}
              width={30}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1f2937', 
                border: 'none', 
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="completed" 
              stroke="#10b981" 
              strokeWidth={3}
              name="Completadas"
              dot={{ fill: '#10b981', r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="created" 
              stroke="#3b82f6" 
              strokeWidth={3}
              name="Creadas"
              dot={{ fill: '#3b82f6', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Gráfico de Prioridades */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6 transition-colors">
          <h3 className="text-base sm:text-xl font-bold mb-3 sm:mb-4 text-gray-800 dark:text-white">
            Distribución de Prioridades
          </h3>
          {priorityDistribution.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={priorityDistribution.map((entry) => ({
                    ...entry,
                    name: entry.name,
                    value: entry.value,
                    color: entry.color,
                  }))}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {priorityDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1f2937', 
                    border: 'none', 
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-gray-500 dark:text-gray-400 text-sm">
              No hay tareas pendientes
            </div>
          )}
        </div>

        {/* Gráfico de Progreso Semanal */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6 transition-colors">
          <h3 className="text-base sm:text-xl font-bold mb-3 sm:mb-4 text-gray-800 dark:text-white">
            Tareas por Día de la Semana
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis 
                dataKey="day" 
                stroke="#6b7280" 
                style={{ fontSize: '10px' }}
                tick={{ fontSize: 10 }}
              />
              <YAxis 
                stroke="#6b7280" 
                style={{ fontSize: '10px' }}
                tick={{ fontSize: 10 }}
                width={30}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Bar 
                dataKey="tareas" 
                fill="#8b5cf6" 
                radius={[8, 8, 0, 0]}
                name="Tareas"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sección de Tareas por Materia y Próximas Tareas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6 transition-colors">
          <h3 className="text-base sm:text-xl font-bold mb-3 sm:mb-4 flex items-center text-gray-800 dark:text-white">
            <BarChart3 className="mr-2" size={20} />
            Tareas por Materia
          </h3>
          <div className="space-y-2 sm:space-y-3">
            {subjectStats.map(([subject, count]) => {
              const color = getSubjectColor(subject);
              return (
                <div key={subject} className="flex items-center">
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <div className="flex items-center space-x-2 min-w-0 flex-1">
                        <div 
                          className="w-3 h-3 sm:w-4 sm:h-4 rounded-full flex-shrink-0"
                          style={{ backgroundColor: color }}
                        />
                        <span className="font-medium text-gray-700 dark:text-gray-300 text-xs sm:text-base truncate">{subject}</span>
                      </div>
                      <span className="text-gray-600 dark:text-gray-400 text-xs sm:text-base flex-shrink-0 ml-2">{count}</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 sm:h-2">
                      <div
                        className="h-1.5 sm:h-2 rounded-full transition-all"
                        style={{ 
                          width: `${(count / tasks.length) * 100}%`,
                          backgroundColor: color
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6 transition-colors">
          <h3 className="text-base sm:text-xl font-bold mb-3 sm:mb-4 flex items-center text-gray-800 dark:text-white">
            <TrendingUp className="mr-2" size={20} />
            Próximas Tareas
          </h3>
          <div className="space-y-2 sm:space-y-3">
            {upcomingTasks.map(task => {
              const color = task.color || getSubjectColor(task.subject);
              return (
                <div 
                  key={task.id} 
                  className="border-l-4 pl-2 sm:pl-3 py-1.5 sm:py-2"
                  style={{ borderLeftColor: color }}
                >
                  <div className="font-medium text-gray-800 dark:text-white text-sm sm:text-base truncate">{task.title}</div>
                  <div 
                    className="text-xs sm:text-sm font-medium"
                    style={{ color }}
                  >
                    {task.subject}
                  </div>
                  <div className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1">
                    Vence: {task.dueDate.toLocaleDateString('es-ES')}
                  </div>
                </div>
              );
            })}
            {upcomingTasks.length === 0 && (
              <p className="text-gray-500 dark:text-gray-400 text-center py-6 sm:py-8 text-sm">No hay tareas pendientes próximas</p>
            )}
          </div>
        </div>
      </div>

      {/* Insights y Recomendaciones */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl shadow-lg p-4 sm:p-6 text-white">
        <h3 className="text-base sm:text-xl font-bold mb-3 sm:mb-4 flex items-center gap-2"><Lightbulb size={20} className="sm:w-6 sm:h-6" /> Insights y Recomendaciones</h3>
        <div className="space-y-2 text-xs sm:text-sm">
          {completionRate >= 80 && (
            <p className="flex items-start sm:items-center gap-2"><CheckCircle size={14} className="flex-shrink-0 mt-0.5 sm:mt-0 sm:w-4 sm:h-4" /> ¡Excelente! Tienes una tasa de completación del {completionRate}%. Sigue así.</p>
          )}
          {completionRate < 50 && (
            <p className="flex items-start sm:items-center gap-2"><AlertTriangle size={14} className="flex-shrink-0 mt-0.5 sm:mt-0 sm:w-4 sm:h-4" /> Tu tasa de completación es del {completionRate}%. Intenta dividir las tareas en objetivos más pequeños.</p>
          )}
          {overdueTasks > 0 && (
            <p className="flex items-start sm:items-center gap-2"><Pin size={14} className="flex-shrink-0 mt-0.5 sm:mt-0 sm:w-4 sm:h-4" /> Tienes {overdueTasks} tarea(s) vencida(s). Prioriza completarlas hoy.</p>
          )}
          {currentStreak >= 7 && (
            <p className="flex items-start sm:items-center gap-2"><Flame size={14} className="flex-shrink-0 mt-0.5 sm:mt-0 sm:w-4 sm:h-4" /> ¡Increíble! Llevas {currentStreak} días consecutivos completando tareas.</p>
          )}
          {currentStreak === 0 && (
            <p className="flex items-start sm:items-center gap-2"><Zap size={14} className="flex-shrink-0 mt-0.5 sm:mt-0 sm:w-4 sm:h-4" /> Comienza tu racha completando al menos una tarea hoy.</p>
          )}
          {avgCompletionTime > 7 && (
            <p className="flex items-start sm:items-center gap-2"><Timer size={14} className="flex-shrink-0 mt-0.5 sm:mt-0 sm:w-4 sm:h-4" /> Tu tiempo promedio de completación es {avgCompletionTime} días. Considera establecer plazos más cortos.</p>
          )}
        </div>
      </div>
    </div>
  );
};
