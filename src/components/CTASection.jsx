import React from 'react';
import { motion } from 'framer-motion';

const CTASection = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-8 text-center text-white shadow-sm mb-16"
    >
      <h2 className="text-2xl font-bold mb-4">Can't Find Your Perfect Event?</h2>
      <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
        We're constantly adding new events across India. Sign up for our newsletter to be the first to know about upcoming runs in your city.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-2xl mx-auto">
        <input
          type="email"
          placeholder="Enter your email address"
          className="flex-1 px-4 py-3 rounded-lg border border-blue-400 bg-blue-500/50 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
        />
        <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
          Subscribe Now
        </button>
      </div>
    </motion.div>
  );
};

export default CTASection;