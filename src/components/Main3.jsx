import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiCalendar, HiLocationMarker, HiUserGroup, HiArrowRight } from 'react-icons/hi';

const Main3 = () => {
  const [races, setRaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRaces = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://codiantsolutions.com/api/events/user/active-events');
        const result = await response.json();
        
        if (result.success && result.data) {
          // Take only first 6 events and use only API fields
          const transformedRaces = result.data.slice(0, 6).map(event => ({
            id: event._id,
            title: event.title,
            date: event.dates.startDate,
            city: event.location?.address?.city,
            state: event.location?.address?.state,
            image: event.images?.[0]?.url 
              ? `https://codiantsolutions.com${event.images[0].url}`
              : "https://images.unsplash.com/photo-1645822937278-5e84025713f3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            availableTickets: event.availableTickets || event.stats?.availableTickets || 0,
            locationName: event.location?.name,
            venue: event.location?.venue?.name,
            organizer: event.organizer?.name,
            street: event.location?.address?.street,
            zipCode: event.location?.address?.zipCode,
            country: event.location?.address?.country
          }));
          setRaces(transformedRaces);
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

    fetchRaces();
  }, []);

  // Format date function
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  // Loading state
  if (loading) {
    return (
      <section className='relative py-16 md:py-24 bg-[#EFF6FF] px-4 md:px-8 overflow-hidden'>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#E31E24] mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading races...</p>
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className='relative py-16 md:py-24 bg-[#EFF6FF] px-4 md:px-8 overflow-hidden'>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center py-20">
            <p className="text-red-500 text-lg">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-4 py-2 px-6 bg-[#E31E24] text-white rounded-full font-medium"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  // No races state
  if (races.length === 0) {
    return (
      <section className='relative py-16 md:py-24 bg-[#EFF6FF] px-4 md:px-8 overflow-hidden'>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg">No races found at the moment.</p>
            <p className="text-gray-500 mt-2">Check back later for upcoming races!</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className='relative py-16 md:py-24 bg-[#EFF6FF] px-4 md:px-8 overflow-hidden'>
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-48 h-48 md:w-72 md:h-72 bg-[#E31E24] opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-[#E31E24] opacity-5 rounded-full translate-x-1/3 translate-y-1/3"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          className='flex flex-col items-center justify-center text-center gap-6 mb-12 md:mb-16'
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className='font-extrabold text-3xl md:text-4xl lg:text-5xl'>
            Lace Up, The <span className='text-[#E31E24]'>Countdown</span> Begins
          </h2>
          <p className='text-[#555] text-lg md:text-xl max-w-3xl'>
            We're bringing the thrill to cities across the map! From iconic streets to hidden gems, every event is a chance to run, rise, and remember.
            Find your city — your next race day is just one click away!
          </p>
        </motion.div>

        {/* Races grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {races.map((race, index) => (
            <motion.div
              key={race.id}
              variants={itemVariants}
              custom={index}
              className="bg-white rounded-2xl overflow-hidden border shadow border-gray-100"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={race.image} 
                  alt={race.title}
                  className="w-full h-48 md:h-56 object-cover transition-transform duration-500 hover:scale-110" 
                />
                <div className="absolute top-4 right-4 bg-[#E31E24] text-white text-xs font-bold px-3 py-1 rounded-full">
                  {race.availableTickets} spots left
                </div>
                <div className="absolute top-4 left-4 bg-white text-[#E31E24] text-xs font-bold px-3 py-1 rounded-full">
                  {race.venue || race.locationName || 'Event'}
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>

              <div className="p-5 md:p-6">
                <h3 className="text-xl md:text-2xl font-bold text-[#E31E24] mb-3">{race.title}</h3>
                
                <div className="flex flex-col gap-3 mb-5">
                  <div className="flex items-center text-gray-600">
                    <HiCalendar className="mr-2 text-[#E31E24]" />
                    <span className="text-sm">{formatDate(race.date)}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <HiLocationMarker className="mr-2 text-[#E31E24]" />
                    <span className="text-sm">
                      {race.city && race.state 
                        ? `${race.city}, ${race.state}`
                        : race.city || race.state || 'Location TBA'
                      }
                    </span>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <HiUserGroup className="mr-2 text-[#E31E24]" />
                    <span className="text-sm">
                      {race.organizer ? `Organized by ${race.organizer}` : 'Limited spots available'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold text-gray-700">Join the Race</p>
                  
                  <motion.button 
                    className="flex items-center gap-1.5 bg-[#E31E24] text-white px-4 py-2 rounded-full font-medium text-sm md:text-base group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Get Details
                    <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA section */}
        <motion.div 
          className="bg-gradient-to-r from-[#E31E24] to-[#FF7C4C] rounded-3xl p-8 md:p-12 text-white text-center mt-16 md:mt-20 relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4 relative z-10">Can't Find Your Perfect Race?</h3>
          <p className="text-lg md:text-xl mb-6 max-w-3xl mx-auto relative z-10">
            We're constantly adding new events across India. Sign up for our newsletter to be the first to know about upcoming races in your city.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto relative z-10">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 py-3 px-5 rounded-full border border-white bg-transparent text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <motion.button 
              className="py-3 px-8 bg-white text-[#E31E24] rounded-full font-semibold"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Notify Me
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Main3;