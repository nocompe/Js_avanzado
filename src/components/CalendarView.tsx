import { useState, useMemo } from 'react';
import type { Task } from '../types/task.types';
import { generateCalendarDays } from '../utils/taskHelpers';
import { useSubjectColors } from '../hooks/useSubjectColors';

interface CalendarViewProps {
  tasks: Task[];
}

export const CalendarView: React.FC<CalendarViewProps> = ({ tasks }) => {
  const { getSubjectColor } = useSubjectColors();
  const [currentDate, setCurrentDate] = useState(new Date());
  const days = useMemo(() => generateCalendarDays(currentDate, tasks), [currentDate, tasks]);
  const weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const weekDaysMobile = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
  
  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-3 sm:p-6 transition-colors">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0 mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-2xl font-bold text-gray-800 dark:text-white">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h2>
        <div className="flex space-x-2">
          <button
            onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))}
            className="px-3 sm:px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm sm:text-base"
          >
            ←
          </button>
          <button
            onClick={() => setCurrentDate(new Date())}
            className="px-3 sm:px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm sm:text-base"
          >
            Hoy
          </button>
          <button
            onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))}
            className="px-3 sm:px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm sm:text-base"
          >
            →
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-7 gap-0.5 sm:gap-2">
        {/* Week day headers */}
        {weekDays.map((day, i) => (
          <div key={day} className="text-center font-bold text-gray-600 dark:text-gray-300 py-1 sm:py-2 text-xs sm:text-base">
            <span className="hidden sm:inline">{day}</span>
            <span className="sm:hidden">{weekDaysMobile[i]}</span>
          </div>
        ))}
        {days.map((day, idx) => (
          <div
            key={idx}
            className={`min-h-14 sm:min-h-24 border dark:border-gray-700 rounded-lg p-0.5 sm:p-2 ${
              day.isCurrentMonth ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-900'
            } ${day.isToday ? 'ring-2 ring-indigo-500' : ''}`}
          >
            <div className={`text-[10px] sm:text-sm font-semibold mb-0.5 sm:mb-1 text-center sm:text-left ${
              day.isToday ? 'text-indigo-600 dark:text-indigo-400' : day.isCurrentMonth ? 'text-gray-700 dark:text-gray-300' : 'text-gray-400 dark:text-gray-600'
            }`}>
              {day.date.getDate()}
            </div>
            {/* Mobile: show dots, Desktop: show task names */}
            <div className="hidden sm:block">
              {day.tasks.map(task => (
                <div
                  key={task.id}
                  className="text-xs p-1 mb-1 rounded truncate text-white shadow-sm"
                  style={{ backgroundColor: task.color || getSubjectColor(task.subject) }}
                  title={task.title}
                >
                  {task.title}
                </div>
              ))}
            </div>
            <div className="sm:hidden flex flex-wrap justify-center gap-0.5">
              {day.tasks.slice(0, 3).map(task => (
                <div
                  key={task.id}
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: task.color || getSubjectColor(task.subject) }}
                  title={task.title}
                />
              ))}
              {day.tasks.length > 3 && (
                <span className="text-[8px] text-gray-500">+{day.tasks.length - 3}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};