import React from 'react';
import { motion } from 'framer-motion';

const StatsSection = () => {
  const stats = [
    { number: '50,000+', label: 'Active Runners', icon: '👟', color: 'text-blue-600' },
    { number: '120+', label: 'Cities Covered', icon: '🏙️', color: 'text-cyan-600' },
    { number: '200+', label: 'Events Organized', icon: '🎯', color: 'text-emerald-600' },
    { number: '95%', label: 'Satisfaction Rate', icon: '⭐', color: 'text-amber-600' },
  ];

  return (
    <div className="mb-16">
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Running Community Stats</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center p-4"
            >
              <div className={`text-3xl font-bold ${stat.color} mb-2`}>{stat.icon}</div>
              <div className="text-2xl font-bold text-gray-800 mb-1">{stat.number}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsSection;