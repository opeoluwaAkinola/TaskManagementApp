import { PRIORITIES, CATEGORIES, PRIORITY_COLORS } from './constants';

export const generateTaskId = () => {
  return Date.now() + Math.random();
};

export const createTask = (text, priority = PRIORITIES.MEDIUM, category = CATEGORIES.GENERAL, dueDate = null) => {
  return {
    id: generateTaskId(),
    text: text.trim(),
    priority,
    category,
    dueDate,
    completed: false,
    favorite: false,
    createdAt: new Date().toISOString()
  };
};

export const getPriorityColor = (priority) => {
  return PRIORITY_COLORS[priority] || PRIORITY_COLORS[PRIORITIES.MEDIUM];
};

export const getCategoryIcon = (category) => {
  const icons = {
    [CATEGORIES.WORK]: '💼',
    [CATEGORIES.PERSONAL]: '👤',
    [CATEGORIES.URGENT]: '⚡',
    [CATEGORIES.GENERAL]: '📋'
  };
  return icons[category] || icons[CATEGORIES.GENERAL];
};

export const filterTasks = (tasks, filter, searchTerm) => {
  let filtered = tasks;

  // Apply search filter
  if (searchTerm.trim()) {
    const searchLower = searchTerm.toLowerCase();
    filtered = filtered.filter(task =>
      task.text.toLowerCase().includes(searchLower) ||
      task.category.toLowerCase().includes(searchLower) ||
      task.priority.toLowerCase().includes(searchLower)
    );
  }

  // Apply status filter
  switch (filter) {
    case 'active':
      return filtered.filter(task => !task.completed);
    case 'completed':
      return filtered.filter(task => task.completed);
    case 'favorites':
      return filtered.filter(task => task.favorite);
    default:
      return filtered;
  }
};

export const calculateTaskCounts = (tasks) => {
  return {
    all: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
    favorites: tasks.filter(t => t.favorite).length
  };
};

export const calculateTaskStats = (tasks) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const active = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
  const favorites = tasks.filter(t => t.favorite).length;
  
  const priorityBreakdown = tasks.reduce((acc, task) => {
    acc[task.priority] = (acc[task.priority] || 0) + 1;
    return acc;
  }, {});
  
  const categoryBreakdown = tasks.reduce((acc, task) => {
    const category = task.category || CATEGORIES.GENERAL;
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});
  
  return {
    total, completed, active, completionRate, favorites,
    priorityBreakdown, categoryBreakdown
  };
};