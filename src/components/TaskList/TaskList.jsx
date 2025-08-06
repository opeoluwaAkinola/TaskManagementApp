import React from 'react';
import { Activity } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import TaskItem from '../TaskItem';
import './TaskList.css'; 

const TaskList = ({ tasks, onToggle, onDelete, onEdit, onToggleFavorite }) => {
  const { isDark } = useTheme();
  
  if (tasks.length === 0) {
    return (
      <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} 
        border rounded-xl p-12 shadow-lg text-center`}>
        <div className="max-w-sm mx-auto">
          <Activity size={64} className={`mx-auto mb-6 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
          <h3 className={`text-xl font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            No tasks found
          </h3>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-500'} mb-6`}>
            Create your first task to get started on your productivity journey!
          </p>
          <div className="flex justify-center">
            <div className="animate-pulse bg-gradient-to-r from-blue-500 to-purple-600 text-white 
              px-4 py-2 rounded-lg text-sm font-medium">
              Add a task above ✨
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task, index) => (
        <div 
          key={task.id}
          style={{ animationDelay: `${index * 50}ms` }}
          className="animate-fadeIn"
        >
          <TaskItem
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
            onToggleFavorite={onToggleFavorite}
          />
        </div>
      ))}
    </div>
  );
};

export default TaskList;