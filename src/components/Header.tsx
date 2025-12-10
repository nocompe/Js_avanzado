import { useState } from 'react';
import { BookOpen, Moon, Sun, Menu, X, LogOut } from 'lucide-react';
import type { ViewMode } from '../types';
import { useTheme } from '../contexts/ThemeContext';

interface HeaderProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ viewMode, setViewMode, onLogout }) => {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const viewModeLabels: Record<ViewMode, string> = {
    dashboard: 'Dashboard',
    list: 'Lista',
    calendar: 'Calendario',
    stats: 'Estadísticas',
    analytics: 'Analytics',
  };

  const handleViewChange = (mode: ViewMode) => {
    setViewMode(mode);
    setIsMenuOpen(false); // Cierra el menú al seleccionar
  };

  return (
    <header className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-900 dark:to-purple-900 text-white shadow-lg transition-colors">
      <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
        <div className="flex items-center justify-between">
          {/* Logo y título */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <BookOpen size={28} className="sm:w-8 sm:h-8" />
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">StudyTasker</h1>
              <p className="text-indigo-100 dark:text-indigo-300 text-xs sm:text-sm hidden sm:block">
                Gestor de tareas para estudiantes
              </p>
            </div>
          </div>
          
          {/* Desktop: Navegación y tema */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Botón de tema */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-indigo-700 dark:bg-indigo-800 hover:bg-indigo-800 dark:hover:bg-indigo-700 transition-colors"
              title={theme === 'light' ? 'Modo oscuro' : 'Modo claro'}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            
            {/* Navegación desktop */}
            <nav className="flex space-x-2">
              {(['dashboard', 'list', 'calendar', 'stats', 'analytics'] as ViewMode[]).map(mode => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`px-3 py-2 rounded-lg transition-all text-sm font-medium ${
                    viewMode === mode 
                      ? 'bg-white text-indigo-600 shadow-md' 
                      : 'bg-indigo-700 dark:bg-indigo-800 hover:bg-indigo-800 dark:hover:bg-indigo-700'
                  }`}
                >
                  {viewModeLabels[mode]}
                </button>
              ))}
            </nav>

            {/* Botón de cerrar sesión */}
            {onLogout && (
              <button
                onClick={onLogout}
                className="p-2 rounded-lg bg-red-600 hover:bg-red-700 transition-colors"
                title="Cerrar sesión"
              >
                <LogOut size={20} />
              </button>
            )}
          </div>

          {/* Mobile: Botones de tema y menú hamburguesa */}
          <div className="flex lg:hidden items-center space-x-2">
            {/* Botón de tema mobile */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-indigo-700 dark:bg-indigo-800 hover:bg-indigo-800 dark:hover:bg-indigo-700 transition-colors"
              title={theme === 'light' ? 'Modo oscuro' : 'Modo claro'}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            {/* Botón hamburguesa */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg bg-indigo-700 dark:bg-indigo-800 hover:bg-indigo-800 dark:hover:bg-indigo-700 transition-colors"
              aria-label="Menú"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Menú móvil desplegable */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 space-y-2 animate-fadeIn">
            {(['dashboard', 'list', 'calendar', 'stats', 'analytics'] as ViewMode[]).map(mode => (
              <button
                key={mode}
                onClick={() => handleViewChange(mode)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all font-medium ${
                  viewMode === mode 
                    ? 'bg-white text-indigo-600 shadow-md' 
                    : 'bg-indigo-700 dark:bg-indigo-800 hover:bg-indigo-800 dark:hover:bg-indigo-700'
                }`}
              >
                {viewModeLabels[mode]}
              </button>
            ))}
            {onLogout && (
              <button
                onClick={onLogout}
                className="w-full text-left px-4 py-3 rounded-lg bg-red-600 hover:bg-red-700 transition-all font-medium flex items-center gap-2"
              >
                <LogOut size={20} />
                Cerrar Sesión
              </button>
            )}
          </nav>
        )}
      </div>
    </header>
  );
};