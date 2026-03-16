import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { HiStar, HiFire, HiUserCircle, HiArrowRight, HiSearch, HiFilter, HiFlag, HiLocationMarker, HiUsers } from 'react-icons/hi';
import { FaMedal, FaTrophy, FaCrown, FaMapMarkerAlt, FaRunning } from 'react-icons/fa';

const IndiaRanking = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('men');
  const [searchTerm, setSearchTerm] = useState('');

  const goToAthelets = () => {
    navigate("/athelets");
  };

  // Top 3 athletes data
  const topMen = [
    {
      id: 1,
      name: 'Mahesh Wagh',
      points: 948,
      image: 'https://plus.unsplash.com/premium_photo-1689977807477-a579eda91fa2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0',
      category: 'Marathon',
      improvement: '+12',
      achievements: ['National Champion 2024', 'Asia Pacific Runner-up'],
      state: 'Maharashtra',
      age: 28
    },
    {
      id: 2,
      name: 'Pranav Gadakh',
      points: 946,
      image: 'https://plus.unsplash.com/premium_photo-1689977968861-9c91dbb16049?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0',
      category: 'Half Marathon',
      improvement: '+8',
      achievements: ['3x Gold Medalist', 'Course Record Holder'],
      state: 'Karnataka',
      age: 26
    },
    {
      id: 3,
      name: 'PHILEMON KIRIAGO',
      points: 946,
      image: 'https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0',
      category: 'Trail Running',
      improvement: '+15',
      achievements: ['Mountain Series Winner', 'Endurance Specialist'],
      state: 'Tamil Nadu',
      age: 30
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
      achievements: ['World Record Holder', '5x National Champion'],
      state: 'Kerala',
      age: 27
    },
    {
      id: 2,
      name: 'KATIE SCHIDE',
      points: 830,
      image: 'https://plus.unsplash.com/premium_photo-1690407617686-d449aa2aad3c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0',
      category: 'Marathon',
      improvement: '+9',
      achievements: ['Olympic Qualifier', 'Youth Champion'],
      state: 'Delhi',
      age: 24
    },
    {
      id: 3,
      name: 'JUDITH WYDER',
      points: 804,
      image: 'https://plus.unsplash.com/premium_photo-1693000696650-e73643956033?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0',
      category: 'Trail Running',
      improvement: '+11',
      achievements: ['Mountain Series Winner', 'Endurance Specialist'],
      state: 'Punjab',
      age: 29
    },
  ];

  // Full ranking list
  const fullRanking = [
    { id: 4, name: 'Rajesh Kumar', points: 890, state: 'Gujarat', category: 'Marathon', improvement: '+5', age: 31 },
    { id: 5, name: 'Ankit Sharma', points: 876, state: 'Rajasthan', category: 'Half Marathon', improvement: '+7', age: 25 },
    { id: 6, name: 'Vikram Singh', points: 865, state: 'Uttar Pradesh', category: 'Trail Running', improvement: '+3', age: 32 },
    { id: 7, name: 'Suresh Patel', points: 852, state: 'Madhya Pradesh', category: 'Marathon', improvement: '+9', age: 28 },
    { id: 8, name: 'Amit Verma', points: 840, state: 'West Bengal', category: 'Half Marathon', improvement: '+6', age: 26 },
    { id: 9, name: 'Deepak Joshi', points: 832, state: 'Maharashtra', category: 'Trail Running', improvement: '+4', age: 29 },
    { id: 10, name: 'Rahul Mehta', points: 821, state: 'Karnataka', category: 'Marathon', improvement: '+8', age: 27 },
  ];

  const states = [
    'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Kerala', 'Delhi', 'Punjab', 
    'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'Madhya Pradesh', 'West Bengal'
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-rose-50 text-slate-800">
      {/* Add proper padding for fixed header */}
      <div className="pt-16 md:pt-0 md:py-10">
        
        {/* Simple Header Section */}
        <section className="relative py-8 md:py-16 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
                India <span className="text-[#E31E24]">Ranking</span>
              </h1>
              <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto px-2">
                Celebrating India's finest athletes who are making the nation proud with their exceptional performances in running sports.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-6 md:py-12 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { icon: <HiUsers className="text-xl md:text-2xl" />, value: "500+", label: "Ranked Athletes" },
                { icon: <HiLocationMarker className="text-xl md:text-2xl" />, value: "25+", label: "States" },
                { icon: <FaRunning className="text-xl md:text-2xl" />, value: "4", label: "Categories" },
                { icon: <HiStar className="text-xl md:text-2xl" />, value: "1000", label: "Max Points" }
              ].map((stat, index) => (
                <motion.div 
                  key={index}
                  className="text-center p-4 md:p-6 bg-white/80 backdrop-blur-sm rounded-xl border border-slate-100 shadow-sm"
                  variants={itemVariants}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                >
                  <div className="text-[#E31E24] flex justify-center mb-2 md:mb-3">
                    {stat.icon}
                  </div>
                  <p className="text-lg md:text-3xl font-bold text-slate-800">{stat.value}</p>
                  <p className="text-xs md:text-sm text-slate-600">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Top 3 Podium Section */}
        <section className="relative py-12 md:py-20 px-4 md:px-8 overflow-hidden">
          <div className="max-w-7xl mx-auto relative z-10">
            {/* Section header */}
            <motion.div 
              className="text-center mb-8 md:mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
                National <span className="text-[#E31E24]">Champions</span>
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base px-2">
                Meet India's top performing athletes who have dominated the national running circuit with their exceptional dedication and performance.
              </p>
            </motion.div>

            {/* Category selector */}
            <motion.div 
              className="flex justify-center gap-2 md:gap-4 mb-8 md:mb-12"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { id: 'men', label: "Men's Ranking" },
                { id: 'women', label: "Women's Ranking" }
              ].map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 md:px-6 py-2 md:py-3 rounded-full font-medium flex items-center gap-2 text-sm md:text-base ${
                    activeCategory === category.id 
                      ? 'bg-[#E31E24] text-white' 
                      : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                  }`}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {activeCategory === category.id && <HiFire className="text-sm md:text-lg" />}
                  {category.label}
                </motion.button>
              ))}
            </motion.div>

            {/* Podium section - Mobile optimized layout */}
            <motion.div 
              className="flex flex-col md:grid md:grid-cols-3 gap-4 md:gap-8 mb-8 md:mb-12 items-center"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {activeData.map((athlete, index) => (
                <motion.div
                  key={athlete.id}
                  className={`w-full max-w-sm ${
                    index === 0 
                      ? 'md:-mt-8 order-2 md:order-1' 
                      : index === 1 
                        ? 'order-1 md:order-2' 
                        : 'order-3'
                  }`}
                  variants={itemVariants}
                >
                  {/* Medal indicator */}
                  <div className={`mb-3 md:mb-4 w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center ${
                    index === 0 
                      ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-lg shadow-yellow-500/30' 
                      : index === 1 
                        ? 'bg-gradient-to-br from-gray-300 to-gray-500 shadow-lg shadow-gray-400/30' 
                        : 'bg-gradient-to-br from-amber-600 to-amber-800 shadow-lg shadow-amber-700/30'
                  }`}>
                    {index === 0 ? (
                      <FaCrown className="text-white text-lg md:text-2xl" />
                    ) : (
                      <FaMedal className="text-white text-lg md:text-2xl" />
                    )}
                  </div>
                  
                  {/* Athlete card */}
                  <motion.div
                    className="bg-white rounded-2xl p-4 md:p-6 w-full border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                    variants={cardVariants}
                    whileHover="hover"
                  >
                    <div className="flex flex-col items-center text-center">
                      {/* Athlete image */}
                      <div className="relative mb-4 md:mb-5">
                        <div className="w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden border-4 border-[#E31E24] shadow-lg shadow-[#E31E24]/20">
                          <img
                            src={athlete.image}
                            alt={athlete.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        {/* Improvement indicator */}
                        <div className="absolute -top-1 -right-1 md:-top-2 md:-right-2 bg-gradient-to-r from-green-500 to-green-600 text-white text-xs font-bold px-1.5 md:px-2 py-0.5 md:py-1 rounded-full shadow-md">
                          {athlete.improvement}
                        </div>
                      </div>
                      
                      {/* Athlete info */}
                      <h3 className="text-lg md:text-xl font-bold mb-1 text-slate-800 line-clamp-1">{athlete.name}</h3>
                      <p className="text-[#FF7C4C] text-xs md:text-sm font-medium mb-2">{athlete.category}</p>
                      <div className="flex items-center gap-1 text-xs md:text-sm text-slate-500 mb-3">
                        <FaMapMarkerAlt className="text-xs" />
                        <span>{athlete.state}</span>
                        <span className="mx-1 md:mx-2">•</span>
                        <span>{athlete.age} years</span>
                      </div>
                      
                      {/* Points */}
                      <div className="flex items-center gap-2 bg-slate-50 px-3 md:px-4 py-1.5 md:py-2 rounded-full mb-3 md:mb-4 border border-slate-200">
                        <HiStar className="text-yellow-500 text-sm md:text-base" />
                        <span className="font-bold text-base md:text-lg text-slate-800">{athlete.points}</span>
                        <span className="text-xs md:text-sm text-slate-600">points</span>
                      </div>
                      
                      {/* Achievements */}
                      <div className="mb-4 md:mb-5 w-full">
                        {athlete.achievements.map((achievement, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs md:text-sm text-slate-600 mb-1.5 md:mb-2 last:mb-0">
                            <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#E31E24] rounded-full flex-shrink-0"></div>
                            <span className="text-left">{achievement}</span>
                          </div>
                        ))}
                      </div>
                      
                      {/* View profile button */}
                      <motion.button
                        onClick={goToAthelets}
                        className="flex items-center gap-2 text-[#FF7C4C] text-xs md:text-sm font-medium hover:text-[#E31E24] transition-colors"
                        whileHover={{ x: 5 }}
                      >
                        View Full Profile
                        <HiArrowRight className="text-sm" />
                      </motion.button>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Complete Ranking List Section */}
        <section className="py-12 md:py-20 bg-slate-50 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              className="text-center mb-8 md:mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-4xl font-bold mb-3 md:mb-4">
                Complete <span className="text-[#E31E24]">Ranking</span> List
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base px-2">
                Explore the complete list of ranked Indian athletes across different categories and states.
              </p>
            </motion.div>

            {/* Ranking Table */}
            <motion.div 
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="py-3 md:py-4 px-4 md:px-6 text-left font-semibold text-slate-600 text-xs md:text-sm">Rank</th>
                      <th className="py-3 md:py-4 px-4 md:px-6 text-left font-semibold text-slate-600 text-xs md:text-sm">Athlete</th>
                      <th className="py-3 md:py-4 px-4 md:px-6 text-left font-semibold text-slate-600 text-xs md:text-sm">State</th>
                      <th className="py-3 md:py-4 px-4 md:px-6 text-left font-semibold text-slate-600 text-xs md:text-sm">Category</th>
                      <th className="py-3 md:py-4 px-4 md:px-6 text-left font-semibold text-slate-600 text-xs md:text-sm">Age</th>
                      <th className="py-3 md:py-4 px-4 md:px-6 text-left font-semibold text-slate-600 text-xs md:text-sm">Points</th>
                      <th className="py-3 md:py-4 px-4 md:px-6 text-left font-semibold text-slate-600 text-xs md:text-sm">Improvement</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fullRanking.map((athlete, index) => (
                      <motion.tr 
                        key={athlete.id}
                        className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <td className="py-3 md:py-4 px-4 md:px-6">
                          <div className="flex items-center gap-2 md:gap-3">
                            <span className={`w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center text-xs md:text-sm font-bold ${
                              index < 3 ? 'bg-[#E31E24] text-white' : 'bg-slate-100 text-slate-600'
                            }`}>
                              {index + 4}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 md:py-4 px-4 md:px-6">
                          <div className="flex items-center gap-2 md:gap-3">
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                              <FaRunning className="text-[#E31E24] text-sm md:text-base" />
                            </div>
                            <span className="font-medium text-slate-800 text-sm md:text-base truncate max-w-[100px] md:max-w-none">{athlete.name}</span>
                          </div>
                        </td>
                        <td className="py-3 md:py-4 px-4 md:px-6">
                          <div className="flex items-center gap-1 md:gap-2">
                            <FaMapMarkerAlt className="text-[#E31E24] text-xs md:text-sm" />
                            <span className="text-slate-700 text-sm md:text-base truncate max-w-[80px] md:max-w-none">{athlete.state}</span>
                          </div>
                        </td>
                        <td className="py-3 md:py-4 px-4 md:px-6">
                          <span className="bg-slate-100 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm text-slate-700">
                            {athlete.category}
                          </span>
                        </td>
                        <td className="py-3 md:py-4 px-4 md:px-6 text-slate-700 text-sm md:text-base">{athlete.age}</td>
                        <td className="py-3 md:py-4 px-4 md:px-6">
                          <div className="flex items-center gap-1 md:gap-2">
                            <HiStar className="text-yellow-500 text-sm md:text-base" />
                            <span className="font-semibold text-slate-800 text-sm md:text-base">{athlete.points}</span>
                          </div>
                        </td>
                        <td className="py-3 md:py-4 px-4 md:px-6">
                          <span className="text-green-600 font-semibold text-sm md:text-base">{athlete.improvement}</span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </section>

        {/* State-wise Distribution */}
        <section className="py-12 md:py-20 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              className="text-center mb-8 md:mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-4xl font-bold mb-3 md:mb-4">
                Athletes by <span className="text-[#E31E24]">State</span>
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base px-2">
                Distribution of top-ranked athletes across different states of India
              </p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {states.map((state, index) => (
                <motion.div
                  key={state}
                  className="bg-white rounded-xl p-4 md:p-6 border border-slate-200 hover:border-[#E31E24] transition-colors shadow-sm hover:shadow-md"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-center">
                    <HiFlag className="text-2xl md:text-3xl text-[#E31E24] mx-auto mb-2 md:mb-3" />
                    <h3 className="font-semibold text-base md:text-lg mb-1 md:mb-2 text-slate-800 line-clamp-1">{state}</h3>
                    <p className="text-xl md:text-2xl font-bold text-slate-800">{Math.floor(Math.random() * 20) + 5}</p>
                    <p className="text-xs md:text-sm text-slate-600">Athletes</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-20 bg-gradient-to-r from-[#E31E24] to-[#FF7C4C] px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl md:text-3xl font-bold mb-4 md:mb-6 text-white">Ready to Join the Rankings?</h3>
              <p className="text-white/90 mb-6 md:mb-8 max-w-2xl mx-auto text-sm md:text-base">
                Start your journey today and compete with India's best athletes. Track your progress, improve your rankings, and represent your state at the national level.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
                <motion.button
                  onClick={goToAthelets}
                  className="group flex items-center gap-2 md:gap-3 bg-white text-[#E31E24] py-2.5 md:py-3.5 px-6 md:px-8 rounded-full font-semibold text-base md:text-lg shadow-lg"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(255, 255, 255, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <HiUserCircle className="text-lg md:text-xl" />
                  View All Athletes
                  <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
                <motion.button
                  className="group flex items-center gap-2 md:gap-3 border-2 border-white text-white py-2.5 md:py-3.5 px-6 md:px-8 rounded-full font-semibold text-base md:text-lg hover:bg-white hover:text-[#E31E24] transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Register Now
                  <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default IndiaRanking;