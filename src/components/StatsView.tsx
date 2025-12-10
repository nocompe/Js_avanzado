import { useMemo } from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';
import type { Task } from '../types/task.types';
import { useSubjectColors } from '../hooks/useSubjectColors';

interface StatsViewProps {
  tasks: Task[];
}

export const StatsView: React.FC<StatsViewProps> = ({ tasks }) => {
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
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-colors">
        <h3 className="text-xl font-bold mb-4 flex items-center text-gray-800 dark:text-white">
          <BarChart3 className="mr-2" />
          Tareas por Materia
        </h3>
        <div className="space-y-3">
          {subjectStats.map(([subject, count]) => {
            const color = getSubjectColor(subject);
            return (
              <div key={subject} className="flex items-center">
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                      <span className="font-medium text-gray-700 dark:text-gray-300">{subject}</span>
                    </div>
                    <span className="text-gray-600 dark:text-gray-400">{count} tareas</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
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

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-colors">
        <h3 className="text-xl font-bold mb-4 flex items-center text-gray-800 dark:text-white">
          <TrendingUp className="mr-2" />
          Próximas Tareas
        </h3>
        <div className="space-y-3">
          {upcomingTasks.map(task => {
            const color = getSubjectColor(task.subject);
            return (
              <div 
                key={task.id} 
                className="border-l-4 pl-3 py-2"
                style={{ borderLeftColor: color }}
              >
                <div className="font-medium text-gray-800 dark:text-white">{task.title}</div>
                <div 
                  className="text-sm font-medium"
                  style={{ color }}
                >
                  {task.subject}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Vence: {task.dueDate.toLocaleDateString('es-ES')}
                </div>
              </div>
            );
          })}
          {upcomingTasks.length === 0 && (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">No hay tareas pendientes próximas</p>
          )}
        </div>
      </div>
    </div>
  );
};