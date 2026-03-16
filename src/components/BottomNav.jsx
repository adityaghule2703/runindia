import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  HiHome, 
  HiCalendar, 
  HiStar, 
  HiInformationCircle, 
  HiPhone
} from 'react-icons/hi';
import { FaMedal, FaChartLine } from 'react-icons/fa';

const BottomNav = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: HiHome, label: "Home" },
    { path: "/events", icon: HiCalendar, label: "Events" },
    { path: "/results", icon: FaChartLine, label: "Results" },
    { path: "/ranking", icon: FaMedal, label: "Ranking" },
    { path: "/about", icon: HiInformationCircle, label: "About" },
    { path: "/contact", icon: HiPhone, label: "Contact" },
  ];

  return (
    <motion.div 
      className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="flex justify-around items-center py-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="flex flex-col items-center text-xs flex-1"
            >
              {/* Icon */}
              <motion.div
                className={`p-2 rounded-lg ${isActive ? 'bg-orange-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="text-xl" />
              </motion.div>
              
              {/* Label */}
              <span className={`mt-1 text-[10px] ${isActive ? 'text-orange-600 font-medium' : 'text-gray-600'}`}>
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </motion.div>
  );
};

export default BottomNav;