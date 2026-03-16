import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiPlay, HiPause, HiArrowRight } from 'react-icons/hi';

const Main2 = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch events from API
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://codiantsolutions.com/api/events/user/active-events');
        const result = await response.json();
        
        if (result.success && result.data) {
          // Transform API data to match our slide structure and take only first 3 events
          const transformedSlides = result.data.slice(0, 3).map(event => ({
            id: event._id,
            image: event.images?.[0]?.url 
              ? `https://codiantsolutions.com${event.images[0].url}`
              : "https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=1285&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // fallback image
            title: event.title,
            subtitle: `${event.location?.city || event.location?.state || 'Various Locations'}`,
            description: `Join us at ${event.location?.name || 'this amazing location'} from ${new Date(event.dates.startDate).toLocaleDateString()} to ${new Date(event.dates.endDate).toLocaleDateString()}`,
            eventData: event // Keep original event data for future use
          }));
          setSlides(transformedSlides);
        } else {
          setError('No events found');
        }
      } catch (err) {
        setError('Failed to fetch events');
        console.error('Error fetching events:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Auto-play slideshow
  useEffect(() => {
    let interval;
    if (isPlaying && slides.length > 0) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 10000);
  };

  const goToNext = () => {
    if (slides.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 10000);
  };

  const goToPrev = () => {
    if (slides.length === 0) return;
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 10000);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const slideVariants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      scale: 1.1,
      transition: {
        duration: 0.8,
        ease: "easeIn"
      }
    }
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        delay: 0.3
      }
    }
  };

  // Loading state
  if (loading) {
    return (
      <section className="relative py-8 md:py-16 px-4 md:px-8 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center py-16 md:py-20">
          <div className="animate-spin rounded-full h-10 w-10 md:h-12 md:w-12 border-b-2 border-[#E31E24] mx-auto"></div>
          <p className="mt-3 md:mt-4 text-gray-600 text-sm md:text-base">Loading events...</p>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="relative py-8 md:py-16 px-4 md:px-8 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center py-16 md:py-20">
          <p className="text-red-500 text-base md:text-lg">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-3 md:mt-4 py-2 px-5 md:py-2.5 md:px-6 bg-[#E31E24] text-white rounded-full font-medium text-sm md:text-base"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  // No events state
  if (slides.length === 0) {
    return (
      <section className="relative py-8 md:py-16 px-4 md:px-8 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center py-16 md:py-20">
          <p className="text-gray-600 text-base md:text-lg">No active events found at the moment.</p>
          <p className="text-gray-500 mt-2 text-sm md:text-base">Check back later for upcoming events!</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-8 md:py-16 px-4 md:px-8 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* New SVG background pattern with half-circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 opacity-10 md:opacity-20">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="running-pattern-2" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
                {/* Background */}
                <rect x="0" y="0" width="120" height="120" fill="#f8fafc" />
                
                {/* Half-circles in corners */}
                <circle cx="0" cy="0" r="15" fill="#E31E24" opacity="0.1" />
                <circle cx="120" cy="0" r="15" fill="#3B82F6" opacity="0.1" />
                <circle cx="0" cy="120" r="15" fill="#FF7C4C" opacity="0.1" />
                <circle cx="120" cy="120" r="15" fill="#E31E24" opacity="0.1" />
                
                {/* Running path */}
                <path d="M20,60 Q40,40 60,60 T100,60" stroke="#E31E24" strokeWidth="1.5" fill="none" opacity="0.2" />
                
                {/* Runner silhouettes */}
                <circle cx="30" cy="55" r="3" fill="#E31E24" opacity="0.3" />
                <circle cx="70" cy="55" r="3" fill="#3B82F6" opacity="0.3" />
                <circle cx="90" cy="65" r="3" fill="#FF7C4C" opacity="0.3" />
                
                {/* Finish line */}
                <line x1="110" y1="40" x2="110" y2="80" stroke="#E31E24" strokeWidth="2" strokeDasharray="4,4" opacity="0.3" />
              </pattern>
            </defs>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#running-pattern-2)" />
          </svg>
        </div>

        {/* Large half-circle elements like in Main1 - smaller on mobile */}
        <div className="absolute -left-10 md:-left-20 -top-10 md:-top-20 w-32 h-32 md:w-64 md:h-64 bg-blue-100/30 md:bg-blue-100/40 rounded-full"></div>
        <div className="absolute -right-10 md:-right-20 bottom-1/4 w-28 h-28 md:w-56 md:h-56 bg-rose-100/30 md:bg-rose-100/40 rounded-full"></div>
        
        {/* Animated elements - hidden on very small screens */}
        <motion.div 
          className="hidden sm:block absolute top-1/4 right-1/4 w-8 h-8 md:w-12 md:h-12 border-4 border-blue-200/50 rounded-full"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div 
          className="hidden sm:block absolute bottom-1/3 left-1/4 w-6 h-6 md:w-8 md:h-8 bg-rose-200/40 rounded-full"
          animate={{
            y: [0, -20, 0],
            opacity: [0.4, 0.7, 0.4]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      {/* Section title */}
      <motion.div 
        className="text-center mb-6 md:mb-12 max-w-3xl mx-auto relative z-10 px-2"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="font-extrabold text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-2 md:mb-3 leading-tight">
          Experience The <span className="text-[#E31E24]">Run India</span> Difference
        </h2>
        <p className="text-[#555] text-sm sm:text-base md:text-lg leading-relaxed px-2">
          Our events are more than just races - they're celebrations of fitness, community, and personal achievement.
        </p>
      </motion.div>

      {/* Main slider */}
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="relative rounded-xl md:rounded-3xl overflow-hidden border border-gray-200 h-[300px] sm:h-[350px] md:h-[450px]">
          {/* Slides */}
          {slides.map((slide, index) => (
            <motion.div
              key={slide.id}
              className={`absolute inset-0 ${index === currentSlide ? 'block' : 'hidden'}`}
              variants={slideVariants}
              initial="hidden"
              animate={index === currentSlide ? "visible" : "exit"}
            >
              <img 
                src={slide.image} 
                alt={slide.title} 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
              
              {/* Slide content */}
              <motion.div 
                className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 md:p-6 lg:p-8 text-white"
                variants={contentVariants}
              >
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-1 md:mb-2 leading-tight">
                  {slide.title}
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-[#FF7C4C] font-semibold mb-2 md:mb-3">
                  {slide.subtitle}
                </p>
                <p className="text-xs sm:text-sm md:text-base max-w-2xl mb-3 sm:mb-4 md:mb-6 leading-relaxed line-clamp-2">
                  {slide.description}
                </p>
                
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  <motion.button 
                    className="flex items-center gap-1 sm:gap-2 py-1.5 px-3 sm:py-2 sm:px-4 md:py-2.5 md:px-6 bg-[#E31E24] text-white rounded-full font-medium group text-xs sm:text-sm md:text-base"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Register Now
                    <HiArrowRight className="group-hover:translate-x-1 transition-transform text-sm md:text-base" />
                  </motion.button>
                  
                  <button className="py-1.5 px-3 sm:py-2 sm:px-4 md:py-2.5 md:px-6 bg-transparent border border-white text-white rounded-full font-medium hover:bg-white hover:text-[#E31E24] transition-colors text-xs sm:text-sm md:text-base">
                    Learn More
                  </button>
                </div>
              </motion.div>
            </motion.div>
          ))}
          
          {/* Navigation controls */}
          <div className="absolute bottom-3 sm:bottom-4 md:bottom-6 right-3 sm:right-4 md:right-6 flex items-center gap-2 sm:gap-3">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1 sm:p-1.5 md:p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
            >
              {isPlaying ? 
                <HiPause className="text-base sm:text-lg md:text-xl" /> : 
                <HiPlay className="text-base sm:text-lg md:text-xl" />
              }
            </button>
            
            <div className="flex gap-1 sm:gap-1.5 md:gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-full ${
                    currentSlide === index ? 'bg-[#E31E24]' : 'bg-white/50'
                  } hover:bg-white transition-colors`}
                />
              ))}
            </div>
          </div>
          
          {/* Next/Prev buttons - smaller on mobile */}
          <button 
            onClick={goToPrev}
            className="absolute left-2 sm:left-3 md:left-4 top-1/2 -translate-y-1/2 p-1.5 sm:p-2 md:p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
          >
            <svg className="w-3 h-3 sm:w-4 sm:h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button 
            onClick={goToNext}
            className="absolute right-2 sm:right-3 md:right-4 top-1/2 -translate-y-1/2 p-1.5 sm:p-2 md:p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
          >
            <svg className="w-3 h-3 sm:w-4 sm:h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        
        {/* Stats section - responsive grid */}
        <motion.div 
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mt-6 sm:mt-8 md:mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {[
            { value: "50K+", label: "Happy Runners" },
            { value: "100+", label: "Events Yearly" },
            { value: "25+", label: "Cities" },
            { value: "98%", label: "Satisfaction Rate" }
          ].map((stat, index) => (
            <motion.div 
              key={index}
              className="bg-white p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl border border-gray-100 text-center"
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
            >
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-[#E31E24] mb-1 md:mb-2">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-gray-600 leading-tight">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
        
        {/* CTA section */}
        <motion.div 
          className="text-center mt-8 sm:mt-10 md:mt-16 px-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4 md:mb-6">
            Ready to Join the Movement?
          </h3>
          <motion.button 
            className="py-2 sm:py-2.5 md:py-3 px-5 sm:px-6 md:px-8 bg-gradient-to-r from-[#E31E24] to-[#FF7C4C] text-white rounded-full font-semibold text-sm sm:text-base md:text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Find Your Next Race
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Main2;