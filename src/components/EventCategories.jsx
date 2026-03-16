import React from 'react';
import { motion } from 'framer-motion';

const EventCategories = () => {
  const categories = [
    { name: '5K Runs', icon: '🏃', count: '12 Events', color: 'from-blue-500 to-blue-600' },
    { name: '10K Runs', icon: '🏃‍♂️', count: '18 Events', color: 'from-cyan-500 to-cyan-600' },
    { name: 'Half Marathons', icon: '👟', count: '9 Events', color: 'from-emerald-500 to-emerald-600' },
    { name: 'Marathons', icon: '🎯', count: '7 Events', color: 'from-amber-500 to-amber-600' },
    { name: 'Ultra Marathons', icon: '⛰️', count: '4 Events', color: 'from-indigo-500 to-indigo-600' },
    { name: 'Trail Runs', icon: '🌲', count: '6 Events', color: 'from-green-500 to-green-600' },
  ];

  return (
    <div className="mb-16">
      <h2 className="text-2xl font-bold mb-8 text-center text-gray-800">
        Event Categories
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center group hover:shadow-md transition-all"
          >
            <div className={`flex items-center justify-center w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r ${category.color} text-white text-xl`}>
              {category.icon}
            </div>
            <h3 className="font-semibold mb-1 text-gray-800 text-sm">{category.name}</h3>
            <p className="text-xs text-gray-600">{category.count}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default EventCategories;