import React from 'react';
import { motion } from 'framer-motion';
import Main from '../components/Main';
import BottomNav from '../components/BottomNav';

const Home = () => {
  const pageVariants = {
    initial: { opacity: 0 },
    in: { opacity: 1 },
    out: { opacity: 0 }
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.5
  };

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <Main />
      <BottomNav />
    </motion.div>
  );
};

export default Home;