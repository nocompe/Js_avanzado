import { useState } from 'react';
import { BookOpen, Plus, Search, Filter, Clock, CheckCircle2, Circle, Timer, Calculator, MessageCircle, StickyNote, LayoutDashboard, List, Calendar as CalendarIcon, BarChart3, CalendarDays, GraduationCap, AlertTriangle } from 'lucide-react';
import type { Task, TaskFormData } from './types/task.types';
import { SUCCESS_MESSAGES } from './constants/app.constants';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import type { ViewMode } from './types';
import { useTaskManager } from './hooks/useTaskManager';
import { useFilters } from './hooks/useFilters';
import { useNotifications } from './hooks/useNotifications';
import { StatsCard } from './components/StatsCard';
import { TaskForm } from './components/TaskForm';
import { DraggableTaskCard } from './components/DraggableTaskCard';
import { Dashboard } from './components/Dashboard';
import { CalendarView } from './components/CalendarView';
import { CombinedAnalytics } from './components/CombinedAnalytics';
import { PomodoroTimer } from './components/PomodoroTimer';
import { FloatingWindow } from './components/FloatingWindow';
import { CalculatorWindow } from './components/CalculatorWindow';
import { ChatWindow } from './components/ChatWindow';
import { NotesWindow } from './components/NotesWindow';
import { HorarioList } from './components/HorarioList';
import { GradesView } from './components/GradesView';

type FloatingWindowType = 'calculator' | 'chat' | 'notes';

