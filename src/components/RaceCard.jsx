import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HiCalendar, HiLocationMarker, HiUserGroup } from 'react-icons/hi';

const RaceCard = ({ title, date, price, city, image, spotsLeft }) => {
  const [isHovered, setIsHovered] = useState(false);

  const cardVariants = {
    initial: { 
      scale: 1,
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)"
    },
    hover: { 
      scale: 1.03,
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.1 }
  };

  return (
    <motion.div 
      className="relative bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100"
      variants={cardVariants}
      initial="initial"
      whileHover="hover"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="overflow-hidden h-48 md:h-52">
        <motion.img 
          src={image} 
          alt="Race Banner"
          className="w-full h-full object-cover"
          variants={imageVariants}
          transition={{ duration: 0.5 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        
        {/* Spots Left Badge */}
        {spotsLeft && (
          <div className="absolute top-4 right-4 bg-[#E31E24] text-white text-xs font-bold px-3 py-1 rounded-full">
            {spotsLeft} spots left
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 md:p-6">
        <h2 className="text-xl md:text-2xl font-bold text-[#E31E24] mb-3">{title}</h2>
        
        <div className="flex flex-col gap-2 mb-4">
          <div className="flex items-center text-gray-600 text-sm">
            <HiCalendar className="mr-2 text-[#E31E24]" />
            <span className="font-medium">Registration Closes:</span> 
            <span className="ml-1">{date}</span>
          </div>
          
          <div className="flex items-center text-gray-600 text-sm">
            <HiLocationMarker className="mr-2 text-[#E31E24]" />
            <span className="font-medium">City:</span> 
            <span className="ml-1">{city}</span>
          </div>
          
          {spotsLeft && (
            <div className="flex items-center text-gray-600 text-sm">
              <HiUserGroup className="mr-2 text-[#E31E24]" />
              <span className="font-medium">Limited spots available</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <p className="text-2xl font-bold text-gray-800">₹{price}</p>
          
          <motion.button 
            className="bg-gradient-to-r from-[#E31E24] to-[#FF7C4C] text-white px-5 py-2.5 rounded-full font-medium text-sm md:text-base shadow-md"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Register Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default RaceCard;