import { useState } from 'react';
import { Plus, Trash2, Check } from 'lucide-react';

interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  createdAt: Date;
}

const COLORS = [
  'bg-yellow-100 border-yellow-300',
  'bg-pink-100 border-pink-300',
  'bg-blue-100 border-blue-300',
  'bg-green-100 border-green-300',
  'bg-purple-100 border-purple-300',
];

export function NotesWindow() {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      title: 'Bienvenida',
      content: 'Usa estas notas para recordatorios rápidos',
      color: COLORS[0],
      createdAt: new Date(),
    },
  ]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  const addNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Nueva Nota',
      content: '',
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      createdAt: new Date(),
    };
    setNotes(prev => [...prev, newNote]);
    setEditingId(newNote.id);
    setEditTitle(newNote.title);
    setEditContent(newNote.content);
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(note => note.id !== id));
    if (editingId === id) {
      setEditingId(null);
    }
  };

  const startEdit = (note: Note) => {
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  const saveEdit = () => {
    if (editingId) {
      setNotes(prev =>
        prev.map(note =>
          note.id === editingId
            ? { ...note, title: editTitle, content: editContent }
            : note
        )
      );
      setEditingId(null);
    }
  };

  return (
    <div className="h-full">
      <button
        onClick={addNote}
        className="w-full mb-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
      >
        <Plus size={20} />
        Nueva Nota
      </button>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto">
        {notes.map(note => (
          <div
            key={note.id}
            className={`${note.color} border-2 rounded-lg p-4 shadow-md relative`}
          >
            {editingId === note.id ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                  className="w-full px-2 py-1 text-sm font-semibold bg-white/50 border border-gray-300 rounded"
                  placeholder="Título"
                />
                <textarea
                  value={editContent}
                  onChange={e => setEditContent(e.target.value)}
                  className="w-full px-2 py-1 text-sm bg-white/50 border border-gray-300 rounded resize-none"
                  placeholder="Contenido..."
                  rows={4}
                />
                <button
                  onClick={saveEdit}
                  className="w-full px-2 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600 flex items-center justify-center gap-1"
                >
                  <Check size={16} />
                  Guardar
                </button>
              </div>
            ) : (
              <div onClick={() => startEdit(note)} className="cursor-pointer">
                <h3 className="font-semibold text-gray-800 mb-2">{note.title}</h3>
                <p className="text-sm text-gray-700 whitespace-pre-wrap">
                  {note.content || 'Haz clic para editar...'}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  {note.createdAt.toLocaleDateString('es-ES')}
                </p>
              </div>
            )}
            
            <button
              onClick={() => deleteNote(note.id)}
              className="absolute top-2 right-2 p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
              title="Eliminar"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {notes.length === 0 && (
        <div className="text-center text-gray-500 dark:text-gray-400 py-12">
          <p>No tienes notas aún</p>
          <p className="text-sm">Haz clic en "Nueva Nota" para empezar</p>
        </div>
      )}
    </div>
  );
}
