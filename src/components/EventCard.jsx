import React from 'react';
import { 
  HiLocationMarker, 
  HiCalendar, 
  HiClock, 
  HiUsers,
  HiInformationCircle,
  HiDownload,
  HiBookmark,
  HiTicket,
  HiChevronDown,
  HiChevronUp,
  HiHeart,
  HiOutlineHeart,
  HiStar
} from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const EventCard = ({ 
  event, 
  viewMode, 
  favorites, 
  toggleFavorite, 
  expandedEvent, 
  toggleExpandEvent 
}) => {
  const navigate = useNavigate();
  
  const handleRegisterClick = () => {
    navigate('/bookings', { state: { event } });
  };

  return (
    <motion.div
      layout
      className={`relative group ${viewMode === 'list' ? 'flex flex-col md:flex-row' : ''}`}
    >
      <div className={`relative bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm group-hover:shadow-md transition-all duration-300 ${viewMode === 'list' ? 'flex flex-col md:flex-row h-full' : 'h-full flex flex-col'}`}>
        {/* Event Image */}
        <div className={`relative ${viewMode === 'list' ? 'md:w-2/5 h-48 md:h-auto' : 'h-48'}`}>
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          
          {/* Featured Badge */}
          {event.featured && (
            <div className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center">
              <HiStar className="mr-1" />
              Featured
            </div>
          )}
          
          {/* Favorite Button */}
          <button 
            className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center shadow-sm hover:bg-rose-50 transition-colors"
            onClick={() => toggleFavorite(event.id)}
          >
            {favorites.has(event.id) ? (
              <HiHeart className="w-5 h-5 text-rose-500" />
            ) : (
              <HiOutlineHeart className="w-5 h-5 text-gray-600" />
            )}
          </button>
          
          {/* Registration Status */}
          <div className={`absolute bottom-4 left-4 text-xs font-bold px-3 py-1 rounded-full ${
            event.registrationOpen 
              ? 'bg-emerald-100 text-emerald-800' 
              : 'bg-rose-100 text-rose-800'
          }`}>
            {event.registrationOpen ? 'Registration Open' : 'Registration Closed'}
          </div>
        </div>
        
        {/* Event Content */}
        <div className={`p-5 flex-1 flex flex-col ${viewMode === 'list' ? 'md:w-3/5' : ''}`}>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
              {event.title}
            </h3>
            <div className="font-bold text-blue-600 whitespace-nowrap ml-4">
              {event.price}
            </div>
          </div>
          
          <p className="text-gray-600 mb-4 text-sm line-clamp-2">
            {event.description}
          </p>
          
          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="flex items-center text-sm text-gray-600">
              <HiLocationMarker className="w-4 h-4 text-blue-500 mr-2 flex-shrink-0" />
              <span className="truncate">{event.location}</span>
            </div>
            
            <div className="flex items-center text-sm text-gray-600">
              <HiCalendar className="w-4 h-4 text-amber-500 mr-2 flex-shrink-0" />
              {new Date(event.date).toLocaleDateString('en-IN', { 
                day: 'numeric', 
                month: 'short', 
                year: 'numeric' 
              })}
            </div>
            
            <div className="flex items-center text-sm text-gray-600">
              <HiClock className="w-4 h-4 text-emerald-500 mr-2 flex-shrink-0" />
              {event.time}
            </div>
            
            <div className="flex items-center text-sm text-gray-600">
              <HiUsers className="w-4 h-4 text-cyan-500 mr-2 flex-shrink-0" />
              {event.participants}
            </div>
          </div>

          {/* Expandable Details */}
          <AnimatePresence>
            {expandedEvent === event.id && (
              <EventDetails event={event} />
            )}
          </AnimatePresence>
          
          <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
            <button 
              className="text-blue-600 text-sm font-medium flex items-center"
              onClick={() => toggleExpandEvent(event.id)}
            >
              {expandedEvent === event.id ? (
                <>
                  Less Details <HiChevronUp className="ml-1" />
                </>
              ) : (
                <>
                  More Details <HiChevronDown className="ml-1" />
                </>
              )}
            </button>
            
            
<button 
  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-4 py-2 rounded-lg font-medium flex items-center shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
  disabled={!event.registrationOpen}
  onClick={handleRegisterClick}
>
  Book Now
  <HiTicket className="ml-2" />
</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const EventDetails = ({ event }) => (
  <motion.div 
    initial={{ opacity: 0, height: 0 }}
    animate={{ opacity: 1, height: 'auto' }}
    exit={{ opacity: 0, height: 0 }}
    transition={{ duration: 0.3 }}
    className="mb-5 border-t border-gray-100 pt-4"
  >
    <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
      <HiInformationCircle className="text-blue-500 mr-2" />
      Event Details
    </h4>
    
    <div className="grid grid-cols-2 gap-4 text-sm">
      <div>
        <span className="font-medium text-gray-700">Distance:</span> {event.distance}
      </div>
      <div>
        <span className="font-medium text-gray-700">Elevation:</span> {event.elevation}
      </div>
      <div>
        <span className="font-medium text-gray-700">Difficulty:</span> {event.difficulty}
      </div>
      <div>
        <span className="font-medium text-gray-700">Registration Deadline:</span> {new Date(event.registrationDeadline).toLocaleDateString('en-IN')}
      </div>
    </div>
    
    <div className="mt-4">
      <span className="font-medium text-gray-700">Highlights:</span>
      <ul className="mt-2 grid grid-cols-2 gap-2">
        {event.highlights.map((highlight, index) => (
          <li key={index} className="flex items-center text-sm">
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
            {highlight}
          </li>
        ))}
      </ul>
    </div>
    
    <div className="mt-4">
      <span className="font-medium text-gray-700">Sponsored by:</span>
      <div className="flex flex-wrap gap-2 mt-2">
        {event.sponsors.map((sponsor, index) => (
          <span key={index} className="px-3 py-1 bg-gray-100 rounded-full text-xs">
            {sponsor}
          </span>
        ))}
      </div>
    </div>
    
    <div className="mt-4 flex gap-3">
      <button className="flex items-center text-blue-600 text-sm font-medium">
        <HiDownload className="mr-1" />
        Route Map
      </button>
      <button className="flex items-center text-blue-600 text-sm font-medium">
        <HiBookmark className="mr-1" />
        Save for Later
      </button>
    </div>
  </motion.div>
);

export default EventCard;