export default function TaskApp() {
  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    reorderTasks,
    stats,
    addNote,
    deleteNote,
    updateNote,
    addLink,
    deleteLink,
    loading,
    error,
  } = useTaskManager();
  const { searchTerm, setSearchTerm, priorityFilter, setPriorityFilter, statusFilter, setStatusFilter, filteredTasks } = useFilters(tasks);
  const { notifySuccess, notifyError, notifyInfo } = useNotifications(tasks);
  const [showForm, setShowForm] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('dashboard');
  const [showGlobalPomodoro, setShowGlobalPomodoro] = useState(false);
  const [floatingWindows, setFloatingWindows] = useState<FloatingWindowType[]>([]);

  // Configuración Drag & Drop
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      reorderTasks(String(active.id), String(over.id));
      notifyInfo('Tarea reordenada');
    }
  };

  const handleAddTask = (data: TaskFormData) => {
    addTask(data);
    setShowForm(false);
    notifySuccess(SUCCESS_MESSAGES.TASK_CREATED);
  };

  const handleUpdateTask = (id: string, updates: Partial<Task>) => {
    updateTask(id, updates);
    if (updates.status === 'completada') {
      notifySuccess(SUCCESS_MESSAGES.TASK_COMPLETED);
    } else if (updates.status === 'en-progreso') {
      notifyInfo(SUCCESS_MESSAGES.TASK_IN_PROGRESS);
    }
  };

  const handleDeleteTask = (id: string) => {
    deleteTask(id);
    notifyError(SUCCESS_MESSAGES.TASK_DELETED);
  };

  const openFloatingWindow = (type: FloatingWindowType) => {
    if (!floatingWindows.includes(type)) {
      setFloatingWindows(prev => [...prev, type]);
    }
  };

  const closeFloatingWindow = (type: FloatingWindowType) => {
    setFloatingWindows(prev => prev.filter(w => w !== type));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <BookOpen size={64} className="mx-auto text-indigo-600 animate-pulse mb-4" />
          <p className="text-gray-600 dark:text-gray-300 text-lg">Cargando tareas...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-4 py-3 rounded-lg flex items-start gap-3">
        <AlertTriangle size={20} className="flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">Advertencia</p>
          <p>{error}</p>
        </div>
        <p className="text-sm mt-2">
          Asegúrate de que el servidor JSON esté corriendo: <code>npm run server</code>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-2 transition-colors">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setViewMode('dashboard')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium text-sm ${viewMode === 'dashboard'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
          >
            <LayoutDashboard size={18} />
            <span className="hidden sm:inline">Dashboard</span>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium text-sm ${viewMode === 'list'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
          >
            <List size={18} />
            <span className="hidden sm:inline">Tareas</span>
          </button>
          <button
            onClick={() => setViewMode('horarios')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium text-sm ${viewMode === 'horarios'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
          >
            <CalendarDays size={18} />
            <span className="hidden sm:inline">Horarios</span>
          </button>
          <button
            onClick={() => setViewMode('calendar')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium text-sm ${viewMode === 'calendar'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
          >
            <CalendarIcon size={18} />
            <span className="hidden sm:inline">Calendario</span>
          </button>
          <button
            onClick={() => setViewMode('analytics')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium text-sm ${viewMode === 'analytics'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
          >
            <BarChart3 size={18} />
            <span className="hidden sm:inline">Estadísticas</span>
          </button>
          <button
            onClick={() => setViewMode('grades')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium text-sm ${viewMode === 'grades'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
          >
            <GraduationCap size={18} />
            <span className="hidden sm:inline">Notas</span>
          </button>
        </div>
      </div>

      {/* DASHBOARD VIEW */}
      {viewMode === 'dashboard' && (
        <div className="animate-fadeIn">
          <Dashboard tasks={tasks} stats={stats} />
        </div>
      )}

      {/* LIST VIEW */}
      {viewMode === 'list' && (
        <div className="animate-fadeIn space-y-6">
          {/* STATS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            <StatsCard
              label="Total"
              value={stats.total}
              color="bg-gradient-to-br from-blue-500 to-blue-600 text-white"
              icon={<BookOpen size={32} />}
            />
            <StatsCard
              label="Pendientes"
              value={stats.pendiente}
              color="bg-gradient-to-br from-orange-500 to-orange-600 text-white"
              icon={<Circle size={32} />}
            />
            <StatsCard
              label="En Progreso"
              value={stats.enProgreso}
              color="bg-gradient-to-br from-blue-500 to-blue-600 text-white"
              icon={<Clock size={32} />}
            />
            <StatsCard
              label="Completadas"
              value={stats.completada}
              color="bg-gradient-to-br from-green-500 to-green-600 text-white"
              icon={<CheckCircle2 size={32} />}
            />
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl flex items-center space-x-2"
          >
            <Plus size={20} />
            <span>Nueva Tarea</span>
          </button>

          {showForm && (
            <TaskForm
              onSubmit={handleAddTask}
              onCancel={() => setShowForm(false)}
            />
          )}

          {/* FILTROS */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-colors">
            <div className="flex items-center space-x-2 mb-4">
              <Filter size={20} className="text-gray-600 dark:text-gray-300" />
              <h3 className="text-lg font-bold text-gray-800 dark:text-white">Filtros</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Buscar tareas..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
              <select
                value={priorityFilter}
                onChange={e => setPriorityFilter(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                <option value="todas">Todas las prioridades</option>
                <option value="alta">Prioridad Alta</option>
                <option value="media">Prioridad Media</option>
                <option value="baja">Prioridad Baja</option>
              </select>
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                <option value="todos">Todos los estados</option>
                <option value="pendiente">Pendiente</option>
                <option value="en-progreso">En Progreso</option>
                <option value="completada">Completada</option>
              </select>
            </div>
          </div>

          {/* TASKS */}
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={filteredTasks.map(task => task.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-4">
                {filteredTasks.length > 0 ? (
                  filteredTasks.map(task => (
                    <DraggableTaskCard
                      key={task.id}
                      task={task}
                      onUpdate={handleUpdateTask}
                      onDelete={handleDeleteTask}
                      onAddNote={addNote}
                      onDeleteNote={deleteNote}
                      onUpdateNote={updateNote}
                      onAddLink={addLink}
                      onDeleteLink={deleteLink}
                    />
                  ))
                ) : (
                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12 text-center transition-colors">
                    <BookOpen size={64} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                    <p className="text-gray-500 dark:text-gray-400 text-lg">No hay tareas que coincidan con los filtros</p>
                  </div>
                )}
              </div>
            </SortableContext>
          </DndContext>
        </div>
      )}

      {/* HORARIOS VIEW */}
      {viewMode === 'horarios' && (
        <div className="animate-fadeIn">
          <HorarioList />
        </div>
      )}

      {/* CALENDAR VIEW */}
      {viewMode === 'calendar' && (
        <div className="animate-fadeIn">
          <CalendarView tasks={tasks} />
        </div>
      )}

      {/* COMBINED ANALYTICS VIEW */}
      {viewMode === 'analytics' && (
        <div className="animate-fadeIn">
          <CombinedAnalytics tasks={tasks} />
        </div>
      )}

      {/* GRADES VIEW */}
      {viewMode === 'grades' && (
        <div className="animate-fadeIn">
          <GradesView />
        </div>
      )}

      {/* FLOATING ACTION BUTTONS */}
      <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 flex flex-col gap-2 sm:gap-3 z-50">
        <button
          onClick={() => openFloatingWindow('calculator')}
          className="p-2.5 sm:p-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-transform"
          title="Calculadora"
        >
          <Calculator size={20} className="sm:w-6 sm:h-6" />
        </button>
        <button
          onClick={() => openFloatingWindow('chat')}
          className="p-2.5 sm:p-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-transform"
          title="Chat Asistente"
        >
          <MessageCircle size={20} className="sm:w-6 sm:h-6" />
        </button>
        <button
          onClick={() => openFloatingWindow('notes')}
          className="p-2.5 sm:p-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-transform"
          title="Notas Rápidas"
        >
          <StickyNote size={20} className="sm:w-6 sm:h-6" />
        </button>
        <button
          onClick={() => setShowGlobalPomodoro(true)}
          className="p-2.5 sm:p-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-transform"
          title="Pomodoro Timer"
        >
          <Timer size={20} className="sm:w-6 sm:h-6" />
        </button>
      </div>

      {/* FLOATING WINDOWS */}
      {floatingWindows.includes('calculator') && (
        <FloatingWindow
          id="calculator"
          title="Calculadora"
          icon={<Calculator size={20} />}
          onClose={() => closeFloatingWindow('calculator')}
          initialPosition={{ x: 100, y: 100 }}
          initialSize={{ width: 400, height: 550 }}
        >
          <CalculatorWindow />
        </FloatingWindow>
      )}

      {floatingWindows.includes('chat') && (
        <FloatingWindow
          id="chat"
          title="Chat Asistente"
          icon={<MessageCircle size={20} />}
          onClose={() => closeFloatingWindow('chat')}
          initialPosition={{ x: 200, y: 150 }}
          initialSize={{ width: 500, height: 600 }}
        >
          <ChatWindow />
        </FloatingWindow>
      )}

      {floatingWindows.includes('notes') && (
        <FloatingWindow
          id="notes"
          title="Notas Rápidas"
          icon={<StickyNote size={20} />}
          onClose={() => closeFloatingWindow('notes')}
          initialPosition={{ x: 300, y: 200 }}
          initialSize={{ width: 700, height: 500 }}
        >
          <NotesWindow />
        </FloatingWindow>
      )}

      {/* POMODORO GLOBAL */}
      {showGlobalPomodoro && (
        <PomodoroTimer onClose={() => setShowGlobalPomodoro(false)} />
      )}
    </div>
  );
}
