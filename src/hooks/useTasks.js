import { useState, useEffect } from 'react';
import { createTask, filterTasks, calculateTaskCounts } from '../utils/taskUtils';
import { PRIORITIES, CATEGORIES } from '../utils/constants';

const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Initialize with sample data
  useEffect(() => {
    const sampleTasks = [
      {
        id: 1,
        text: "Complete project documentation and README",
        priority: PRIORITIES.HIGH,
        category: CATEGORIES.WORK,
        completed: false,
        favorite: true,
        dueDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        text: "Review and merge pull requests",
        priority: PRIORITIES.MEDIUM,
        category: CATEGORIES.WORK,
        completed: true,
        favorite: false,
        dueDate: null,
        createdAt: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 3,
        text: "Plan weekend getaway",
        priority: PRIORITIES.LOW,
        category: CATEGORIES.PERSONAL,
        completed: false,
        favorite: true,
        dueDate: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0],
        createdAt: new Date(Date.now() - 172800000).toISOString()
      },
      {
        id: 4,
        text: "Fix critical production bug",
        priority: PRIORITIES.URGENT,
        category: CATEGORIES.URGENT,
        completed: false,
        favorite: false,
        dueDate: new Date().toISOString().split('T')[0],
        createdAt: new Date(Date.now() - 3600000).toISOString()
      }
    ];
    setTasks(sampleTasks);
  }, []);

  const addTask = (taskData) => {
    const newTask = createTask(
      taskData.text,
      taskData.priority,
      taskData.category,
      taskData.dueDate
    );
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const editTask = (id, updates) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, ...updates } : task
    ));
  };

  const toggleFavorite = (id) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, favorite: !task.favorite } : task
    ));
  };

  const getFilteredTasks = () => {
    return filterTasks(tasks, filter, searchTerm);
  };

  const taskCounts = calculateTaskCounts(tasks);
  const filteredTasks = getFilteredTasks();

  return {
    tasks,
    filter,
    setFilter,
    searchTerm,
    setSearchTerm,
    addTask,
    toggleTask,
    deleteTask,
    editTask,
    toggleFavorite,
    filteredTasks,
    taskCounts
  };
};

export default useTasks;