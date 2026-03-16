import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { HiStar, HiFire, HiUserCircle, HiArrowRight } from 'react-icons/hi';
import { FaMedal, FaTrophy, FaCrown } from 'react-icons/fa';

const TopThree = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('men');

  const goToAthelets = () => {
    navigate("/athelets");
  };

  const topMen = [
    {
      id: 1,
      name: 'Mahesh Wagh',
      points: 948,
      image: 'https://plus.unsplash.com/premium_photo-1689977807477-a579eda91fa2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0',
      category: 'Marathon',
      improvement: '+12',
      achievements: ['National Champion 2024', 'Asia Pacific Runner-up']
    },
    {
      id: 2,
      name: 'Pranav Gadakh',
      points: 946,
      image: 'https://plus.unsplash.com/premium_photo-1689977968861-9c91dbb16049?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0',
      category: 'Half Marathon',
      improvement: '+8',
      achievements: ['3x Gold Medalist', 'Course Record Holder']
    },
    {
      id: 3,
      name: 'PHILEMON KIRIAGO',
      points: 946,
      image: 'https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0',
      category: 'Trail Running',
      improvement: '+15',
      achievements: ['Mountain Series Winner', 'Endurance Specialist']
    },
  ];

  const topWomen = [
    {
      id: 1,
      name: 'COURTNEY DAUWALTER',
      points: 843,
      image: 'https://images.unsplash.com/photo-1731500573044-3551bfa73c4f?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0',
      category: 'Ultra Marathon',
      improvement: '+18',
      achievements: ['World Record Holder', '5x National Champion']
    },
    {
      id: 2,
      name: 'KATIE SCHIDE',
      points: 830,
      image: 'https://plus.unsplash.com/premium_photo-1690407617686-d449aa2aad3c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0',
      category: 'Marathon',
      improvement: '+9',
      achievements: ['Olympic Qualifier', 'Youth Champion']
    },
    {
      id: 3,
      name: 'JUDITH WYDER',
      points: 804,
      image: 'https://plus.unsplash.com/premium_photo-1693000696650-e73643956033?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0',
      category: 'Trail Running',
      improvement: '+11',
      achievements: ['Mountain Series Winner', 'Endurance Specialist']
    },
  ];

  const activeData = activeCategory === 'men' ? topMen : topWomen;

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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const categoryVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.7
      }
    },
    hover: {
      y: -10,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-br from-[#0A0A23] to-[#1A1A3A] text-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#E31E24] opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FF7C4C] opacity-5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        {/* Section header */}
        <motion.div 
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 bg-[#E31E24] bg-opacity-20 px-4 py-2 rounded-full mb-4">
            <FaTrophy className="text-[#E31E24]" />
            <span className="text-sm font-semibold text-[#E31E24]">ELITE ATHLETES</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            World <span className="text-[#E31E24]">Ranking</span> Champions
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Celebrating the extraordinary athletes who have dominated the running world with their exceptional performances and dedication.
          </p>
        </motion.div>

        {/* Category selector */}
        <motion.div 
          className="flex justify-center gap-4 mb-10 md:mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            { id: 'men', label: 'Men\'s Ranking' },
            { id: 'women', label: 'Women\'s Ranking' }
          ].map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium flex items-center gap-2 ${activeCategory === category.id ? 'bg-[#E31E24] text-white' : 'bg-[#2A2A4F] text-gray-300 hover:bg-[#3A3A6F]'}`}
              variants={categoryVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {activeCategory === category.id && <HiFire className="text-lg" />}
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Podium section */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {activeData.map((athlete, index) => (
            <motion.div
              key={athlete.id}
              className={`flex flex-col items-center ${index === 0 ? 'md:-mt-8 order-2 md:order-1' : index === 1 ? 'order-1 md:order-2' : 'order-3'}`}
              variants={itemVariants}
            >
              {/* Medal indicator */}
              <div className={`mb-4 w-14 h-14 rounded-full flex items-center justify-center ${index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-lg shadow-yellow-500/30' : index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500 shadow-lg shadow-gray-400/30' : 'bg-gradient-to-br from-amber-600 to-amber-800 shadow-lg shadow-amber-700/30'}`}>
                {index === 0 ? (
                  <FaCrown className="text-white text-2xl" />
                ) : (
                  <FaMedal className="text-white text-2xl" />
                )}
              </div>
              
              {/* Athlete card */}
              <motion.div
                className="bg-gradient-to-b from-[#2A2A4F] to-[#1A1A3A] rounded-2xl p-6 w-full border border-[#3A3A6F] shadow-lg"
                variants={cardVariants}
                whileHover="hover"
              >
                <div className="flex flex-col items-center text-center">
                  {/* Athlete image */}
                  <div className="relative mb-5">
                    <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-[#E31E24] shadow-lg shadow-[#E31E24]/20">
                      <img
                        src={athlete.image}
                        alt={athlete.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Improvement indicator */}
                    <div className="absolute -top-2 -right-2 bg-gradient-to-r from-green-500 to-green-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md">
                      {athlete.improvement}
                    </div>
                  </div>
                  
                  {/* Athlete info */}
                  <h3 className="text-xl font-bold mb-1 text-white">{athlete.name}</h3>
                  <p className="text-[#FF7C4C] text-sm font-medium mb-3">{athlete.category}</p>
                  
                  {/* Points */}
                  <div className="flex items-center gap-2 bg-[#0A0A23] px-4 py-2 rounded-full mb-4 border border-[#3A3A6F]">
                    <HiStar className="text-yellow-400" />
                    <span className="font-bold text-lg text-white">{athlete.points}</span>
                    <span className="text-sm text-gray-300">points</span>
                  </div>
                  
                  {/* Achievements */}
                  <div className="mb-5 w-full">
                    {athlete.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-gray-300 mb-2 last:mb-0">
                        <div className="w-2 h-2 bg-[#E31E24] rounded-full"></div>
                        {achievement}
                      </div>
                    ))}
                  </div>
                  
                  {/* View profile button */}
                  <motion.button
                    onClick={goToAthelets}
                    className="flex items-center gap-2 text-[#FF7C4C] text-sm font-medium hover:text-white transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    View Full Profile
                    <HiArrowRight />
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats section */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {[
            { value: '50+', label: 'Countries Represented' },
            { value: '200+', label: 'Elite Athletes' },
            { value: '500+', label: 'Races Completed' },
            { value: '12', label: 'World Records' }
          ].map((stat, index) => (
            <motion.div 
              key={index}
              className="bg-gradient-to-b from-[#2A2A4F] to-[#1A1A3A] rounded-xl p-5 text-center border border-[#3A3A6F] shadow-md"
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <p className="text-2xl md:text-3xl font-bold text-[#E31E24] mb-2">{stat.value}</p>
              <p className="text-sm text-gray-300">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA section */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-6">Want to See Your Name Here?</h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Join our competitive racing community and track your progress through our ranking system. 
            Compete with the best and climb your way to the top!
          </p>
          <motion.button
            onClick={goToAthelets}
            className="group flex items-center gap-3 bg-gradient-to-r from-[#E31E24] to-[#FF7C4C] text-white py-3.5 px-8 rounded-full font-semibold text-lg mx-auto shadow-lg shadow-[#E31E24]/30"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(227, 30, 36, 0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            <HiUserCircle className="text-xl" />
            View All Athletes
            <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default TopThree;