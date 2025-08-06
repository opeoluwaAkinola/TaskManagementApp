import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { PRIORITY_OPTIONS, CATEGORY_OPTIONS, PRIORITIES, CATEGORIES } from '../../utils/constants';
import "./TaskForm.css"; 

const TaskForm = ({ onAdd }) => {
  const { isDark } = useTheme();
  const [text, setText] = useState('');
  const [priority, setPriority] = useState(PRIORITIES.MEDIUM);
  const [category, setCategory] = useState(CATEGORIES.GENERAL);
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = () => {
    if (text.trim()) {
      onAdd({
        text: text.trim(),
        priority,
        category,
        dueDate: dueDate || null
      });
      setText('');
      setPriority(PRIORITIES.MEDIUM);
      setCategory(CATEGORIES.GENERAL);
      setDueDate('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSubmit();
    }
  };

  return (
    <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} 
      border rounded-xl p-6 shadow-lg`}>
      <div className="space-y-4">
        <div>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="What needs to be done? (Ctrl+Enter to add)"
            className={`w-full px-4 py-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 
              text-lg placeholder-gray-400 transition-all duration-200 
              ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300 text-gray-900'}`}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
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
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 
              ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
          >
            {CATEGORY_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className={`px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 
              ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
          />
          
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!text.trim()}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 
              text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 
              transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed 
              disabled:transform-none"
          >
            <Plus size={18} />
            Add Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskForm;