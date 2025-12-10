import { useState } from 'react';
import { Palette, Check } from 'lucide-react';

interface ColorPickerProps {
  currentColor: string;
  onColorChange: (color: string) => void;
  label: string;
}

const PRESET_COLORS = [
  '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b',
  '#10b981', '#ef4444', '#06b6d4', '#84cc16',
  '#f97316', '#6366f1', '#14b8a6', '#f43f5e',
  '#a855f7', '#eab308', '#22c55e', '#0ea5e9',
];

export const ColorPicker: React.FC<ColorPickerProps> = ({ currentColor, onColorChange, label }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors dark:bg-gray-700"
      >
        <div 
          className="w-6 h-6 rounded-full border-2 border-white shadow-md"
          style={{ backgroundColor: currentColor }}
        />
        <Palette size={18} className="text-gray-600 dark:text-gray-300" />
        <span className="text-sm text-gray-700 dark:text-gray-300">Elegir color</span>
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute z-20 mt-2 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-4 gap-2 mb-3">
              {PRESET_COLORS.map(color => (
                <button
                  key={color}
                  type="button"
                  onClick={() => {
                    onColorChange(color);
                    setIsOpen(false);
                  }}
                  className="relative w-10 h-10 rounded-lg border-2 border-gray-200 dark:border-gray-600 hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                >
                  {currentColor === color && (
                    <Check size={20} className="absolute inset-0 m-auto text-white drop-shadow-lg" />
                  )}
                </button>
              ))}
            </div>
            <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                Color personalizado
              </label>
              <input
                type="color"
                value={currentColor}
                onChange={(e) => onColorChange(e.target.value)}
                className="w-full h-10 rounded cursor-pointer"
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
};