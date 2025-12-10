import { useState } from 'react';
import type { TaskFormData } from '../types/task.types';
import { ColorPicker } from './ColorPicker';
import { useSubjectColors } from '../hooks/useSubjectColors';

interface TaskFormProps {
  onSubmit: (data: TaskFormData) => void;
  onCancel: () => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, onCancel }) => {
  const { getSubjectColor, setSubjectColor } = useSubjectColors();
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    description: '',
    subject: '',
    priority: 'media',
    dueDate: '',
    tags: ''
  });

  const [subjectColor, setSubjectColorState] = useState('#3b82f6');

  const handleSubjectChange = (subject: string) => {
    setFormData({ ...formData, subject });
    const color = getSubjectColor(subject);
    setSubjectColorState(color);
  };

  const handleColorChange = (color: string) => {
    setSubjectColorState(color);
    if (formData.subject) {
      setSubjectColor(formData.subject, color);
    }
  };

  const handleSubmit = () => {
    if (formData.title && formData.subject && formData.dueDate) {
      if (formData.subject) {
        setSubjectColor(formData.subject, subjectColor);
      }
      onSubmit({ ...formData, color: subjectColor });
      setFormData({ title: '', description: '', subject: '', priority: 'media', dueDate: '', tags: '' });
      setSubjectColorState('#3b82f6');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6 animate-fadeIn transition-colors">
      <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Nueva Tarea</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <input
          type="text"
          placeholder="Título de la tarea *"
          value={formData.title}
          onChange={e => setFormData({...formData, title: e.target.value})}
          className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          required
        />
        <input
          type="text"
          placeholder="Materia *"
          value={formData.subject}
          onChange={e => handleSubjectChange(e.target.value)}
          className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          required
        />
        <textarea
          placeholder="Descripción"
          value={formData.description}
          onChange={e => setFormData({...formData, description: e.target.value})}
          className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent md:col-span-2 dark:bg-gray-700 dark:text-white"
          rows={3}
        />
        <select
          value={formData.priority}
          onChange={e => setFormData({...formData, priority: e.target.value as TaskFormData['priority']})}
          className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
        >
          <option value="baja">Prioridad Baja</option>
          <option value="media">Prioridad Media</option>
          <option value="alta">Prioridad Alta</option>
        </select>
        <input
          type="date"
          value={formData.dueDate}
          onChange={e => setFormData({...formData, dueDate: e.target.value})}
          className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          required
        />
        <input
          type="text"
          placeholder="Etiquetas (separadas por coma)"
          value={formData.tags}
          onChange={e => setFormData({...formData, tags: e.target.value})}
          className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
        />
        
        {/* Color picker */}
        <ColorPicker
          currentColor={subjectColor}
          onColorChange={handleColorChange}
          label="Color de la materia"
        />
      </div>
      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 mt-4">
        <button 
          onClick={handleSubmit} 
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Crear Tarea
        </button>
        <button 
          onClick={onCancel} 
          className="bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-200 px-6 py-2 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
};