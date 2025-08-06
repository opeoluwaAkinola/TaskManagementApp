import React, { useState } from 'react';
import { 
  Trash2, Edit3, Check, X, Calendar, Star, Flag, 
  CheckCircle2, Timer, Target, User, Circle, Zap 
} from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { getPriorityColor } from '../../utils/taskUtils';
import { formatTimeAgo } from '../../utils/dateUtils';
import { PRIORITY_OPTIONS, CATEGORY_OPTIONS } from '../../utils/constants';
import "./TaskItem.css"; 


const TaskItem = ({ task, onToggle, onDelete, onEdit, onToggleFavorite }) => {
  const { isDark } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [editPriority, setEditPriority] = useState(task.priority);
  const [editCategory, setEditCategory] = useState(task.category || 'general');

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(task.id, { 
        text: editText.trim(), 
        priority: editPriority,
        category: editCategory 
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(task.text);
    setEditPriority(task.priority);
    setEditCategory(task.category || 'general');
    setIsEditing(false);
  };

  const getCategoryIcon = (category) => {
    const icons = {
      work: <Target size={12} />,
      personal: <User size={12} />,
      urgent: <Zap size={12} />,
      general: <Circle size={12} />
    };
    return icons[category] || icons.general;
  };

  if (isEditing) {
    return (
      <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} 
        border rounded-xl p-6 shadow-lg transition-all duration-300`}>
        <div className="space-y-4">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 
              ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
            autoFocus
          />
          <div className="grid grid-cols-2 gap-4">
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
              className={`px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 
                ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
            >
              {PRIORITY_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <select
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
              className={`px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 
                ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
            >
              {CATEGORY_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 
                text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 
                transform hover:scale-105 shadow-lg"
            >
              <Check size={16} />
              Save
            </button>
            <button
              onClick={handleCancel}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-200 
                transform hover:scale-105 shadow-lg ${isDark 
                  ? 'bg-gray-700 text-white hover:bg-gray-600' 
                  : 'bg-gray-500 text-white hover:bg-gray-600'}`}
            >
              <X size={16} />
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`group ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} 
      border rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 
      ${task.completed ? 'opacity-70' : 'hover:scale-[1.02]'} 
      ${task.favorite ? 'ring-2 ring-yellow-400 ring-opacity-50' : ''}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4 flex-1">
          <button
            onClick={() => onToggle(task.id)}
            className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-200 
              ${task.completed 
                ? 'bg-gradient-to-r from-green-500 to-green-600 border-green-500 text-white shadow-lg' 
                : `border-gray-300 hover:border-green-400 ${isDark ? 'hover:bg-gray-700' : 'hover:bg-green-50'}`}`}
          >
            {task.completed && <CheckCircle2 size={16} />}
          </button>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <h3 className={`font-semibold ${task.completed ? 'line-through' : ''} 
                ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {task.text}
              </h3>
              {task.favorite && <Star size={16} className="text-yellow-500 fill-current" />}
            </div>
            
            <div className="flex items-center gap-3 mb-3">
              <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getPriorityColor(task.priority)} 
                shadow-sm`}>
                <Flag size={10} className="inline mr-1" />
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </span>
              
              <span className={`px-3 py-1 rounded-full text-xs font-medium 
                ${isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
                {getCategoryIcon(task.category)}
                <span className="ml-1">{task.category}</span>
              </span>
            </div>
            
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <Calendar size={12} />
                {formatTimeAgo(task.createdAt)}
              </span>
              {task.dueDate && (
                <span className="flex items-center gap-1 text-orange-500">
                  <Timer size={12} />
                  Due {new Date(task.dueDate).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => onToggleFavorite(task.id)}
            className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 
              ${task.favorite 
                ? 'text-yellow-500 hover:text-yellow-600' 
                : `${isDark ? 'text-gray-400 hover:text-yellow-500' : 'text-gray-400 hover:text-yellow-500'}`}`}
          >
            <Star size={16} className={task.favorite ? 'fill-current' : ''} />
          </button>
          <button
            onClick={() => setIsEditing(true)}
            disabled={task.completed}
            className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 
              ${isDark ? 'text-gray-400 hover:text-blue-400' : 'text-gray-400 hover:text-blue-500'} 
              ${task.completed ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Edit3 size={16} />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 
              ${isDark ? 'text-gray-400 hover:text-red-400' : 'text-gray-400 hover:text-red-500'}`}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;