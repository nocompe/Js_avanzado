
import {
  BookOpen,
  Calendar,
  BarChart3,
  Clock,
  CheckCircle2,
  TrendingUp,
  Target,
  Sparkles,
  HandMetal
} from 'lucide-react';
import type { Task } from '../types';

interface DashboardProps {
  tasks: Task[];
  stats: {
    total: number;
    pendiente: number;
    enProgreso: number;
    completada: number;
  };
}

export function Dashboard({ tasks, stats }: DashboardProps) {

  const todayTasks = tasks.filter(task => {
    const today = new Date();
    const taskDate = new Date(task.dueDate);
    return (
      taskDate.getDate() === today.getDate() &&
      taskDate.getMonth() === today.getMonth() &&
      taskDate.getFullYear() === today.getFullYear()
    );
  });

  const upcomingTasks = tasks
    .filter(task => new Date(task.dueDate) > new Date() && task.status !== 'completada')
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  const recentTasks = tasks
    .filter(task => task.status === 'completada')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  const completionRate = stats.total > 0
    ? Math.round((stats.completada / stats.total) * 100)
    : 0;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-3xl font-bold mb-1 sm:mb-2 flex items-center gap-2 sm:gap-3">
              ¡Bienvenido! <HandMetal size={24} className="sm:w-8 sm:h-8" />
            </h1>
            <p className="text-indigo-100 text-sm sm:text-lg">
              Aquí está tu resumen de actividades
            </p>
          </div>
          <Sparkles size={40} className="opacity-50 hidden sm:block sm:w-16 sm:h-16" />
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-3 sm:p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm font-medium">Total Tareas</p>
              <p className="text-xl sm:text-3xl font-bold text-gray-800 dark:text-white mt-1">{stats.total}</p>
            </div>
            <BookOpen className="text-blue-500" size={28} />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-3 sm:p-6 border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm font-medium">Pendientes</p>
              <p className="text-xl sm:text-3xl font-bold text-gray-800 dark:text-white mt-1">{stats.pendiente}</p>
            </div>
            <Clock className="text-orange-500" size={28} />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-3 sm:p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm font-medium">Completadas</p>
              <p className="text-xl sm:text-3xl font-bold text-gray-800 dark:text-white mt-1">{stats.completada}</p>
            </div>
            <CheckCircle2 className="text-green-500" size={28} />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-3 sm:p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm font-medium">Progreso</p>
              <p className="text-xl sm:text-3xl font-bold text-gray-800 dark:text-white mt-1">{completionRate}%</p>
            </div>
            <TrendingUp className="text-purple-500" size={28} />
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Today's Tasks */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6">
          <div className="flex items-center mb-3 sm:mb-4">
            <Calendar className="text-indigo-600 mr-2" size={20} />
            <h2 className="text-base sm:text-xl font-bold text-gray-800 dark:text-white">
              Tareas de Hoy ({todayTasks.length})
            </h2>
          </div>
          {todayTasks.length > 0 ? (
            <div className="space-y-2 sm:space-y-3">
              {todayTasks.map(task => (
                <div
                  key={task.id}
                  className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                    <div
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${task.priority === 'alta'
                        ? 'bg-red-500'
                        : task.priority === 'media'
                          ? 'bg-yellow-500'
                          : 'bg-green-500'
                        }`}
                    />
                    <span className="text-gray-800 dark:text-white font-medium text-sm sm:text-base truncate">{task.title}</span>
                  </div>
                  <span
                    className={`text-[10px] sm:text-xs px-2 py-1 rounded-full flex-shrink-0 ml-2 ${task.status === 'completada'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                      : task.status === 'en-progreso'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-300'
                      }`}
                  >
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-center py-6 sm:py-8 text-sm sm:text-base">
              No tienes tareas para hoy
            </p>
          )}
        </div>

        {/* Upcoming Tasks */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6">
          <div className="flex items-center mb-3 sm:mb-4">
            <Target className="text-purple-600 mr-2" size={20} />
            <h2 className="text-base sm:text-xl font-bold text-gray-800 dark:text-white">
              Próximas Tareas
            </h2>
          </div>
          {upcomingTasks.length > 0 ? (
            <div className="space-y-2 sm:space-y-3">
              {upcomingTasks.map(task => (
                <div
                  key={task.id}
                  className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-gray-800 dark:text-white font-medium text-sm sm:text-base truncate">{task.title}</p>
                    <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                      {new Date(task.dueDate).toLocaleDateString('es-ES')}
                    </p>
                  </div>
                  <span
                    className={`text-[10px] sm:text-xs px-2 py-1 rounded-full flex-shrink-0 ml-2 ${task.priority === 'alta'
                      ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                      : task.priority === 'media'
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
                        : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                      }`}
                  >
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-center py-6 sm:py-8 text-sm sm:text-base">
              No hay tareas próximas
            </p>
          )}
        </div>
      </div>

      {/* Recent Completions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6">
        <div className="flex items-center mb-3 sm:mb-4">
          <BarChart3 className="text-green-600 mr-2" size={20} />
          <h2 className="text-base sm:text-xl font-bold text-gray-800 dark:text-white">
            Completadas Recientemente
          </h2>
        </div>
        {recentTasks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {recentTasks.map(task => (
              <div
                key={task.id}
                className="p-3 sm:p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-800 dark:text-white text-sm sm:text-base">{task.title}</h3>
                  <CheckCircle2 className="text-green-600 flex-shrink-0" size={18} />
                </div>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{task.subject}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-center py-6 sm:py-8 text-sm sm:text-base">
            Aún no has completado tareas
          </p>
        )}
      </div>
    </div>
  );
}
