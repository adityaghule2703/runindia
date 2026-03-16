import React, { useState } from 'react';
import { 
  HiTicket, 
  HiUser, 
  HiCheck, 
  HiX,
  HiArrowLeft,
  HiCreditCard,
  HiStar,
  HiLocationMarker,
  HiCalendar
} from 'react-icons/hi';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';

const Bookings = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const event = location.state?.event;
  
  const [ticketCount, setTicketCount] = useState(1);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookingStep, setBookingStep] = useState(1); // 1: Ticket selection, 2: Seat selection, 3: Confirmation
  
  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 pt-20 md:pt-24">
        <div className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50">
          <HiTicket className="w-16 h-16 text-indigo-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Event Selected</h2>
          <p className="text-gray-600 mb-4">Please select an event to book tickets</p>
          <button 
            onClick={() => navigate('/events')}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium shadow-md hover:shadow-lg transition-all"
          >
            Browse Events
          </button>
        </div>
      </div>
    );
  }

  const handleTicketCountChange = (count) => {
    if (count > 0 && count <= 9) {
      setTicketCount(count);
    }
  };

  const handleSeatSelect = (seat) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat));
    } else if (selectedSeats.length < ticketCount) {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const totalPrice = parseInt(event.price.replace('₹', '')) * ticketCount;

  // Generate seat layout (circular arrangement similar to BookMyShow)
  const generateSeatLayout = () => {
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
    const seatsPerRow = 10;
    const totalSeats = rows.length * seatsPerRow;
    
    return (
      <div className="w-full max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto mb-2"></div>
          <p className="text-sm text-gray-600 font-medium">Screen</p>
        </div>
        
        <div className="grid grid-cols-10 gap-2 mb-8">
          {rows.map((row, rowIndex) => (
            <React.Fragment key={row}>
              {Array.from({ length: seatsPerRow }, (_, seatNum) => {
                const seatId = `${row}${seatNum + 1}`;
                const isSelected = selectedSeats.includes(seatId);
                const isAvailable = Math.random() > 0.3; // Randomly set availability
                
                return (
                  <motion.button
                    key={seatId}
                    whileHover={{ scale: isAvailable ? 1.1 : 1 }}
                    whileTap={{ scale: isAvailable ? 0.95 : 1 }}
                    onClick={() => isAvailable && handleSeatSelect(seatId)}
                    disabled={!isAvailable}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium transition-all
                      ${isSelected 
                        ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-md' 
                        : isAvailable 
                          ? 'bg-gray-100 hover:bg-indigo-100 border border-gray-200' 
                          : 'bg-gray-300 cursor-not-allowed'
                      }`}
                  >
                    {seatNum + 1}
                  </motion.button>
                );
              })}
            </React.Fragment>
          ))}
        </div>
        
        <div className="flex justify-center gap-6 mb-8 flex-wrap">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-gray-100 rounded mr-2 border border-gray-200"></div>
            <span className="text-sm">Available</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded mr-2"></div>
            <span className="text-sm">Selected</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-gray-300 rounded mr-2"></div>
            <span className="text-sm">Unavailable</span>
          </div>
        </div>
      </div>
    );
  };

  const renderStep = () => {
    switch (bookingStep) {
      case 1: // Ticket count selection
        return (
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">How many tickets?</h2>
            
            {/* Visual representation based on ticket count */}
            <div className="flex justify-center items-end h-32 mb-8">
              {Array.from({ length: ticketCount }, (_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mx-1 flex items-center justify-center text-white shadow-lg"
                >
                  <HiUser className="w-8 h-8" />
                </motion.div>
              ))}
            </div>
            
            {/* Ticket count selector */}
            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mb-8">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                <motion.button
                  key={num}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleTicketCountChange(num)}
                  className={`py-3 rounded-xl font-bold text-lg transition-all
                    ${ticketCount === num 
                      ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-md' 
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {num}
                </motion.button>
              ))}
            </div>
            
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-5 rounded-2xl max-w-md mx-auto mb-8 border border-indigo-100">
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-700">Total Price:</span>
                <span className="text-2xl font-bold text-indigo-600">₹{totalPrice}</span>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setBookingStep(2)}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-xl font-bold text-lg shadow-md hover:shadow-lg transition-all"
            >
              Select Seats
            </motion.button>
          </div>
        );
      
      case 2: // Seat selection
        return (
          <div>
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Choose your seats</h2>
            
            {generateSeatLayout()}
            
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-5 rounded-2xl max-w-md mx-auto mb-8 border border-indigo-100">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-700">Tickets:</span>
                <span className="text-gray-600">{ticketCount} x {event.price}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-700">Total Price:</span>
                <span className="text-xl font-bold text-indigo-600">₹{totalPrice}</span>
              </div>
            </div>
            
            <div className="flex justify-center gap-4">
              <motion.button
                whileHover={{ x: -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setBookingStep(1)}
                className="bg-gray-200 text-gray-800 px-6 py-2 rounded-xl font-medium flex items-center transition-all hover:bg-gray-300"
              >
                <HiArrowLeft className="inline mr-2" />
                Back
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setBookingStep(3)}
                disabled={selectedSeats.length !== ticketCount}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-xl font-medium disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all"
              >
                Continue to Payment
              </motion.button>
            </div>
          </div>
        );
      
      case 3: // Confirmation
        return (
          <div className="text-center">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="w-24 h-24 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-emerald-200"
            >
              <HiCheck className="w-12 h-12 text-emerald-600" />
            </motion.div>
            
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Booking Confirmed!</h2>
            <p className="text-gray-600 mb-6">Your tickets have been successfully booked.</p>
            
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 rounded-2xl p-6 max-w-md mx-auto mb-8">
              <h3 className="font-bold text-lg mb-4 text-indigo-800">{event.title}</h3>
              <div className="space-y-3 text-left text-gray-700">
                <p className="flex items-center"><HiCalendar className="mr-2 text-indigo-500" /><span className="font-medium">Date:</span> <span className="ml-1">{new Date(event.date).toLocaleDateString()}</span></p>
                <p className="flex items-center"><HiCalendar className="mr-2 text-indigo-500" /><span className="font-medium">Time:</span> <span className="ml-1">{event.time}</span></p>
                <p className="flex items-center"><HiLocationMarker className="mr-2 text-indigo-500" /><span className="font-medium">Location:</span> <span className="ml-1">{event.location}</span></p>
                <p className="flex items-center"><HiTicket className="mr-2 text-indigo-500" /><span className="font-medium">Seats:</span> <span className="ml-1">{selectedSeats.join(', ')}</span></p>
                <p className="flex items-center"><HiCreditCard className="mr-2 text-indigo-500" /><span className="font-medium">Total Paid:</span> <span className="ml-1">₹{totalPrice}</span></p>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/events')}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-xl font-medium shadow-md hover:shadow-lg transition-all"
            >
              Browse More Events
            </motion.button>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 pt-20 md:pt-24">
      <div className="max-w-6xl mx-auto px-4">
        {/* Progress indicator */}
        <div className="flex justify-between items-center mb-12 relative max-w-2xl mx-auto">
          <div className="absolute top-1/2 left-0 right-0 h-1.5 bg-gray-200 -translate-y-1/2 -z-10 rounded-full"></div>
          {[1, 2, 3].map(step => (
            <div key={step} className="flex flex-col items-center relative z-10">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-md transition-all ${
                bookingStep >= step 
                  ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white' 
                  : 'bg-white text-gray-600 border border-gray-200'
              }`}>
                {bookingStep > step ? <HiCheck className="w-5 h-5" /> : step}
              </div>
              <span className="text-sm mt-2 font-medium text-gray-700">
                {step === 1 ? 'Tickets' : step === 2 ? 'Seats' : 'Confirm'}
              </span>
            </div>
          ))}
        </div>
        
        {/* Event summary */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 mb-8 border border-indigo-100">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="relative">
              <img 
                src={event.image} 
                alt={event.title}
                className="w-full md:w-48 h-48 object-cover rounded-xl shadow-md"
              />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center text-amber-600 font-bold text-sm">
                <HiStar className="w-4 h-4 mr-1 fill-amber-500" />
                {event.rating || '4.8'}
              </div>
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-2 text-gray-800">{event.title}</h1>
              <p className="text-gray-600 mb-4">{event.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center text-gray-700">
                  <HiCalendar className="w-5 h-5 mr-2 text-indigo-500" />
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <HiCalendar className="w-5 h-5 mr-2 text-indigo-500" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <HiLocationMarker className="w-5 h-5 mr-2 text-indigo-500" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <HiTicket className="w-5 h-5 mr-2 text-indigo-500" />
                  <span>{event.price}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Booking steps */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-white/50">
          {renderStep()}
        </div>
      </div>
    </div>
  );
};

export default Bookings;