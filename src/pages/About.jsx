import React, { useEffect, useRef } from 'react';
import { 
  HiUsers, 
  HiLocationMarker, 
  HiCalendar, 
  HiHeart, 
  HiGlobe,
  HiLightningBolt,
  HiSparkles,
  HiStar,
  HiFire,
  HiTrendingUp,
  HiEmojiHappy,
  HiArrowRight,
  HiPlay,
  HiOutlineChartBar,
  HiOutlineMap,
  HiOutlineUserGroup,
  HiOutlineEmojiHappy
} from 'react-icons/hi';
import { motion, useInView, useAnimation } from 'framer-motion';

const About = () => {
  const stats = [
    { icon: HiUsers, value: '50K+', label: 'Active Members', color: 'from-violet-500 to-fuchsia-500', bgColor: 'bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10' },
    { icon: HiLocationMarker, value: '25+', label: 'Cities Across India', color: 'from-amber-500 to-orange-500', bgColor: 'bg-gradient-to-r from-amber-500/10 to-orange-500/10' },
    { icon: HiCalendar, value: '200+', label: 'Events Organized', color: 'from-emerald-500 to-teal-500', bgColor: 'bg-gradient-to-r from-emerald-500/10 to-teal-500/10' },
    { icon: HiEmojiHappy, value: '98%', label: 'Satisfaction Rate', color: 'from-rose-500 to-pink-500', bgColor: 'bg-gradient-to-r from-rose-500/10 to-pink-500/10' },
  ];

  const teamMembers = [
    {
      name: 'Arjun Singh',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      bio: 'Former marathon champion with 10+ years in sports management'
    },
    {
      name: 'Priya Sharma',
      role: 'Event Director',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1288&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      bio: 'Expert in large-scale event planning and community engagement'
    },
    {
      name: 'Rahul Mehta',
      role: 'Technical Head',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      bio: 'Tech enthusiast creating seamless event experiences'
    },
    {
      name: 'Neha Patel',
      role: 'Community Manager',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1361&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      bio: 'Passionate about building running communities across India'
    }
  ];

  const values = [
    {
      icon: HiHeart,
      title: 'Passion for Running',
      description: 'We live and breathe running, and we\'re dedicated to sharing that passion with everyone.',
      color: 'text-rose-500'
    },
    {
      icon: HiGlobe,
      title: 'Inclusivity',
      description: 'We believe running is for everyone, regardless of age, experience level, or background.',
      color: 'text-emerald-500'
    },
    {
      icon: HiLightningBolt,
      title: 'Excellence',
      description: 'We strive for excellence in every event we organize and every interaction we have.',
      color: 'text-amber-500'
    },
    {
      icon: HiSparkles,
      title: 'Innovation',
      description: 'We continuously innovate to create unforgettable running experiences.',
      color: 'text-violet-500'
    }
  ];

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  // Custom hook for scroll-triggered animations
  const useScrollAnimation = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, threshold: 0.1 });
    const controls = useAnimation();
    
    useEffect(() => {
      if (isInView) {
        controls.start("visible");
      }
    }, [isInView, controls]);
    
    return { ref, controls };
  };

  const { ref: heroRef, controls: heroControls } = useScrollAnimation();
  const { ref: statsRef, controls: statsControls } = useScrollAnimation();
  const { ref: storyRef, controls: storyControls } = useScrollAnimation();
  const { ref: valuesRef, controls: valuesControls } = useScrollAnimation();
  const { ref: teamRef, controls: teamControls } = useScrollAnimation();
  const { ref: missionRef, controls: missionControls } = useScrollAnimation();
  const { ref: ctaRef, controls: ctaControls } = useScrollAnimation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50/70 text-gray-800 relative overflow-hidden pt-20">
      {/* Advanced background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-10% left-5% w-80 h-80 bg-violet-200/40 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        ></motion.div>
        <motion.div 
          className="absolute top-1/3 right-10% w-96 h-96 bg-amber-200/30 rounded-full blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4]
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        ></motion.div>
        <motion.div 
          className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-emerald-200/40 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 7, repeat: Infinity, delay: 2 }}
        ></motion.div>
        
        {/* Animated geometric shapes */}
        <motion.div 
          className="absolute top-20 left-20 w-12 h-12 bg-gradient-to-r from-violet-400/20 to-fuchsia-400/20 rounded-lg rotate-45"
          animate={{ 
            y: [0, -30, 0],
            rotate: [45, 90, 45]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        ></motion.div>
        <motion.div 
          className="absolute top-40 right-32 w-16 h-16 bg-gradient-to-r from-amber-400/20 to-orange-400/20 rounded-full"
          animate={{ 
            y: [0, 20, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
        ></motion.div>
        <motion.div 
          className="absolute bottom-32 left-1/4 w-10 h-10 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rotate-12"
          animate={{ 
            y: [0, -15, 0],
            rotate: [12, 24, 12]
          }}
          transition={{ duration: 7, repeat: Infinity, delay: 0.5 }}
        ></motion.div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section - Enhanced with more content */}
        <motion.div 
          ref={heroRef}
          initial="hidden"
          animate={heroControls}
          variants={staggerContainer}
          className="mb-24 relative"
        >
          <div className="absolute -top-10 -left-8 w-72 h-72 bg-gradient-to-r from-violet-500/5 to-fuchsia-500/5 rounded-full blur-xl"></div>
          
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
            <div className="lg:w-1/2">
              <motion.h1 
                variants={fadeIn}
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              >
                We Are <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">RunIndia</span>
              </motion.h1>
              <motion.p 
                variants={fadeIn}
                className="text-lg text-gray-600 mb-8 max-w-lg"
              >
                Transforming India's running culture through exceptional events that inspire, challenge, and unite runners of all levels.
              </motion.p>
              
              <motion.div 
                variants={fadeIn}
                className="flex gap-4 mb-10"
              >
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-6 py-3 rounded-full font-medium flex items-center shadow-lg shadow-violet-500/30"
                >
                  Our Events
                  <HiArrowRight className="ml-2" />
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white/80 border border-gray-200 text-gray-700 px-6 py-3 rounded-full font-medium flex items-center shadow-lg shadow-gray-400/10 backdrop-blur-sm"
                >
                  <HiPlay className="mr-2 text-violet-500" />
                  Watch Video
                </motion.button>
              </motion.div>
              
              <motion.div 
                variants={fadeIn}
                className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-100 shadow-md"
              >
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <HiTrendingUp className="text-emerald-500 mr-2" />
                  Why Run With Us?
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-violet-500 rounded-full mr-3"></div>
                    <span>Scenic routes across India's most beautiful locations</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-amber-500 rounded-full mr-3"></div>
                    <span>Professional event organization with safety as priority</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                    <span>Inclusive community for all fitness levels</span>
                  </li>
                </ul>
              </motion.div>
            </div>
            
            <motion.div 
              variants={fadeIn}
              className="lg:w-1/2 relative"
            >
              <div className="absolute -top-6 -right-6 w-full h-full bg-gradient-to-br from-amber-400/10 to-orange-400/10 rounded-3xl -z-10"></div>
              <div className="absolute -bottom-6 -left-6 w-full h-full bg-gradient-to-tr from-emerald-400/10 to-teal-400/10 rounded-3xl -z-10"></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden h-60">
                  <img 
                    src="https://images.unsplash.com/photo-1556817411-31ae72fa3ea0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Running Group" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-60 mt-8">
                  <img 
                    src="https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Running Event" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-60">
                  <img 
                    src="https://www.highlycontroversialsports.com/uploads/8/2/0/9/82095510/dsc-8765_orig.jpg" 
                    alt="Running Community" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-60 mt-8">
                  <img 
                    src="https://images.unsplash.com/photo-1525680996651-0222228be6f0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Marathon" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats Section - Enhanced with more visual elements */}
        <motion.div 
          ref={statsRef}
          initial="hidden"
          animate={statsControls}
          variants={staggerContainer}
          className="mb-24 relative"
        >
          <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 w-72 h-72 bg-gradient-to-r from-violet-500/5 to-fuchsia-500/5 rounded-full blur-2xl"></div>
          
          <motion.h2 
            variants={fadeIn}
            className="text-3xl font-bold mb-16 text-center"
          >
            Our Impact in Numbers
          </motion.h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                variants={fadeIn}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-lg transform -rotate-3"></div>
                <div className="relative bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-gray-100 shadow-md h-full flex flex-col items-center text-center">
                  <div className={`flex justify-center items-center w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-r ${stat.color} shadow-lg`}>
                    <stat.icon className="w-9 h-9 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-800 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
          
        
        </motion.div>

        {/* Our Story Section - Zigzag Layout */}
        <motion.div 
          ref={storyRef}
          initial="hidden"
          animate={storyControls}
          variants={staggerContainer}
          className="mb-24"
        >
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <motion.div 
              variants={fadeIn}
              className="md:w-1/2 relative"
            >
              <div className="absolute -top-4 -left-4 w-full h-full bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 rounded-3xl -z-10"></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden h-60">
                  <img 
                    src="https://images.unsplash.com/photo-1541531455306-a1008c85edd9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Running Event" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-60 mt-8">
                  <img 
                    src="https://images.unsplash.com/photo-1571008887538-b36bb32f4571?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Running Community" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-60">
                  <img 
                    src="https://images.unsplash.com/photo-1599058917765-a780eda07a3e?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Marathon" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-60 mt-8">
                  <img 
                    src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Running Group" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              variants={fadeIn}
              className="md:w-1/2"
            >
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">Our Journey</span>
                <HiFire className="text-amber-500" />
              </h2>
              <p className="text-gray-600 mb-4">
                RunIndia was born in 2015 from a simple idea: to make running events more accessible, enjoyable, 
                and professionally organized across India. What started as a small community of running enthusiasts 
                has grown into one of India's premier running event organizers.
              </p>
              <p className="text-gray-600 mb-4">
                Our founders, passionate runners themselves, noticed a gap in the market for well-organized, 
                scenic, and inclusive running events that catered to all levels - from beginners to elite athletes.
              </p>
              <p className="text-gray-600">
                Today, we pride ourselves on creating events that not only challenge runners but also showcase 
                the incredible diversity and beauty of India's landscapes, from coastal roads to mountain trails.
              </p>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-full font-medium flex items-center shadow-lg shadow-amber-500/30"
              >
                Read Our Full Story
                <HiArrowRight className="ml-2" />
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* Our Values Section - Hexagonal Design */}
        <motion.div 
          ref={valuesRef}
          initial="hidden"
          animate={valuesControls}
          variants={staggerContainer}
          className="mb-24"
        >
          <motion.h2 
            variants={fadeIn}
            className="text-3xl font-bold mb-16 text-center"
          >
            Our Core Values
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div 
                key={index} 
                variants={fadeIn}
                whileHover={{ y: -10, rotate: 0 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg transform -rotate-3 opacity-70 group-hover:rotate-0 transition-transform duration-300"></div>
                <div className="relative bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-gray-100 shadow-md h-full flex flex-col items-center text-center group-hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-white shadow-md mb-5 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className={`w-8 h-8 ${value.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section - Card Design */}
        <motion.div 
          ref={teamRef}
          initial="hidden"
          animate={teamControls}
          variants={staggerContainer}
          className="mb-24"
        >
          <motion.h2 
            variants={fadeIn}
            className="text-3xl font-bold mb-16 text-center"
          >
            The Minds Behind RunIndia
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div 
                key={index} 
                variants={fadeIn}
                whileHover={{ y: -8 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-lg transform -rotate-2 opacity-70 group-hover:rotate-0 transition-transform duration-300"></div>
                <div className="relative bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-gray-100 shadow-md group-hover:shadow-lg transition-all duration-300 text-center">
                  <div className="relative mb-5">
                    <div className="w-32 h-32 mx-auto rounded-2xl overflow-hidden border-4 border-white shadow-lg group-hover:border-violet-200 transition-colors duration-300">
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                      <HiStar className="inline w-3 h-3 mr-1" />
                      {index === 0 ? 'Founder' : 'Expert'}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-1 text-gray-800">{member.name}</h3>
                  <div className="text-violet-500 mb-3">{member.role}</div>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                  
                  <div className="flex justify-center mt-5">
                    <div className="flex gap-3">
                      <div className="w-2 h-2 bg-violet-400 rounded-full"></div>
                      <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Mission Section - Completely redesigned with unique color scheme */}
        <motion.div 
          ref={missionRef}
          initial="hidden"
          animate={missionControls}
          variants={fadeIn}
          className="relative mb-24"
        >
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/2">
              <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white rounded-3xl p-8 md:p-12 shadow-xl overflow-hidden relative">
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-indigo-500/20 rounded-full"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                      <HiTrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold">Our Mission</h2>
                  </div>
                  
                  <p className="text-lg text-white/90 mb-8 leading-relaxed">
                    To inspire and enable people across India to discover the joy of running, 
                    foster communities of health and wellness, and showcase the incredible diversity 
                    of our country through world-class running events that challenge, delight, and unite participants.
                  </p>
                  
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-indigo-700 hover:bg-gray-100 px-6 py-3 rounded-full font-bold transition-all shadow-lg flex items-center"
                  >
                    Join Our Community
                    <HiArrowRight className="ml-2" />
                  </motion.button>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="bg-gradient-to-br from-amber-500 to-orange-500 text-white rounded-3xl p-8 md:p-12 shadow-xl overflow-hidden relative h-full">
                <div className="absolute -top-16 -left-16 w-48 h-48 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-amber-400/20 rounded-full"></div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-6">Our Impact</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 shadow-sm">
                      <div className="text-2xl font-bold">50+</div>
                      <div className="text-sm opacity-90">Communities Built</div>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 shadow-sm">
                      <div className="text-2xl font-bold">1.2M+</div>
                      <div className="text-sm opacity-90">KM Run Collectively</div>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 shadow-sm">
                      <div className="text-2xl font-bold">₹5.8Cr+</div>
                      <div className="text-sm opacity-90">Raised for Charity</div>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 shadow-sm">
                      <div className="text-2xl font-bold">12+</div>
                      <div className="text-sm opacity-90">States Covered</div>
                    </div>
                  </div>
                  
                  <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
                        <HiStar className="w-5 h-5 text-amber-300" />
                      </div>
                      <div>
                        <div className="font-semibold">Award Winning</div>
                        <div className="text-sm opacity-80">Best Running Community 2023</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action - Completely redesigned with unique color scheme */}
        <motion.div 
          ref={ctaRef}
          initial="hidden"
          animate={ctaControls}
          variants={fadeIn}
          className="text-center relative"
        >
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-3xl p-10 md:p-16 shadow-xl overflow-hidden relative">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full"></div>
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-emerald-400/20 rounded-full"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-6">Ready to Run With Us?</h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
                Whether you're a seasoned marathoner or taking your first steps, we have an event for you. 
                Join thousands of runners across India and be part of our story.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5 shadow-md">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <HiOutlineUserGroup className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">Join Community</h3>
                  <p className="text-sm opacity-80">Connect with fellow runners</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5 shadow-md">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <HiOutlineMap className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">Find Events</h3>
                  <p className="text-sm opacity-80">Discover runs in your city</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5 shadow-md">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <HiOutlineEmojiHappy className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">Get Prepared</h3>
                  <p className="text-sm opacity-80">Training tips and resources</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-emerald-700 hover:bg-gray-100 px-8 py-3 rounded-full font-bold transition-all shadow-lg flex items-center justify-center"
                >
                  Explore Events
                  <HiArrowRight className="ml-2" />
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-full font-bold transition-all shadow-lg"
                >
                  Contact Us
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .bg-grid-pattern {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(148 163 184 / 0.05)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e");
        }
        
        .bg-dots-pattern {
          background-image: radial-gradient(rgba(139, 92, 246, 0.2) 1px, transparent 1px);
          background-size: 20px 20px;
        }
      `}</style>
    </div>
  );
};

export default About;