import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaQuoteLeft, FaArrowRight, FaArrowLeft, FaRegHeart, FaRunning } from 'react-icons/fa';

const Reviews = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'carousel'

  const reviews = [
    {
      id: 1,
      name: 'Ankit Sharma',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      review: 'One of the best marathon platforms! Very smooth and professional.',
      stars: 5,
      location: 'Mumbai',
      event: 'Sunset Marathon 2024',
      distance: '42KM'
    },
    {
      id: 2,
      name: 'Riya Patel',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1288&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      review: 'Great user experience and seamless registration process!',
      stars: 4,
      location: 'Delhi',
      event: 'City Night Run',
      distance: '21KM'
    },
    {
      id: 3,
      name: 'Rahul Mehta',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      review: 'Highly recommend Run India for all fitness lovers!',
      stars: 5,
      location: 'Bangalore',
      event: 'Heritage Run',
      distance: '10KM'
    },
    {
      id: 4,
      name: 'Sneha Iyer',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      review: 'User-friendly platform and great event management!',
      stars: 4,
      location: 'Chennai',
      event: 'Coastal Challenge',
      distance: '15KM'
    },
    {
      id: 5,
      name: 'Aditya Ghule',
      image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      review: 'It was a great experience with excellent support throughout.',
      stars: 4,
      location: 'Pune',
      event: 'Mountain Trail',
      distance: '25KM'
    },
    {
      id: 6,
      name: 'Pranav Hiray',
      image: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=1299&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      review: 'The race was really inspiring and well-organized.',
      stars: 5,
      location: 'Hyderabad',
      event: 'Sunrise 10K',
      distance: '10KM'
    },
    // {
    //   id: 7,
    //   name: 'Omkar Patil',
    //   image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    //   review: 'One of the best marathon and race experiences in my life.',
    //   stars: 5,
    //   location: 'Goa',
    //   event: 'Beach Marathon',
    //   distance: '42KM'
    // },
    // {
    //   id: 8,
    //   name: 'Pranjal Ghuge',
    //   image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    //   review: 'Highly recommend for your first race experience.',
    //   stars: 4,
    //   location: 'Jaipur',
    //   event: 'Heritage Run',
    //   distance: '21KM'
    // }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (viewMode === 'carousel') {
        setActiveIndex((prev) => (prev + 1) % reviews.length);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [viewMode, reviews.length]);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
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

  const carouselVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
      transition: {
        duration: 0.5,
        ease: "easeIn"
      }
    })
  };

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden px-4 md:px-8">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#E31E24] opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FF7C4C] opacity-5 rounded-full translate-x-1/3 translate-y-1/3"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 bg-[#E31E24] bg-opacity-20 px-4 py-2 rounded-full mb-4">
            <FaRegHeart className="text-[#E31E24]" />
            <span className="text-sm font-semibold text-[#E31E24]">RUNNER TESTIMONIALS</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Stories from the <span className="text-[#E31E24]">Finish Line</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Hear from athletes who have experienced our events firsthand and achieved their personal bests with us.
          </p>
        </motion.div>

        

        {viewMode === 'grid' ? (
          /* Grid View */
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                variants={itemVariants}
                className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden">
                      <img
                        src={review.image}
                        alt={review.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{review.name}</h4>
                      <p className="text-sm text-gray-500">{review.location}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 text-[#E31E24]">
                    {Array.from({ length: 5 }, (_, i) => (
                      <FaStar
                        key={i}
                        className={i < Math.floor(review.stars) ? 'text-[#E31E24]' : 'text-gray-300'}
                        size={14}
                      />
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <FaQuoteLeft className="text-[#E31E24] text-lg mb-2" />
                  <p className="text-gray-700 text-sm italic">"{review.review}"</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <FaRunning className="text-[#E31E24]" />
                    <span>{review.event}</span>
                  </div>
                  <span className="text-xs font-semibold bg-[#E31E24] bg-opacity-10 text-[#E31E24] px-2 py-1 rounded-full">
                    {review.distance}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          /* Carousel View */
          <div className="relative h-[400px] mb-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                custom={1}
                variants={carouselVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 flex justify-center"
              >
                <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-4xl w-full border border-gray-100">
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="flex flex-col items-center">
                      <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-[#E31E24] mb-4">
                        <img
                          src={reviews[activeIndex].image}
                          alt={reviews[activeIndex].name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="text-center">
                        <h4 className="font-semibold text-gray-800">{reviews[activeIndex].name}</h4>
                        <p className="text-sm text-gray-500">{reviews[activeIndex].location}</p>
                        <div className="flex gap-1 justify-center mt-2 text-[#E31E24]">
                          {Array.from({ length: 5 }, (_, i) => (
                            <FaStar
                              key={i}
                              className={i < Math.floor(reviews[activeIndex].stars) ? 'text-[#E31E24]' : 'text-gray-300'}
                              size={14}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <FaQuoteLeft className="text-2xl text-[#E31E24] mb-4" />
                      <p className="text-gray-700 text-lg italic mb-6 leading-relaxed">
                        "{reviews[activeIndex].review}"
                      </p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <FaRunning className="text-[#E31E24]" />
                          <span>{reviews[activeIndex].event}</span>
                        </div>
                        <span className="h-4 w-px bg-gray-300"></span>
                        <span className="font-semibold text-[#E31E24]">{reviews[activeIndex].distance}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation arrows */}
            <button 
              onClick={prevReview}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white shadow-lg rounded-full text-[#E31E24] hover:bg-[#E31E24] hover:text-white transition-colors z-20"
            >
              <FaArrowLeft />
            </button>
            
            <button 
              onClick={nextReview}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white shadow-lg rounded-full text-[#E31E24] hover:bg-[#E31E24] hover:text-white transition-colors z-20"
            >
              <FaArrowRight />
            </button>

            {/* Pagination dots */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${activeIndex === index ? 'bg-[#E31E24] w-6' : 'bg-gray-300'}`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Stats section */}
        <motion.div 
          className="bg-gradient-to-r from-[#E31E24] to-[#FF7C4C] rounded-3xl p-8 md:p-12 text-white text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-6">Join Our Community of Runners</h3>
          <p className="text-white text-opacity-90 mb-8 max-w-2xl mx-auto">
            Be part of the growing community of athletes who trust us for their running journey. 
            Share your experience and inspire others!
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { value: '4.9/5', label: 'Average Rating' },
              { value: '2K+', label: 'Reviews' },
              { value: '98%', label: 'Recommend Us' },
              { value: '50+', label: 'Cities' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</p>
                <p className="text-sm text-white text-opacity-80">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;