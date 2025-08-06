import React from 'react';
import { Search, Circle, Clock, CheckCircle2, Star } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import "./TaskFilter.css"; // Assuming you have a CSS file for styles

const TaskFilter = ({ filter, onFilterChange, taskCounts, searchTerm, onSearchChange }) => {
  const { isDark } = useTheme();
  
  const filters = [
    { key: 'all', label: 'All Tasks', count: taskCounts.all, icon: <Circle size={16} /> },
    { key: 'active', label: 'Active', count: taskCounts.active, icon: <Clock size={16} /> },
    { key: 'completed', label: 'Completed', count: taskCounts.completed, icon: <CheckCircle2 size={16} /> },
    { key: 'favorites', label: 'Favorites', count: taskCounts.favorites, icon: <Star size={16} /> }
  ];

  return (
    <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} 
      border rounded-xl p-6 shadow-lg`}>
      <div className="space-y-4">
        <div className="relative">
          <Search size={20} className={`absolute left-3 top-1/2 transform -translate-y-1/2 
            ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks..."
            className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 
              ${isDark ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'}`}
          />
        </div>
        
        <div className="flex gap-2 flex-wrap">
          {filters.map(({ key, label, count, icon }) => (
            <button
              key={key}
              onClick={() => onFilterChange(key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 
                transform hover:scale-105 font-medium ${
                filter === key
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : `${isDark 
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`
              }`}
            >
              {icon}
              {label}
              <span className={`text-xs px-2 py-1 rounded-full font-bold ${
                filter === key 
                  ? 'bg-white bg-opacity-20' 
                  : `${isDark ? 'bg-gray-600' : 'bg-gray-300'}`
              }`}>
                {count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskFilter;