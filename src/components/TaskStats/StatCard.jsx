import React from 'react';
import './TaskStats.css'; 

const StatCard = ({ title, value, subtitle, icon, gradient, textColor = "text-white" }) => (
  <div className={`bg-gradient-to-br ${gradient} rounded-xl p-6 shadow-lg transform hover:scale-105 
    transition-all duration-200`}>
    <div className="flex items-center justify-between mb-3">
      <div className={`p-3 bg-white bg-opacity-20 rounded-lg ${textColor}`}>
        {icon}
      </div>
      <div className={`text-right ${textColor}`}>
        <div className="text-3xl font-bold">{value}</div>
        <div className="text-sm opacity-90">{subtitle}</div>
      </div>
    </div>
    <h3 className={`font-semibold ${textColor} opacity-90`}>{title}</h3>
  </div>
);

export default StatCard;