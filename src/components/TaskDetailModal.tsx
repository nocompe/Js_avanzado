import { useState } from 'react';
import { X, Plus, Trash2, Link as LinkIcon, FileText, Edit2, Check } from 'lucide-react';
import type { Task } from '../types/task.types';
import { useSubjectColors } from '../hooks/useSubjectColors';
import { getPriorityColor } from '../utils/taskHelpers';

interface TaskDetailModalProps {
  task: Task;
  onClose: () => void;
  onAddNote: (taskId: string, content: string) => void;
  onDeleteNote: (taskId: string, noteId: string) => void;
  onUpdateNote: (taskId: string, noteId: string, content: string) => void;
  onAddLink: (taskId: string, link: string) => void;
  onDeleteLink: (taskId: string, index: number) => void;
}

export const TaskDetailModal: React.FC<TaskDetailModalProps> = ({
  task,
  onClose,
  onAddNote,
  onDeleteNote,
  onUpdateNote,
  onAddLink,
  onDeleteLink,
}) => {
  const { getSubjectColor } = useSubjectColors();
  const subjectColor = task.color || getSubjectColor(task.subject);
  
  const [newNote, setNewNote] = useState('');
  const [newLink, setNewLink] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingNoteContent, setEditingNoteContent] = useState('');

  const handleAddNote = () => {
    if (newNote.trim()) {
      onAddNote(task.id, newNote);
      setNewNote('');
    }
  };

  const handleAddLink = () => {
    if (newLink.trim()) {
      onAddLink(task.id, newLink);
      setNewLink('');
    }
  };

  const startEditNote = (noteId: string, content: string) => {
    setEditingNoteId(noteId);
    setEditingNoteContent(content);
  };

  const saveEditNote = (noteId: string) => {
    if (editingNoteContent.trim()) {
      onUpdateNote(task.id, noteId, editingNoteContent);
      setEditingNoteId(null);
      setEditingNoteContent('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden animate-fadeIn">

        {/* Header */}
        <div 
          className="p-6 text-white relative"
          style={{ backgroundColor: subjectColor }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
          
          <h2 className="text-2xl font-bold mb-2">{task.title}</h2>
          <p className="text-white/90 mb-3">{task.description}</p>
          
          <div className="flex flex-wrap gap-2">
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              {task.subject}
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(task.priority)} bg-white`}>
              {task.priority.toUpperCase()}
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              {task.status}
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              Vence: {task.dueDate.toLocaleDateString('es-ES')}
            </span>
          </div>
        </div>

        {/* Content */}
      <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Tags */}
          {task.tags.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">Etiquetas</h3>
              <div className="flex flex-wrap gap-2">
                {task.tags.map(tag => (
                  <span key={tag} className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full text-sm">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Enlaces */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3 flex items-center">
              <LinkIcon size={20} className="mr-2" />
              Enlaces
            </h3>
            
            <div className="space-y-2 mb-3">
              {task.links.map((link, index) => (
                <div key={index} className="flex items-center space-x-2 bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                  <LinkIcon size={16} className="text-blue-500" />
                  <a 
                    href={link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 text-blue-600 dark:text-blue-400 hover:underline truncate text-sm"
                  >
                    {link}
                  </a>
                  <button
                    onClick={() => onDeleteLink(task.id, index)}
                    className="p-1 hover:bg-red-100 dark:hover:bg-red-900 text-red-600 dark:text-red-400 rounded transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex space-x-2">
              <input
                type="url"
                placeholder="https://ejemplo.com"
                value={newLink}
                onChange={e => setNewLink(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && handleAddLink()}
                className="flex-1 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
              <button
                onClick={handleAddLink}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-1"
              >
                <Plus size={18} />
                <span>Agregar</span>
              </button>
            </div>
          </div>

          {/* Notas */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-3 flex items-center">
              <FileText size={20} className="mr-2" />
              Notas y Apuntes
            </h3>

            <div className="space-y-3 mb-4">
              {task.notes.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-sm italic text-center py-8">
                  No hay notas aún. Agrega la primera nota abajo.
                </p>
              ) : (
                task.notes.map(note => (
                  <div 
                    key={note.id} 
                    className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 p-4 rounded-lg"
                  >
                    {editingNoteId === note.id ? (
                      <div className="space-y-2">
                        <textarea
                          value={editingNoteContent}
                          onChange={e => setEditingNoteContent(e.target.value)}
                          className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                          rows={3}
                          autoFocus
                        />
                        <div className="flex space-x-2">
                          <button
                            onClick={() => saveEditNote(note.id)}
                            className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-1 text-sm"
                          >
                            <Save size={14} />
                            <span>Guardar</span>
                          </button>
                          <button
                            onClick={() => setEditingNoteId(null)}
                            className="px-3 py-1 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors text-sm"
                          >
                            Cancelar
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-start justify-between mb-2">
                          <p className="text-sm text-gray-700 dark:text-gray-300 flex-1 whitespace-pre-wrap">
                            {note.content}
                          </p>
                          <div className="flex space-x-1 ml-2">
                            <button
                              onClick={() => startEditNote(note.id, note.content)}
                              className="p-1 hover:bg-yellow-200 dark:hover:bg-yellow-800 text-yellow-700 dark:text-yellow-400 rounded transition-colors"
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              onClick={() => onDeleteNote(task.id, note.id)}
                              className="p-1 hover:bg-red-100 dark:hover:bg-red-900 text-red-600 dark:text-red-400 rounded transition-colors"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {note.createdAt.toLocaleString('es-ES')}
                        </p>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="space-y-2">
              <textarea
                placeholder="Escribe una nueva nota o apunte..."
                value={newNote}
                onChange={e => setNewNote(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && e.ctrlKey && handleAddNote()}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                rows={3}
              />
              <div className="flex justify-between items-center">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                
                </p>
                <button
                  onClick={handleAddNote}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
                >
                  <Plus size={18} />
                  <span>Agregar Nota</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};