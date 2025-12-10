import { Play, Pause, RotateCcw, SkipForward, X, Coffee, Brain } from 'lucide-react';
import { usePomodoro } from '../hooks/usePomodoro';

interface PomodoroTimerProps {
  onClose: () => void;
  taskTitle?: string;
}

export const PomodoroTimer: React.FC<PomodoroTimerProps> = ({ onClose, taskTitle }) => {
  const {
    mode,
    timeLeft,
    isRunning,
    sessionsCompleted,
    startTimer,
    pauseTimer,
    resetTimer,
    skipSession,
    formatTime,
    getProgress,
  } = usePomodoro();

  const getModeInfo = () => {
    switch (mode) {
      case 'work':
        return {
          title: 'Tiempo de Trabajo',
          icon: <Brain size={32} />,
          color: 'from-red-500 to-orange-500',
          bgColor: 'bg-red-50 dark:bg-red-900/20',
          textColor: 'text-red-600 dark:text-red-400',
        };
      case 'shortBreak':
        return {
          title: 'Descanso Corto',
          icon: <Coffee size={32} />,
          color: 'from-green-500 to-emerald-500',
          bgColor: 'bg-green-50 dark:bg-green-900/20',
          textColor: 'text-green-600 dark:text-green-400',
        };
      case 'longBreak':
        return {
          title: 'Descanso Largo',
          icon: <Coffee size={32} />,
          color: 'from-blue-500 to-cyan-500',
          bgColor: 'bg-blue-50 dark:bg-blue-900/20',
          textColor: 'text-blue-600 dark:text-blue-400',
        };
    }
  };

  const modeInfo = getModeInfo();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-2 sm:p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-md mx-2 sm:mx-4 overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className={`bg-gradient-to-r ${modeInfo.color} p-4 sm:p-6 text-white relative`}>
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X size={18} className="sm:w-5 sm:h-5" />
          </button>
          <div className="flex items-center space-x-2 sm:space-x-3 mb-1 sm:mb-2">
            <Brain size={24} className="sm:w-8 sm:h-8" />
            <h2 className="text-lg sm:text-2xl font-bold">{modeInfo.title}</h2>
          </div>
          {taskTitle && (
            <p className="text-white/90 text-xs sm:text-sm truncate">Tarea: {taskTitle}</p>
          )}
        </div>

        {/* Timer Display */}
        <div className={`${modeInfo.bgColor} p-4 sm:p-8`}>
          <div className="text-center mb-4 sm:mb-6">
            <div className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-3 sm:mb-4 font-mono tracking-wider" style={{ color: modeInfo.textColor.split(' ')[0].replace('text-', '#') }}>
              {formatTime(timeLeft)}
            </div>
            
            {/* Progress Circle */}
            <div className="relative w-32 h-32 sm:w-48 sm:h-48 mx-auto">
              <svg className="transform -rotate-90 w-32 h-32 sm:w-48 sm:h-48">
                <circle
                  cx="50%"
                  cy="50%"
                  r="45%"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-gray-200 dark:text-gray-700"
                />
                <circle
                  cx="50%"
                  cy="50%"
                  r="45%"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 88}`}
                  strokeDashoffset={`${2 * Math.PI * 88 * (1 - getProgress() / 100)}`}
                  className={modeInfo.textColor}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl sm:text-4xl font-bold" style={{ color: modeInfo.textColor.split(' ')[0].replace('text-', '#') }}>
                  {Math.round(getProgress())}%
                </span>
              </div>
            </div>
          </div>

          {/* Session Counter */}
          <div className="text-center mb-4 sm:mb-6">
            <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mb-1 sm:mb-2">Sesiones Completadas</p>
            <div className="flex justify-center space-x-1.5 sm:space-x-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full ${
                    i < (sessionsCompleted % 4)
                      ? 'bg-gradient-to-r ' + modeInfo.color
                      : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                />
              ))}
            </div>
            <p className="text-xl sm:text-2xl font-bold mt-1.5 sm:mt-2 text-gray-800 dark:text-white">{sessionsCompleted}</p>
          </div>

          {/* Controls */}
          <div className="flex justify-center space-x-2 sm:space-x-3">
            <button
              onClick={resetTimer}
              className="p-3 sm:p-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-full transition-colors"
              title="Reiniciar"
            >
              <RotateCcw size={20} className="sm:w-6 sm:h-6" />
            </button>
            
            <button
              onClick={isRunning ? pauseTimer : startTimer}
              className={`p-4 sm:p-6 bg-gradient-to-r ${modeInfo.color} text-white rounded-full hover:shadow-lg transform hover:scale-105 transition-all`}
              title={isRunning ? 'Pausar' : 'Iniciar'}
            >
              {isRunning ? <Pause size={24} className="sm:w-8 sm:h-8" /> : <Play size={24} className="sm:w-8 sm:h-8 ml-0.5 sm:ml-1" />}
            </button>
            
            <button
              onClick={skipSession}
              className="p-3 sm:p-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-full transition-colors"
              title="Saltar"
            >
              <SkipForward size={20} className="sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-900 text-center text-xs sm:text-sm text-gray-600 dark:text-gray-400">
          <p className="flex items-center justify-center gap-1.5 sm:gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sm:w-4 sm:h-4"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span className="hidden sm:inline">Técnica Pomodoro: 25 min trabajo / 5 min descanso</span>
            <span className="sm:hidden">25 min trabajo / 5 min descanso</span>
          </p>
          <p className="text-[10px] sm:text-xs mt-0.5 sm:mt-1">Después de 4 sesiones: descanso largo de 15 min</p>
        </div>
      </div>
    </div>
  );
};