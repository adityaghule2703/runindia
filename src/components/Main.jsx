import React from 'react';
import { motion } from 'framer-motion';
import Main1 from './Main1';
import Main2 from './Main2';
import Main3 from './Main3';
import Reviews from './Reviews';
import TopThree from './TopThree';

const Main = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <motion.div
      className="pt-18 md:pt-18 pb-16 md:pb-0"  // increased padding for mobile
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Main1 />
      <Main2 />
      <Main3 />
      <TopThree />
      <Reviews />
    </motion.div>
  );
};

export default Main;
