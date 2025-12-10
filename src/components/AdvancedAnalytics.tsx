import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, AlertCircle, Award, Clock, Target, Lightbulb, CheckCircle, AlertTriangle, Pin, Flame, Zap, Timer } from 'lucide-react';
import type { Task } from '../types/task.types';
import { useAnalytics } from '../hooks/useAnalytics';

interface AdvancedAnalyticsProps {
  tasks: Task[];
}

export const AdvancedAnalytics: React.FC<AdvancedAnalyticsProps> = ({ tasks }) => {
  const {
    productivityData,
    priorityDistribution,
    weeklyProgress,
    completionRate,
    overdueTasks,
    currentStreak,
    avgCompletionTime,
  } = useAnalytics(tasks);

  return (
    <div className="space-y-6">
      {/* Métricas Principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Target size={32} className="opacity-80" />
            <span className="text-3xl font-bold">{completionRate}%</span>
          </div>
          <p className="text-sm opacity-90">Tasa de Completación</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <AlertCircle size={32} className="opacity-80" />
            <span className="text-3xl font-bold">{overdueTasks}</span>
          </div>
          <p className="text-sm opacity-90">Tareas Vencidas</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-500 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Award size={32} className="opacity-80" />
            <span className="text-3xl font-bold">{currentStreak}</span>
          </div>
          <p className="text-sm opacity-90">Días de Racha</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <Clock size={32} className="opacity-80" />
            <span className="text-3xl font-bold">{avgCompletionTime}d</span>
          </div>
          <p className="text-sm opacity-90">Tiempo Promedio</p>
        </div>
      </div>

      {/* Gráfico de Productividad */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-colors">
        <h3 className="text-xl font-bold mb-4 flex items-center text-gray-800 dark:text-white">
          <TrendingUp className="mr-2" />
          Productividad (Últimos 7 días)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={productivityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
            <XAxis 
              dataKey="date" 
              stroke="#6b7280" 
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#6b7280" 
              style={{ fontSize: '12px' }}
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Prioridades */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-colors">
          <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
            Distribución de Prioridades
          </h3>
          {priorityDistribution.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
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
                  outerRadius={100}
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
            <div className="h-[300px] flex items-center justify-center text-gray-500 dark:text-gray-400">
              No hay tareas pendientes
            </div>
          )}
        </div>

        {/* Gráfico de Progreso Semanal */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-colors">
          <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
            Tareas por Día de la Semana
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis 
                dataKey="day" 
                stroke="#6b7280" 
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#6b7280" 
                style={{ fontSize: '12px' }}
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

      {/* Insights y Recomendaciones */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl shadow-lg p-6 text-white">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Lightbulb size={24} /> Insights y Recomendaciones</h3>
        <div className="space-y-2 text-sm">
          {completionRate >= 80 && (
            <p className="flex items-center gap-2"><CheckCircle size={16} /> ¡Excelente! Tienes una tasa de completación del {completionRate}%. Sigue así.</p>
          )}
          {completionRate < 50 && (
            <p className="flex items-center gap-2"><AlertTriangle size={16} /> Tu tasa de completación es del {completionRate}%. Intenta dividir las tareas en objetivos más pequeños.</p>
          )}
          {overdueTasks > 0 && (
            <p className="flex items-center gap-2"><Pin size={16} /> Tienes {overdueTasks} tarea(s) vencida(s). Prioriza completarlas hoy.</p>
          )}
          {currentStreak >= 7 && (
            <p className="flex items-center gap-2"><Flame size={16} /> ¡Increíble! Llevas {currentStreak} días consecutivos completando tareas.</p>
          )}
          {currentStreak === 0 && (
            <p className="flex items-center gap-2"><Zap size={16} /> Comienza tu racha completando al menos una tarea hoy.</p>
          )}
          {avgCompletionTime > 7 && (
            <p className="flex items-center gap-2"><Timer size={16} /> Tu tiempo promedio de completación es {avgCompletionTime} días. Considera establecer plazos más cortos.</p>
          )}
        </div>
      </div>
    </div>
  );
};