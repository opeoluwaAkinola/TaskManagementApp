import React from 'react';
import { Sun, Moon, Award, Zap } from 'lucide-react';
import { useTheme } from '../../../hooks/useTheme';
import './Header.css'; 

const Header = () => {
  const { isDark, toggleTheme } = useTheme();
  
  return (
    <div className="text-center mb-12">
      <div className="flex justify-between items-center mb-6">
        <div></div>
        <button
          onClick={toggleTheme}
          className={`p-3 rounded-xl transition-all duration-200 transform hover:scale-110 
            ${isDark 
              ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' 
              : 'bg-white text-gray-600 hover:bg-gray-50'} 
            shadow-lg`}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
      
      <div className="mb-6">
        <h1 className={`text-6xl font-bold mb-4 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 
          bg-clip-text text-transparent`}>
          Task Management App
        </h1>
        <p className={`text-xl ${isDark ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto`}>
          Transform your productivity with intelligent task management. 
          <span className="block mt-2 text-lg opacity-75">
            Organize • Prioritize • Achieve
          </span>
        </p>
      </div>
      
      <div className="flex justify-center gap-4">
        <div className={`px-4 py-2 rounded-full text-sm font-medium 
          ${isDark ? 'bg-gray-800 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
          <Award size={16} className="inline mr-2" />
          Fun project
        </div>
        <div className={`px-4 py-2 rounded-full text-sm font-medium 
          ${isDark ? 'bg-gray-800 text-purple-400' : 'bg-purple-50 text-purple-600'}`}>
          <Zap size={16} className="inline mr-2" />
          Modern UI
        </div>
      </div>
    </div>
  );
};

export default Header;
