import React from 'react';
import { HiFire, HiLocationMarker, HiCalendar, HiClock, HiTicket, HiArrowRight } from 'react-icons/hi';
import { motion } from 'framer-motion';

const FeaturedEvents = ({ events }) => {
  const featuredEvents = events.filter(e => e.featured).slice(0, 2);
  
  return (
    <div className="mb-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-800">
          Featured Events
        </h2>
        <button className="flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors">
          View All Featured
          <HiArrowRight className="ml-1" />
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featuredEvents.map((event) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative group"
          >
            <div className="relative bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm group-hover:shadow-md transition-all duration-300">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-2/5 h-48 md:h-auto">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                
                <div className="md:w-3/5 p-5">
                  <div className="flex items-center mb-2">
                    <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center mr-3">
                      <HiFire className="mr-1" />
                      Featured
                    </div>
                    <div className={`text-xs font-bold px-3 py-1 rounded-full ${
                      event.registrationOpen 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-rose-100 text-rose-800'
                    }`}>
                      {event.registrationOpen ? 'Registration Open' : 'Registration Closed'}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold mb-2 text-gray-800 group-hover:text-blue-600 transition-colors">
                    {event.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 text-sm line-clamp-2">
                    {event.description}
                  </p>
                  
                  <div className="space-y-2 mb-5">
                    <div className="flex items-center text-sm text-gray-600">
                      <HiLocationMarker className="w-4 h-4 text-blue-500 mr-2" />
                      {event.location}
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600">
                      <HiCalendar className="w-4 h-4 text-amber-500 mr-2" />
                      {new Date(event.date).toLocaleDateString('en-IN', { 
                        weekday: 'long', 
                        day: 'numeric', 
                        month: 'long', 
                        year: 'numeric' 
                      })}
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600">
                      <HiClock className="w-4 h-4 text-emerald-500 mr-2" />
                      {event.time} • {event.distance}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="font-bold text-blue-600">
                      {event.price}
                    </div>
                    
                    <button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-4 py-2 rounded-lg font-medium flex items-center shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={!event.registrationOpen}>
                      Register Now
                      <HiTicket className="ml-2" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedEvents;