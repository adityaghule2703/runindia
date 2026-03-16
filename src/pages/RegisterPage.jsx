import React, { useState } from 'react';
import { 
  HiArrowLeft, 
  HiUser, 
  HiMail, 
  HiPhone, 
  HiIdentification, 
  HiShieldCheck, 
  HiCreditCard,
  HiCheckCircle,
  HiLocationMarker,
  HiCalendar,
  HiClock,
  HiUsers,
  HiTicket,
  HiExclamation
} from 'react-icons/hi';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

const RegisterPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const event = location.state?.event;
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    emergencyContact: '',
    bloodGroup: '',
    tShirtSize: 'M',
    experience: 'intermediate',
    agreeTerms: false,
    address: '',
    city: '',
    pincode: '',
    gender: '',
    dateOfBirth: '',
    runningClub: ''
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1500);
  };

  const nextStep = () => {
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full">
          <HiExclamation className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Event Selected</h2>
          <p className="text-gray-600 mb-6">Please select an event to register for.</p>
          <button 
            onClick={() => navigate('/events')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg w-full transition-colors shadow-md"
          >
            Back to Events
          </button>
        </div>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full"
        >
          <HiCheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Registration Successful!</h2>
          <p className="text-gray-600 mb-6 text-center">
            You've successfully registered for <span className="font-semibold">{event.title}</span>. 
            We've sent a confirmation email with all the details.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <h3 className="font-semibold mb-2">What's Next?</h3>
            <ul className="text-sm space-y-1 text-gray-600">
              <li>• Check your email for confirmation</li>
              <li>• Download the event information pack</li>
              <li>• Join our participants Facebook group</li>
              <li>• Start your training plan</li>
            </ul>
          </div>
          <button 
            onClick={() => navigate('/events')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg w-full transition-colors shadow-md"
          >
            Back to Events
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm py-4">
        <div className="container mx-auto px-4 flex items-center">
          <button 
            onClick={() => navigate('/events')}
            className="flex items-center text-blue-600 font-medium mr-6 hover:text-blue-800 transition-colors"
          >
            <HiArrowLeft className="mr-1" />
            Back to Events
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Event Registration</h1>
        </div>
      </div>

      {/* Event Banner - Fixed Image Container */}
      <div className="w-full h-64 overflow-hidden relative">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent flex items-end p-6">
          <h2 className="text-3xl font-bold text-white">{event.title}</h2>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Event Summary */}
          <div className="lg:w-1/3">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-lg p-6 sticky top-6"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-4">{event.title}</h2>
              <div className="space-y-4 text-gray-600 mb-6">
                <div className="flex items-center">
                  <HiLocationMarker className="text-blue-500 mr-2" />
                  {event.location}
                </div>
                <div className="flex items-center">
                  <HiCalendar className="text-amber-500 mr-2" />
                  {new Date(event.date).toLocaleDateString('en-IN', { 
                    weekday: 'long', 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                  })}
                </div>
                <div className="flex items-center">
                  <HiClock className="text-emerald-500 mr-2" />
                  {event.time} • {event.distance}
                </div>
                <div className="flex items-center">
                  <HiUsers className="text-cyan-500 mr-2" />
                  {event.participants}
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold">Registration Fee</span>
                  <span className="text-xl font-bold text-blue-600">{event.price}</span>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg mb-4">
                  <h3 className="font-semibold text-blue-800 mb-2">What's Included</h3>
                  <ul className="text-sm space-y-1 text-blue-700 flex gap-10">
                    <div>
                      <li>• Official race bib</li>
                    <li>• Event T-shirt</li>
                    <li>• Finisher medal</li>
                    </div>
                    <div>
                      <li>• Timing certificate</li>
                    <li>• Refreshments</li>
                    <li>• Medical support</li>
                    </div>
                  </ul>
                </div>

                <div className="bg-amber-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-amber-800 mb-2">Important Notes</h3>
                  <ul className="text-sm space-y-1 text-amber-700">
                    <li>• Registration closes on {new Date(event.registrationDeadline).toLocaleDateString('en-IN')}</li>
                    <li>• No refunds after registration</li>
                    <li>• Bib collection one day before event</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Registration Form */}
          <div className="lg:w-2/3">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              {/* Form Navigation Tabs */}
              <div className="flex mb-8 border-b">
                <button
                  onClick={() => setCurrentStep(1)}
                  className={`px-4 py-2 font-medium ${currentStep === 1 ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
                >
                  Personal Info
                </button>
                <button
                  onClick={() => setCurrentStep(2)}
                  className={`px-4 py-2 font-medium ${currentStep === 2 ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
                >
                  Additional Details
                </button>
                <button
                  onClick={() => setCurrentStep(3)}
                  className={`px-4 py-2 font-medium ${currentStep === 3 ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
                >
                  Event Details
                </button>
                <button
                  onClick={() => setCurrentStep(4)}
                  className={`px-4 py-2 font-medium ${currentStep === 4 ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
                >
                  Payment
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Personal Information</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                        <div className="relative">
                          <HiUser className="absolute left-3 top-3 text-gray-400" />
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            required
                            className="pl-10 w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Enter your full name"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                        <div className="relative">
                          <HiMail className="absolute left-3 top-3 text-gray-400" />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="pl-10 w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="your.email@example.com"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                        <div className="relative">
                          <HiPhone className="absolute left-3 top-3 text-gray-400" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            required
                            className="pl-10 w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="+91 1234567890"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                        <select
                          name="gender"
                          value={formData.gender}
                          onChange={handleInputChange}
                          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                          <option value="prefer-not-to-say">Prefer not to say</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                        <input
                          type="date"
                          name="dateOfBirth"
                          value={formData.dateOfBirth}
                          onChange={handleInputChange}
                          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Blood Group</label>
                        <select
                          name="bloodGroup"
                          value={formData.bloodGroup}
                          onChange={handleInputChange}
                          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select blood group</option>
                          <option value="A+">A+</option>
                          <option value="A-">A-</option>
                          <option value="B+">B+</option>
                          <option value="B-">B-</option>
                          <option value="AB+">AB+</option>
                          <option value="AB-">AB-</option>
                          <option value="O+">O+</option>
                          <option value="O-">O-</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={nextStep}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-md"
                      >
                        Next: Additional Details
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Additional Details */}
                {currentStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Additional Details</h2>
                    
                    <div className="space-y-6 mb-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Contact *</label>
                        <div className="relative">
                          <HiIdentification className="absolute left-3 top-3 text-gray-400" />
                          <input
                            type="text"
                            name="emergencyContact"
                            value={formData.emergencyContact}
                            onChange={handleInputChange}
                            required
                            className="pl-10 w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Name and phone number"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Street address"
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                          <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="City"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Pincode</label>
                          <input
                            type="text"
                            name="pincode"
                            value={formData.pincode}
                            onChange={handleInputChange}
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Pincode"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Running Club (if any)</label>
                        <input
                          type="text"
                          name="runningClub"
                          value={formData.runningClub}
                          onChange={handleInputChange}
                          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Club name"
                        />
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={nextStep}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-md"
                      >
                        Next: Event Details
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Event Details */}
                {currentStep === 3 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Event Details</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">T-Shirt Size *</label>
                        <select
                          name="tShirtSize"
                          value={formData.tShirtSize}
                          onChange={handleInputChange}
                          required
                          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="XS">XS</option>
                          <option value="S">S</option>
                          <option value="M">M</option>
                          <option value="L">L</option>
                          <option value="XL">XL</option>
                          <option value="XXL">XXL</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Running Experience *</label>
                        <select
                          name="experience"
                          value={formData.experience}
                          onChange={handleInputChange}
                          required
                          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="beginner">Beginner (First race)</option>
                          <option value="intermediate">Intermediate (1-5 races)</option>
                          <option value="advanced">Advanced (5+ races)</option>
                          <option value="elite">Elite/Competitive</option>
                        </select>
                      </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg mb-6">
                      <h3 className="font-semibold text-blue-800 mb-2">Medical Disclaimer</h3>
                      <p className="text-sm text-blue-700">
                        I confirm that I am medically fit to participate in this event and understand the risks involved. 
                        I will not hold the organizers responsible for any injuries or accidents during the event.
                      </p>
                    </div>

                    <div className="flex items-start mb-6">
                      <input
                        type="checkbox"
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleInputChange}
                        required
                        className="mt-1 mr-3 w-5 h-5"
                      />
                      <label className="text-sm text-gray-700">
                        I agree to the terms and conditions and confirm that I have read and understood the medical disclaimer.
                      </label>
                    </div>

                    <div className="flex justify-between">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={nextStep}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-md"
                      >
                        Next: Payment
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Payment */}
                {currentStep === 4 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Payment Information</h2>
                    
                    <div className="bg-gray-50 p-6 rounded-lg mb-6">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-semibold">Total Amount</span>
                        <span className="text-2xl font-bold text-blue-600">{event.price}</span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="border rounded-lg p-4 cursor-pointer hover:border-blue-500 transition-colors">
                          <div className="flex items-center">
                            <input type="radio" name="paymentMethod" value="card" defaultChecked className="mr-2" />
                            <span className="font-medium">Credit/Debit Card</span>
                          </div>
                          <div className="mt-2 text-sm text-gray-600">
                            <div>Visa, Mastercard, RuPay</div>
                            <div className="flex mt-2">
                              <div className="w-10 h-6 bg-blue-200 rounded mr-2"></div>
                              <div className="w-10 h-6 bg-red-200 rounded mr-2"></div>
                              <div className="w-10 h-6 bg-yellow-200 rounded"></div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="border rounded-lg p-4 cursor-pointer hover:border-blue-500 transition-colors">
                          <div className="flex items-center">
                            <input type="radio" name="paymentMethod" value="upi" className="mr-2" />
                            <span className="font-medium">UPI</span>
                          </div>
                          <div className="mt-2 text-sm text-gray-600">
                            <div>Google Pay, PhonePe, Paytm</div>
                            <div className="flex mt-2">
                              <div className="w-10 h-6 bg-green-100 rounded mr-2"></div>
                              <div className="w-10 h-6 bg-blue-100 rounded mr-2"></div>
                              <div className="w-10 h-6 bg-blue-200 rounded"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                          <input
                            type="text"
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="1234 5678 9012 3456"
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                            <input
                              type="text"
                              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="MM/YY"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                            <input
                              type="text"
                              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="123"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                          <input
                            type="text"
                            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="John Doe"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold flex items-center shadow-md transition-colors"
                      >
                        <HiCreditCard className="mr-2" />
                        Pay Now & Register
                      </button>
                    </div>
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;