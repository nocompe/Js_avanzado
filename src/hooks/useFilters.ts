import { useState, useMemo } from 'react';
import type { Task } from '../types/task.types';

// ==================== CUSTOM HOOK: FILTERS ====================
export const useFilters = (tasks: Task[]) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('todas');
  const [statusFilter, setStatusFilter] = useState<string>('todos');

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           task.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPriority = priorityFilter === 'todas' || task.priority === priorityFilter;
      const matchesStatus = statusFilter === 'todos' || task.status === statusFilter;
      return matchesSearch && matchesPriority && matchesStatus;
    });
  }, [tasks, searchTerm, priorityFilter, statusFilter]);

  return { 
    searchTerm, 
    setSearchTerm, 
    priorityFilter, 
    setPriorityFilter, 
    statusFilter, 
    setStatusFilter, 
    filteredTasks 
  };
};