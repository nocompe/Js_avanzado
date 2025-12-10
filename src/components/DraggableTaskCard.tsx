import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Task } from '../types/task.types';
import { TaskCard } from './TaskCard';

interface DraggableTaskCardProps {
  task: Task;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
  onAddNote: (taskId: string, content: string) => void;
  onDeleteNote: (taskId: string, noteId: string) => void;
  onUpdateNote: (taskId: string, noteId: string, content: string) => void;
  onAddLink: (taskId: string, link: string) => void;
  onDeleteLink: (taskId: string, index: number) => void;
}

export const DraggableTaskCard: React.FC<DraggableTaskCardProps> = ({ 
  task, 
  onUpdate, 
  onDelete,
  onAddNote,
  onDeleteNote,
  onUpdateNote,
  onAddLink,
  onDeleteLink,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    cursor: isDragging ? 'grabbing' : 'grab',
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TaskCard 
        task={task} 
        onUpdate={onUpdate} 
        onDelete={onDelete}
        onAddNote={onAddNote}
        onDeleteNote={onDeleteNote}
        onUpdateNote={onUpdateNote}
        onAddLink={onAddLink}
        onDeleteLink={onDeleteLink}
      />
    </div>
  );
};