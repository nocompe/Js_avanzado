import { useState } from 'react';
import { Clock, Trash2, CheckCircle2, Circle, GripVertical, Timer, FileText, Edit } from 'lucide-react';
import type { Task } from '../types/task.types';
import { getPriorityColor, getStatusColor } from '../utils/taskHelpers';
import { useSubjectColors } from '../hooks/useSubjectColors';
import { PomodoroTimer } from './PomodoroTimer';
import { TaskDetailModal } from './TaskDetailModal';
import { TaskEditModal } from './TaskEditModal';

interface TaskCardProps {
  task: Task;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
  onAddNote: (taskId: string, content: string) => void;
  onDeleteNote: (taskId: string, noteId: string) => void;
  onUpdateNote: (taskId: string, noteId: string, content: string) => void;
  onAddLink: (taskId: string, link: string) => void;
  onDeleteLink: (taskId: string, index: number) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ 
  task, 
  onUpdate, 
  onDelete,
  onAddNote,
  onDeleteNote,
  onUpdateNote,
  onAddLink,
  onDeleteLink,
}) => {
  const { getSubjectColor } = useSubjectColors();
  const subjectColor = task.color || getSubjectColor(task.subject);
  const [showPomodoro, setShowPomodoro] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const cycleStatus = () => {
    const statusCycle: Task['status'][] = ['pendiente', 'en-progreso', 'completada'];
    const currentIndex = statusCycle.indexOf(task.status);
    const nextStatus = statusCycle[(currentIndex + 1) % statusCycle.length];
    onUpdate(task.id, { status: nextStatus });
  };

  return (
    <>
      <div 
  className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-3 sm:p-5 hover:shadow-xl transition-all border-l-4 animate-slideIn"
  style={{ borderLeftColor: subjectColor }}
>
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
          <div className="flex items-start space-x-2 sm:space-x-3 flex-1 min-w-0">
            <GripVertical size={18} className="text-gray-400 dark:text-gray-500 mt-1 cursor-grab active:cursor-grabbing flex-shrink-0 hidden sm:block" />
            <div className="flex-1 min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-gray-800 dark:text-white mb-1 truncate">{task.title}</h3>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mb-2 line-clamp-2">{task.description}</p>
              <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2">
                <span 
                  className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium text-white shadow-sm"
                  style={{ backgroundColor: subjectColor }}
                >
                  {task.subject}
                </span>
                <span className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                  {task.priority.toUpperCase()}
                </span>
                {task.tags.map(tag => (
                  <span key={tag} className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs">
                    #{tag}
                  </span>
                ))}
                {task.notes.length > 0 && (
                  <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs flex items-center">
                    <FileText size={10} className="sm:w-3 sm:h-3 mr-0.5 sm:mr-1" />
                    {task.notes.length}
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex space-x-1 sm:space-x-2 flex-shrink-0">
            <button
              onClick={() => setShowEditModal(true)}
              className="p-1.5 sm:p-2 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900 text-indigo-600 dark:text-indigo-400 transition-colors"
              title="Editar tarea"
            >
              <Edit size={18} className="sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={() => setShowDetails(true)}
              className="p-1.5 sm:p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900 text-blue-600 dark:text-blue-400 transition-colors"
              title="Ver detalles y notas"
            >
              <FileText size={18} className="sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={() => setShowPomodoro(true)}
              className="p-1.5 sm:p-2 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900 text-orange-600 dark:text-orange-400 transition-colors"
              title="Iniciar Pomodoro"
            >
              <Timer size={18} className="sm:w-5 sm:h-5" />
            </button>
            <button 
              onClick={cycleStatus} 
              className={`p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${getStatusColor(task.status)}`}
            >
              {task.status === 'completada' ? <CheckCircle2 size={18} className="sm:w-5 sm:h-5" /> : <Circle size={18} className="sm:w-5 sm:h-5" />}
            </button>
            <button 
              onClick={() => onDelete(task.id)} 
              className="p-1.5 sm:p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900 text-red-600 dark:text-red-400 transition-colors"
            >
              <Trash2 size={18} className="sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
        <div className="flex items-center text-xs sm:text-sm text-gray-500 dark:text-gray-400">
          <Clock size={14} className="sm:w-4 sm:h-4 mr-1" />
          <span>Vence: {task.dueDate.toLocaleDateString('es-ES')}</span>
        </div>
      </div>

      {/* Pomodoro Timer Modal */}
      {showPomodoro && (
        <PomodoroTimer 
          onClose={() => setShowPomodoro(false)}
          taskTitle={task.title}
        />
      )}

      {/* Task Detail Modal */}
      {showDetails && (
        <TaskDetailModal
          task={task}
          onClose={() => setShowDetails(false)}
          onAddNote={onAddNote}
          onDeleteNote={onDeleteNote}
          onUpdateNote={onUpdateNote}
          onAddLink={onAddLink}
          onDeleteLink={onDeleteLink}
        />
      )}

      {/* Task Edit Modal */}
      {showEditModal && (
        <TaskEditModal
          task={task}
          onClose={() => setShowEditModal(false)}
          onSave={onUpdate}
        />
      )}
    </>
  );
};