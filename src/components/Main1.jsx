import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowRight, HiClock, HiMap, HiUsers } from 'react-icons/hi';

const Main1 = () => {
  const navigate = useNavigate();

  const handleAbout = () =>{
    navigate("/about")
  }

  const goToEvents = () => {
    navigate("/events");
  };

  // Animation variants (unchanged)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };

  const statsVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  // Stats data (unchanged)
  const stats = [
    { icon: <HiUsers className="text-xl md:text-2xl" />, value: "50K+", label: "Active Runners" },
    { icon: <HiMap className="text-xl md:text-2xl" />, value: "25+", label: "Cities" },
    { icon: <HiClock className="text-xl md:text-2xl" />, value: "100+", label: "Events Yearly" }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-rose-50 pb-8 px-4 pt-10 md:pt-0 md:px-8">
      {/* New background with clearly visible pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Geometric pattern with running theme */}
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="running-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="10" cy="10" r="2" fill="#E31E24" opacity="0.3" />
                <circle cx="30" cy="30" r="2" fill="#E31E24" opacity="0.3" />
                <circle cx="50" cy="10" r="2" fill="#E31E24" opacity="0.3" />
                <circle cx="70" cy="30" r="2" fill="#E31E24" opacity="0.3" />
                <circle cx="90" cy="10" r="2" fill="#E31E24" opacity="0.3" />
                
                <path d="M15,50 Q25,35 35,50 T55,50" stroke="#3B82F6" strokeWidth="1.5" fill="none" opacity="0.2" />
                <path d="M55,50 Q65,35 75,50 T95,50" stroke="#3B82F6" strokeWidth="1.5" fill="none" opacity="0.2" />
                
                <line x1="10" y1="70" x2="30" y2="90" stroke="#FF7C4C" strokeWidth="1" opacity="0.2" />
                <line x1="30" y1="70" x2="50" y2="90" stroke="#FF7C4C" strokeWidth="1" opacity="0.2" />
                <line x1="50" y1="70" x2="70" y2="90" stroke="#FF7C4C" strokeWidth="1" opacity="0.2" />
                <line x1="70" y1="70" x2="90" y2="90" stroke="#FF7C4C" strokeWidth="1" opacity="0.2" />
              </pattern>
            </defs>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#running-pattern)" />
          </svg>
        </div>

        {/* Large geometric shapes */}
        <div className="absolute -left-20 -top-20 w-64 h-64 bg-blue-100/40 rounded-full"></div>
        <div className="absolute -right-20 bottom-1/4 w-56 h-56 bg-rose-100/40 rounded-full"></div>
        
        {/* Animated elements */}
        <motion.div 
          className="absolute top-1/4 right-1/4 w-12 h-12 border-4 border-blue-200/50 rounded-full"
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
          className="absolute bottom-1/3 left-1/4 w-8 h-8 bg-rose-200/40 rounded-full"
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
        
        {/* Diagonal lines */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <line x1="0" y1="0" x2="1000" y2="1000" stroke="#E31E24" strokeWidth="2" strokeDasharray="10,10" />
            <line x1="100" y1="0" x2="1100" y2="1000" stroke="#3B82F6" strokeWidth="2" strokeDasharray="10,10" />
            <line x1="200" y1="0" x2="1200" y2="1000" stroke="#FF7C4C" strokeWidth="2" strokeDasharray="10,10" />
          </svg>
        </div>
      </div>
      
      {/* Content remains the same */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6 md:gap-8 items-center mt-4 md:mt-0 relative z-10">
        {/* Left Content */}
        <motion.div 
          className="flex flex-col gap-4 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <h1 className="font-extrabold text-3xl md:text-4xl lg:text-5xl leading-tight">
              AN <span className="text-[#E31E24]">EXPERIENCE</span> BEYOND THE <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#E31E24] to-[#FF7C4C]">FINISH</span> LINE
            </h1>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <p className="text-slate-600 text-base md:text-lg max-w-2xl leading-relaxed">
              Welcome to a run that's more than just distance — it's a celebration of determination, energy, and community. Whether it's your first 5K or your next big milestone, every step brings you closer to your best self.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <p className="text-slate-800 text-base md:text-lg font-medium">
              This isn't just a race. It's your moment.
            </p>
          </motion.div>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-3"
            variants={itemVariants}
          >
            <motion.button 
              className="flex items-center justify-center gap-2 py-3 px-6 bg-gradient-to-r from-[#E31E24] to-[#FF7C4C] text-white rounded-full cursor-pointer text-base font-semibold transition-all duration-300 group hover:shadow-sm"
              onClick={goToEvents}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Races
              <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            
            <button 
              onClick={handleAbout}
              className="py-3 px-6 bg-transparent border-2 border-[#E31E24] text-[#E31E24] rounded-full cursor-pointer text-base font-semibold hover:bg-[#E31E24] hover:text-white transition-all duration-300"
            >
              Learn More
            </button>
          </motion.div>
          
          {/* Stats */}
          <motion.div 
            className="grid grid-cols-3 gap-4 mt-4"
            variants={containerVariants}
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="text-center p-3 bg-white/80 backdrop-blur-sm rounded-xl border border-slate-100"
                variants={statsVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div className="text-[#E31E24] flex justify-center mb-2">
                  {stat.icon}
                </div>
                <p className="text-xl md:text-2xl font-bold text-slate-800">{stat.value}</p>
                <p className="text-xs md:text-sm text-slate-600">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
        
        {/* Right Image */}
        <motion.div 
          className="relative mt-8 md:mt-0"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden border border-slate-200">
            <img 
              src="https://images.unsplash.com/photo-1581889470536-467bdbe30cd0?q=80&w=1864&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Runners celebrating at finish line" 
              className="w-full h-[300px] md:h-[350px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            
            {/* Floating badge */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg py-2 px-3 border border-slate-200">
              <p className="text-xs font-semibold text-[#E31E24]">Next Race: Aug 20</p>
            </div>
            
            {/* Image caption */}
            <div className="absolute bottom-4 left-4 text-white">
              <p className="text-lg font-bold">Mumbai Marathon 2024</p>
              <p className="text-sm">2,500+ participants</p>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#E31E24] rounded-full opacity-20 z-0"></div>
          <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#FF7C4C] rounded-full opacity-20 z-0"></div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <p className="text-xs text-slate-500 mb-2">Scroll to explore</p>
        <div className="w-5 h-8 border-2 border-slate-300 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-[#E31E24] rounded-full mt-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Main1;