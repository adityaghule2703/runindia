import axios from 'axios'
import React, { useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import { motion } from 'framer-motion'
import { 
  HiLocationMarker, 
  HiPhone, 
  HiMail, 
  HiClock,
  HiPaperAirplane,
  HiUser,
  HiOutlineMail,
  HiOutlineDocumentText
} from 'react-icons/hi'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const response = await axios.post('http://localhost:8080/contact', formData)
      if (response.status === 200 || response.status === 201) {
        toast.success("Message sent successfully!")
        setFormData({ name: '', email: '', subject: '', message: '' })
      }
    } catch (error) {
      console.error('Error sending contact form:', error)
      toast.error("Failed to send message. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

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

  return (
    <>
      <ToastContainer />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-yellow-100 to-orange-50/70 text-gray-800 relative overflow-hidden pt-20 font-['Poppins']">
        {/* Enhanced SVG Background */}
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
          
          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header Section */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.h1 
              variants={fadeIn}
              className="text-4xl md:text-5xl font-bold mb-4 text-slate-800"
            >
              Contact Us
            </motion.h1>
            <motion.p 
              variants={fadeIn}
              className="text-lg text-slate-600 max-w-2xl mx-auto"
            >
              Have questions about our events or want to partner with us? 
              We'd love to hear from you.
            </motion.p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Contact Information */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="lg:w-2/5"
            >
              <motion.div 
                variants={fadeIn}
                className="bg-white/90 backdrop-blur-sm rounded-xl p-8 border border-slate-100 shadow-sm h-full"
              >
                <h3 className="text-xl font-semibold mb-6 text-slate-800">Get in touch</h3>
                
                <div className="space-y-5">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                        <HiLocationMarker className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-medium text-slate-800">Address</h4>
                      <p className="text-slate-600 text-sm mt-1">2nd Floor, Kaveri Sankul, Wakilwadi Corner, Ashok Stambh, Nashik, Maharashtra 422001</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                        <HiPhone className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-medium text-slate-800">Phone</h4>
                      <p className="text-slate-600 text-sm mt-1">+91 7447444874</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                        <HiMail className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-medium text-slate-800">Email</h4>
                      <p className="text-slate-600 text-sm mt-1">info@runindia.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                        <HiClock className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-medium text-slate-800">Working Hours</h4>
                      <p className="text-slate-600 text-sm mt-1">Monday-Friday: 9AM - 5PM</p>
                      <p className="text-slate-600 text-sm">Saturday: 10AM - 2PM</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 rounded-xl overflow-hidden shadow-sm">
                  <iframe
                    title="RunIndia Headquarters"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.049915949718!2d73.78330697468793!3d20.006419622106883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb12b03b2167%3A0xa2f4b4babd01a24c!2sSoftCrowd%20Technologies!5e0!3m2!1sen!2sin!4v1749876506782!5m2!1sen!2sin"
                    width="100%"
                    height="200"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-xl"
                  ></iframe>
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="lg:w-3/5"
            >
              <motion.div 
                variants={fadeIn}
                className="bg-white/90 backdrop-blur-sm rounded-xl p-8 border border-slate-100 shadow-sm"
              >
                <h2 className="text-xl font-semibold mb-6 text-slate-800">Send us a message</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <HiUser className="h-5 w-5 text-slate-400" />
                      </div>
                      <input
                        type="text"
                        name="name"
                        onChange={handleChange}
                        value={formData.name}
                        placeholder="Your Name"
                        className="pl-10 w-full border p-3 rounded-lg border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50/50"
                        required
                      />
                    </div>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <HiOutlineMail className="h-5 w-5 text-slate-400" />
                      </div>
                      <input
                        type="email"
                        name="email"
                        onChange={handleChange}
                        value={formData.email}
                        placeholder="Your Email"
                        className="pl-10 w-full border p-3 rounded-lg border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50/50"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <HiOutlineDocumentText className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      name="subject"
                      onChange={handleChange}
                      value={formData.subject}
                      placeholder="Subject"
                      className="pl-10 w-full border p-3 rounded-lg border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50/50"
                      required
                    />
                  </div>
                  
                  <div>
                    <textarea
                      name="message"
                      onChange={handleChange}
                      value={formData.message}
                      placeholder="Your Message"
                      rows="5"
                      className="w-full border p-3 rounded-lg border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50/50"
                      required
                    ></textarea>
                  </div>
                  
                  <motion.button 
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center shadow-sm"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Sending...
                      </div>
                    ) : (
                      <>
                        Send Message
                        <HiPaperAirplane className="ml-2" />
                      </>
                    )}
                  </motion.button>
                </form>
              </motion.div>
              
              {/* Additional Info Section */}
              <motion.div 
                variants={fadeIn}
                className="mt-8 bg-blue-50/50 rounded-xl p-6 border border-blue-100"
              >
                <h3 className="font-medium text-slate-800 mb-4">Other ways to connect</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mx-auto mb-3">
                      <HiUser className="h-6 w-6" />
                    </div>
                    <h4 className="font-medium text-sm text-slate-800 mb-1">Volunteer</h4>
                    <p className="text-xs text-slate-600">Join our volunteer team</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mx-auto mb-3">
                      <HiLocationMarker className="h-6 w-6" />
                    </div>
                    <h4 className="font-medium text-sm text-slate-800 mb-1">Partnerships</h4>
                    <p className="text-xs text-slate-600">Sponsor our events</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mx-auto mb-3">
                      <HiMail className="h-6 w-6" />
                    </div>
                    <h4 className="font-medium text-sm text-slate-800 mb-1">Media</h4>
                    <p className="text-xs text-slate-600">Press inquiries</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <style jsx>{`
          .bg-grid-pattern {
            background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(148 163 184 / 0.03)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e");
          }
        `}</style>
      </div>
    </>
  )
}

export default Contact