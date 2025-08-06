import React, { useMemo } from 'react';
import { BarChart3, CheckCircle2, Clock, Star } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { calculateTaskStats } from '../../utils/taskUtils';
import StatCard from './StatCard';
import './TaskStats.css'; 

const TaskStats = ({ tasks }) => {
  const { isDark } = useTheme();
  
  const stats = useMemo(() => calculateTaskStats(tasks), [tasks]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Tasks"
          value={stats.total}
          subtitle="All time"
          icon={<BarChart3 size={24} />}
          gradient="from-blue-500 to-blue-600"
        />
        
        <StatCard
          title="Completed"
          value={stats.completed}
          subtitle={`${stats.completionRate}% done`}
          icon={<CheckCircle2 size={24} />}
          gradient="from-green-500 to-green-600"
        />
        
        <StatCard
          title="Active Tasks"
          value={stats.active}
          subtitle="In progress"
          icon={<Clock size={24} />}
          gradient="from-orange-500 to-orange-600"
        />
        
        <StatCard
          title="Favorites"
          value={stats.favorites}
          subtitle="Starred"
          icon={<Star size={24} />}
          gradient="from-yellow-500 to-yellow-600"
        />
      </div>
      
      {stats.total > 0 && (
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} 
          border rounded-xl p-6 shadow-lg`}>
          <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>
            Task Breakdown
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className={`font-medium mb-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                By Priority
              </h4>
              <div className="space-y-2">
                {Object.entries(stats.priorityBreakdown).map(([priority, count]) => (
                  <div key={priority} className="flex items-center justify-between">
                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {priority.charAt(0).toUpperCase() + priority.slice(1)}
                    </span>
                    <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                      {count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className={`font-medium mb-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                By Category
              </h4>
              <div className="space-y-2">
                {Object.entries(stats.categoryBreakdown).map(([category, count]) => (
                  <div key={category} className="flex items-center justify-between">
                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </span>
                    <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                      {count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskStats;