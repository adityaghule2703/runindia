import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  HiCalendar, 
  HiLocationMarker, 
  HiUsers,
  HiX,
  HiTicket,
  HiTag,
  HiShoppingCart,
  HiClock,
  HiMenu
} from 'react-icons/hi';

const SlotBooking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { 
    event, 
    selectedTicket, 
    selectedCategory, 
    allTickets,
    // Cart flow parameters
    eventId,
    ticketTypeId, 
    fromCart = false,
    cartQuantity = 1
  } = location.state || {};
  
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [participantCount, setParticipantCount] = useState(fromCart ? parseInt(cartQuantity) : 1);
  const [showSummary, setShowSummary] = useState(false);
  const [ticketDetails, setTicketDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [availableTickets, setAvailableTickets] = useState([]);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [eventData, setEventData] = useState(event);
  const [eventLoading, setEventLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const isInitialMount = useRef(true);
  const token = localStorage.getItem("token");

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
    isInitialMount.current = false;
  }, []);

  // Fetch event details if only eventId is provided (from cart)
  useEffect(() => {
    const fetchEventDetails = async (id) => {
      try {
        setEventLoading(true);
        console.log('Fetching event details for ID:', id);
        const response = await fetch(`https://codiantsolutions.com/api/events/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          console.log('Event data received:', data);
          if (data.success) {
            setEventData(data.data);
          } else {
            console.error('Event API returned success:false');
          }
        } else {
          console.error('Event API response not OK:', response.status);
        }
      } catch (err) {
        console.error('Error fetching event details:', err);
      } finally {
        setEventLoading(false);
      }
    };

    if (!event && eventId) {
      console.log('No event data, fetching with eventId:', eventId);
      fetchEventDetails(eventId);
    } else if (event) {
      console.log('Using provided event data');
      setEventData(event);
    }
  }, [event, eventId, token]);

  // Fetch ticket details from API
  useEffect(() => {
    const fetchTicketDetails = async () => {
      const targetEventId = eventData?._id || eventId;

      console.log('Fetching tickets for event:', { targetEventId, eventData, eventId });

      if (!targetEventId) {
        console.error('No target event ID available');
        setError('Event information not available');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`https://codiantsolutions.com/api/ticket-types/event/${targetEventId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Tickets data received:', data);
        
        if (Array.isArray(data) && data.length > 0) {
          setAvailableTickets(data);
          
          let foundTicket = null;
          
          // Priority 1: From cart with specific ticketTypeId
          if (fromCart && ticketTypeId) {
            console.log('Looking for cart ticket with ID:', ticketTypeId);
            foundTicket = data.find(ticket => ticket._id === ticketTypeId);
            console.log('Found cart ticket:', foundTicket);
          }
          
          // Priority 2: From registration flow
          if (!foundTicket && selectedTicket && selectedCategory) {
            console.log('Looking for registration ticket');
            foundTicket = data.find(ticket => 
              ticket._id === selectedTicket._id || 
              ticket.category === selectedCategory
            );
          }
          
          // Priority 3: First available ticket
          if (!foundTicket) {
            console.log('Using first available ticket');
            foundTicket = data[0];
          }
          
          if (foundTicket) {
            console.log('Setting ticket details:', foundTicket);
            setTicketDetails(foundTicket);
            // Set participant count based on cart quantity or ticket restrictions
            const maxAllowed = fromCart ? 
              Math.min(parseInt(cartQuantity), foundTicket.restrictions.maxQuantity) : 
              foundTicket.restrictions.maxQuantity;
            const initialCount = fromCart ? 
              Math.min(parseInt(cartQuantity), maxAllowed) : 
              (foundTicket.restrictions.minQuantity || 1);
            
            console.log('Setting participant count:', initialCount, 'from cart quantity:', cartQuantity);
            setParticipantCount(initialCount);
          } else {
            console.log('No ticket found, using first one');
            setTicketDetails(data[0]);
            setParticipantCount(data[0].restrictions.minQuantity || 1);
          }
        } else {
          throw new Error('No tickets available for this event');
        }
      } catch (err) {
        console.error('Error fetching ticket details:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    // Only fetch tickets if we have event data or eventId
    if (eventData || eventId) {
      console.log('Fetching ticket details...');
      fetchTicketDetails();
    } else {
      console.log('Waiting for event data...');
    }
  }, [eventData, token, selectedTicket, selectedCategory, fromCart, ticketTypeId, cartQuantity, eventId]);

  // Function to switch between ticket categories
  const switchTicketCategory = (ticket) => {
    setTicketDetails(ticket);
    const maxAllowed = fromCart ? 
      Math.min(parseInt(cartQuantity), ticket.restrictions.maxQuantity) : 
      ticket.restrictions.maxQuantity;
    const initialCount = fromCart ? 
      Math.min(parseInt(cartQuantity), maxAllowed) : 
      (ticket.restrictions.minQuantity || 1);
    setParticipantCount(initialCount);
    setSelectedSlots([]);
    setSelectedSeats([]);
  };

  // Get current active tier for a ticket
  const getCurrentTier = (ticket) => {
    if (!ticket?.pricing?.tierPricing) return null;
    
    return ticket.pricing.tierPricing.find(tier => 
      tier.quantity > tier.sold
    ) || ticket.pricing.tierPricing[0];
  };

  // Get available slots for the current tier
  const getAvailableSlots = (ticket) => {
    const currentTier = getCurrentTier(ticket);
    if (!currentTier) return 0;
    
    return currentTier.quantity - currentTier.sold;
  };

  // Get current price for a ticket
  const getCurrentPrice = (ticket) => {
    const currentTier = getCurrentTier(ticket);
    return currentTier ? currentTier.price : (ticket?.pricing?.basePrice || 0);
  };

  // Check seat status based on bookedSeats data
  const getSeatStatus = (row, number) => {
    if (!ticketDetails?.bookedSeats) return 'available';
    
    const bookedSeat = ticketDetails.bookedSeats.find(seat => 
      seat.row === row && seat.number === number
    );
    
    if (!bookedSeat) return 'available';
    
    // If there's no orderId and no reservedUntil, it's permanently booked
    if (!bookedSeat.orderId && !bookedSeat.reservedUntil) {
      return 'soldout';
    }
    
    // If there's a reservedUntil date, check if it's still valid
    if (bookedSeat.reservedUntil) {
      const reservedUntil = new Date(bookedSeat.reservedUntil);
      const now = new Date();
      
      if (now > reservedUntil) {
        // Reservation has expired, seat is available again
        return 'available';
      } else {
        // Seat is currently reserved
        return 'reserved';
      }
    }
    
    // If there's an orderId but no reservedUntil, consider it sold
    if (bookedSeat.orderId && !bookedSeat.reservedUntil) {
      return 'soldout';
    }
    
    return 'available';
  };

  // Check if seat is available for selection
  const isSeatAvailable = (row, number) => {
    const status = getSeatStatus(row, number);
    return status === 'available';
  };

  // Get time remaining for reserved seats
  const getTimeRemaining = (reservedUntil) => {
    if (!reservedUntil) return null;
    
    const now = new Date();
    const reservedDate = new Date(reservedUntil);
    const diffMs = reservedDate - now;
    
    if (diffMs <= 0) return 'Expired';
    
    const minutes = Math.floor(diffMs / 60000);
    const seconds = Math.floor((diffMs % 60000) / 1000);
    
    return `${minutes}m ${seconds}s`;
  };

  // Generate seat data based on available slots from API and booked seats
  const generateSeats = () => {
    if (!ticketDetails) return [];

    const availableSlots = getAvailableSlots(ticketDetails);
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
    const seats = [];
    
    let slotCounter = 0;
    
    rows.forEach((row, rowIndex) => {
      for (let seatNum = 1; seatNum <= 20; seatNum++) {
        if (slotCounter >= availableSlots) break;
        
        const status = getSeatStatus(row, seatNum);
        const bookedSeat = ticketDetails.bookedSeats?.find(seat => 
          seat.row === row && seat.number === seatNum
        );
        
        let timeRemaining = null;
        if (status === 'reserved' && bookedSeat?.reservedUntil) {
          timeRemaining = getTimeRemaining(bookedSeat.reservedUntil);
        }
        
        seats.push({
          id: `${row}${seatNum}`,
          row: row,
          number: seatNum,
          available: status === 'available',
          status: status,
          isBooked: status === 'soldout',
          isReserved: status === 'reserved',
          reservedUntil: bookedSeat?.reservedUntil,
          timeRemaining: timeRemaining
        });
        slotCounter++;
      }
    });
    
    return seats;
  };

  const seats = ticketDetails ? generateSeats() : [];

  const toggleSlotSelection = (seatId) => {
    const seat = seats.find(s => s.id === seatId);
    if (!seat || !seat.available || seat.isBooked || seat.isReserved) return;

    if (selectedSlots.includes(seatId)) {
      setSelectedSlots(selectedSlots.filter(id => id !== seatId));
      setSelectedSeats(selectedSeats.filter(s => s.id !== seatId));
    } else {
      if (selectedSlots.length < participantCount) {
        setSelectedSlots([...selectedSlots, seatId]);
        setSelectedSeats([...selectedSeats, seat]);
      }
    }
  };

  const handleProceed = () => {
    // Use eventData if available, otherwise create a minimal event object from available data
    const eventToPass = eventData || (ticketDetails?.eventId ? {
      _id: ticketDetails.eventId._id || eventId,
      title: ticketDetails.eventId.title || 'Event',
      dates: eventData?.dates || {},
      location: eventData?.location || {}
    } : {
      _id: eventId,
      title: 'Event',
      dates: {},
      location: {}
    });

    console.log('Proceeding to registration with:', {
      event: eventToPass,
      ticketType: ticketDetails,
      selectedSlots,
      selectedSeats,
      participantCount,
      totalAmount: getCurrentPrice(ticketDetails) * participantCount,
      fromCart
    });

    if (!ticketDetails) {
      console.error('Ticket details missing');
      alert('Ticket information is missing. Please try again.');
      return;
    }

    navigate("/registration", {
      state: {
        event: eventToPass,
        ticketType: ticketDetails,
        selectedSlots: selectedSlots,
        selectedSeats: selectedSeats,
        participantCount: participantCount,
        totalAmount: getCurrentPrice(ticketDetails) * participantCount,
        fromCart: fromCart
      }
    });
  };

  // Handle the "Proceed to Pay" button click directly (without summary modal)
  const handleDirectProceed = () => {
    if (selectedSlots.length !== participantCount) {
      alert(`Please select exactly ${participantCount} seat${participantCount !== 1 ? 's' : ''}`);
      return;
    }
    
    if (!ticketDetails) {
      alert('Ticket information is not loaded yet. Please wait.');
      return;
    }

    handleProceed();
  };

  // Seat color logic
  const getSeatColor = (seat, isSelected) => {
    if (isSelected) return 'bg-green-500 text-white border-green-600';
    if (seat.isBooked) return 'bg-gray-300 text-gray-500 cursor-not-allowed border-gray-300';
    if (seat.isReserved) return 'bg-blue-100 text-blue-700 border-blue-300 cursor-not-allowed';
    if (seat.status === 'filling') return 'bg-orange-100 text-orange-700 border-orange-200 hover:bg-orange-200';
    return 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50';
  };

  // Group seats by row
  const seatsByRow = seats.reduce((acc, seat) => {
    if (!acc[seat.row]) acc[seat.row] = [];
    acc[seat.row].push(seat);
    return acc;
  }, {});

  // Handle participant count change with API restrictions and cart limitations
  const handleParticipantCountChange = (newCount) => {
    if (!ticketDetails) return;
    
    const maxQuantity = ticketDetails.restrictions.maxQuantity;
    const minQuantity = ticketDetails.restrictions.minQuantity;
    const availableSlots = getAvailableSlots(ticketDetails);
    
    // If coming from cart, we can't exceed the cart quantity
    const maxAllowed = fromCart ? 
      Math.min(parseInt(cartQuantity), maxQuantity, availableSlots) : 
      Math.min(maxQuantity, availableSlots);
    
    if (newCount >= minQuantity && newCount <= maxAllowed) {
      setParticipantCount(newCount);
      if (newCount < selectedSlots.length) {
        setSelectedSlots(selectedSlots.slice(0, newCount));
        setSelectedSeats(selectedSeats.slice(0, newCount));
      }
    }
  };

  // Mobile-optimized seat map component
  const MobileSeatMap = () => (
    <div className="mb-6 overflow-x-auto">
      <div className="min-w-max space-y-2 px-2">
        {Object.entries(seatsByRow).map(([rowLetter, rowSeats]) => (
          <div key={rowLetter} className="flex items-center gap-1">
            {/* Row Label */}
            <div className="w-6 text-center font-semibold text-amber-700 text-xs mr-2">
              {rowLetter}
            </div>
            
            {/* Left section */}
            <div className="flex gap-0.5">
              {rowSeats.slice(0, 6).map((seat) => {
                const isSelected = selectedSlots.includes(seat.id);
                const isDisabled = !seat.available || seat.isBooked || seat.isReserved || 
                                 (selectedSlots.length >= participantCount && !isSelected);
                
                return (
                  <button
                    key={seat.id}
                    onClick={() => !isDisabled && toggleSlotSelection(seat.id)}
                    disabled={isDisabled}
                    className={`w-5 h-5 text-[10px] font-bold border rounded transition-all relative ${getSeatColor(seat, isSelected)}`}
                    title={seat.isReserved ? `Reserved (${seat.timeRemaining})` : ''}
                  >
                    {seat.number}
                    {seat.isReserved && (
                      <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Aisle gap */}
            <div className="w-4"></div>

            {/* Center section */}
            <div className="flex gap-0.5">
              {rowSeats.slice(6, 14).map((seat) => {
                const isSelected = selectedSlots.includes(seat.id);
                const isDisabled = !seat.available || seat.isBooked || seat.isReserved || 
                                 (selectedSlots.length >= participantCount && !isSelected);
                
                return (
                  <button
                    key={seat.id}
                    onClick={() => !isDisabled && toggleSlotSelection(seat.id)}
                    disabled={isDisabled}
                    className={`w-5 h-5 text-[10px] font-bold border rounded transition-all relative ${getSeatColor(seat, isSelected)}`}
                    title={seat.isReserved ? `Reserved (${seat.timeRemaining})` : ''}
                  >
                    {seat.number}
                    {seat.isReserved && (
                      <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Aisle gap */}
            <div className="w-4"></div>

            {/* Right section */}
            <div className="flex gap-0.5">
              {rowSeats.slice(14, 20).map((seat) => {
                const isSelected = selectedSlots.includes(seat.id);
                const isDisabled = !seat.available || seat.isBooked || seat.isReserved || 
                                 (selectedSlots.length >= participantCount && !isSelected);
                
                return (
                  <button
                    key={seat.id}
                    onClick={() => !isDisabled && toggleSlotSelection(seat.id)}
                    disabled={isDisabled}
                    className={`w-5 h-5 text-[10px] font-bold border rounded transition-all relative ${getSeatColor(seat, isSelected)}`}
                    title={seat.isReserved ? `Reserved (${seat.timeRemaining})` : ''}
                  >
                    {seat.number}
                    {seat.isReserved && (
                      <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Desktop seat map component
  const DesktopSeatMap = () => (
    <div className="mb-8">
      <div className="space-y-3">
        {Object.entries(seatsByRow).map(([rowLetter, rowSeats]) => (
          <div key={rowLetter} className="flex items-center justify-center gap-2">
            {/* Row Label */}
            <div className="w-8 text-center font-semibold text-amber-700 mr-4 text-sm">
              {rowLetter}
            </div>
            
            {/* Left section */}
            <div className="flex gap-1">
              {rowSeats.slice(0, 6).map((seat) => {
                const isSelected = selectedSlots.includes(seat.id);
                const isDisabled = !seat.available || seat.isBooked || seat.isReserved || 
                                 (selectedSlots.length >= participantCount && !isSelected);
                
                return (
                  <button
                    key={seat.id}
                    onClick={() => !isDisabled && toggleSlotSelection(seat.id)}
                    disabled={isDisabled}
                    className={`w-6 h-6 text-xs font-bold border rounded transition-all relative ${getSeatColor(seat, isSelected)}`}
                    title={seat.isReserved ? `Reserved (${seat.timeRemaining})` : ''}
                  >
                    {seat.number}
                    {seat.isReserved && (
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full"></div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Aisle gap */}
            <div className="w-8"></div>

            {/* Center section */}
            <div className="flex gap-1">
              {rowSeats.slice(6, 14).map((seat) => {
                const isSelected = selectedSlots.includes(seat.id);
                const isDisabled = !seat.available || seat.isBooked || seat.isReserved || 
                                 (selectedSlots.length >= participantCount && !isSelected);
                
                return (
                  <button
                    key={seat.id}
                    onClick={() => !isDisabled && toggleSlotSelection(seat.id)}
                    disabled={isDisabled}
                    className={`w-6 h-6 text-xs font-bold border rounded transition-all relative ${getSeatColor(seat, isSelected)}`}
                    title={seat.isReserved ? `Reserved (${seat.timeRemaining})` : ''}
                  >
                    {seat.number}
                    {seat.isReserved && (
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full"></div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Aisle gap */}
            <div className="w-8"></div>

            {/* Right section */}
            <div className="flex gap-1">
              {rowSeats.slice(14, 20).map((seat) => {
                const isSelected = selectedSlots.includes(seat.id);
                const isDisabled = !seat.available || seat.isBooked || seat.isReserved || 
                                 (selectedSlots.length >= participantCount && !isSelected);
                
                return (
                  <button
                    key={seat.id}
                    onClick={() => !isDisabled && toggleSlotSelection(seat.id)}
                    disabled={isDisabled}
                    className={`w-6 h-6 text-xs font-bold border rounded transition-all relative ${getSeatColor(seat, isSelected)}`}
                    title={seat.isReserved ? `Reserved (${seat.timeRemaining})` : ''}
                  >
                    {seat.number}
                    {seat.isReserved && (
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full"></div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const shouldShowCategorySelector = availableTickets.length > 1 && (showAllCategories || !selectedCategory);
  const currentTicketCategory = ticketDetails?.category;
  const currentTier = ticketDetails ? getCurrentTier(ticketDetails) : null;
  const availableSlots = ticketDetails ? getAvailableSlots(ticketDetails) : 0;
  const currentPrice = ticketDetails ? getCurrentPrice(ticketDetails) : 0;
  const maxParticipants = fromCart ? 
    Math.min(parseInt(cartQuantity), ticketDetails?.restrictions?.maxQuantity || 1, availableSlots) : 
    Math.min(ticketDetails?.restrictions?.maxQuantity || 1, availableSlots);

  // SVG Background component
  const SVGBackground = () => (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <svg 
        className="absolute w-full h-full opacity-10"
        viewBox="0 0 1200 800"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="50%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <pattern id="pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <circle cx="50" cy="50" r="2" fill="url(#grad1)" opacity="0.3"/>
            <rect x="25" y="25" width="50" height="50" fill="none" stroke="url(#grad1)" strokeWidth="1" opacity="0.2"/>
          </pattern>
        </defs>
        
        <rect width="100%" height="100%" fill="url(#pattern)" />
        
        {/* Floating shapes */}
        <circle cx="200" cy="150" r="40" fill="url(#grad1)" opacity="0.1"/>
        <circle cx="1000" cy="600" r="60" fill="url(#grad1)" opacity="0.08"/>
        <circle cx="800" cy="200" r="30" fill="url(#grad1)" opacity="0.12"/>
        <circle cx="300" cy="500" r="50" fill="url(#grad1)" opacity="0.09"/>
        <circle cx="1100" cy="300" r="35" fill="url(#grad1)" opacity="0.11"/>
        
        {/* Subtle grid lines */}
        <g stroke="url(#grad1)" strokeWidth="0.5" opacity="0.1">
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="800" />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 100} x2="1200" y2={i * 100} />
          ))}
        </g>
      </svg>
    </div>
  );

  if (loading || eventLoading) {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center pt-16 pb-20">
        <SVGBackground />
        <div className="text-center relative z-10">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-amber-600 mx-auto"></div>
          <p className="mt-3 text-gray-600 text-sm">
            {eventLoading ? 'Loading event details...' : 'Loading seat details...'}
          </p>
        </div>
      </div>
    );
  }

  if (error || !ticketDetails) {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center pt-16 pb-20">
        <SVGBackground />
        <div className="text-center relative z-10">
          <div className="text-red-500 text-4xl mb-3">⚠️</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Error Loading Seat Details</h3>
          <p className="text-gray-600 text-sm mb-4">{error || 'Seat details not available'}</p>
          <button 
            onClick={() => navigate(-1)}
            className="bg-amber-600 text-white px-5 py-2 rounded-lg hover:bg-amber-700 transition-colors text-sm"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Get event title for display - fallback to ticket event data if eventData is not available
  const displayEventTitle = eventData?.title || ticketDetails?.eventId?.title || 'Event';

  return (
    <div className="min-h-screen bg-amber-50 pt-16 pb-12 relative">
      <SVGBackground />
      
      {/* Header with yellowish background */}
      <div className="bg-gradient-to-r from-amber-400 to-amber-500 border-b border-amber-600/30 relative z-10">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 sm:py-4">
          <div className="flex justify-between items-start">
            <div className="flex-1 min-w-0">
              <h1 className="text-lg sm:text-xl font-bold text-gray-800 mb-1 truncate">{displayEventTitle}</h1>
              <div className="flex flex-wrap items-center gap-2 text-xs text-gray-700">
                <div className="flex items-center gap-1 bg-amber-500/20 px-2 py-1 rounded border border-amber-600/30">
                  <HiTicket className="w-3 h-3 text-amber-700" />
                  <span className="font-medium capitalize text-xs truncate">{currentTicketCategory} Pass</span>
                </div>
                <div className="flex items-center gap-1 bg-white/30 px-2 py-1 rounded border border-amber-600/20">
                  <HiCalendar className="w-3 h-3 text-amber-700" />
                  <span className="text-xs">
                    {eventData?.dates?.startDate ? 
                      new Date(eventData.dates.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 
                      'Date TBA'
                    }
                  </span>
                </div>
                {!isMobile && (
                  <div className="flex items-center gap-1 bg-white/30 px-2 py-1 rounded border border-amber-600/20">
                    <HiLocationMarker className="w-3 h-3 text-amber-700" />
                    <span className="text-xs">
                      {eventData?.location?.address?.city || eventData?.location?.name || ticketDetails?.eventId?.location?.name || 'Venue TBA'}
                    </span>
                  </div>
                )}
                {currentTier && currentTier.tier > 1 && (
                  <div className="flex items-center gap-1 bg-amber-600/20 px-2 py-1 rounded border border-amber-700/30">
                    <HiTag className="w-3 h-3 text-amber-800" />
                    <span className="font-medium text-xs">Tier {currentTier.tier}</span>
                  </div>
                )}
                {fromCart && (
                  <div className="flex items-center gap-1 bg-green-600/20 px-2 py-1 rounded border border-green-700/30">
                    <HiShoppingCart className="w-3 h-3 text-green-800" />
                    <span className="font-medium text-xs">From Cart</span>
                  </div>
                )}
                
                {availableTickets.length > 1 && selectedCategory && !showAllCategories && (
                  <button 
                    onClick={() => setShowAllCategories(true)}
                    className="text-amber-800 hover:text-amber-900 text-xs font-medium underline ml-1 bg-white/40 px-2 py-1 rounded border border-amber-600/20"
                  >
                    Change Category
                  </button>
                )}
              </div>
            </div>
            <button 
              onClick={() => navigate(-1)}
              className="text-amber-700 hover:text-amber-800 text-lg bg-white/50 hover:bg-white/70 rounded w-8 h-8 flex items-center justify-center transition-colors ml-2 border border-amber-600/30 flex-shrink-0"
            >
              <HiX className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-4 py-4 sm:py-6 relative z-10">
        <div className="bg-white/80 rounded-lg border border-amber-200/50 overflow-hidden backdrop-blur-sm">
          {/* Ticket Category Selection */}
          {shouldShowCategorySelector && (
            <div className="p-4 sm:p-6 border-b border-amber-200 bg-amber-100/50">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1">Select Ticket Category</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Choose your preferred ticket category for {displayEventTitle}</p>
                </div>
                {selectedCategory && (
                  <button 
                    onClick={() => setShowAllCategories(false)}
                    className="text-amber-700 hover:text-amber-800 font-medium flex items-center gap-1 bg-white px-3 py-1.5 rounded border border-amber-300 hover:border-amber-400 transition-colors text-xs sm:text-sm self-start"
                  >
                    Back to Selected
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 gap-3">
                {availableTickets.map((ticket) => {
                  const isActive = ticketDetails._id === ticket._id;
                  const ticketPrice = getCurrentPrice(ticket);
                  const ticketAvailableSlots = getAvailableSlots(ticket);
                  
                  return (
                    <button
                      key={ticket._id}
                      onClick={() => {
                        switchTicketCategory(ticket);
                        if (selectedCategory) {
                          setShowAllCategories(false);
                        }
                      }}
                      className={`p-3 sm:p-4 border rounded-lg text-left transition-all ${
                        isActive 
                          ? 'border-amber-500 bg-amber-50' 
                          : 'border-amber-200 hover:border-amber-300 bg-white'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className={`font-semibold text-xs sm:text-sm capitalize ${
                          isActive ? 'text-amber-700' : 'text-gray-800'
                        }`}>
                          {ticket.category} Pass
                        </span>
                        <span className={`text-base sm:text-lg font-bold ${
                          isActive ? 'text-amber-600' : 'text-gray-700'
                        }`}>
                          ₹{ticketPrice}
                        </span>
                      </div>
                      <p className="text-gray-600 text-xs sm:text-sm mb-3 leading-relaxed line-clamp-2">{ticket.description}</p>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 text-xs text-gray-500">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <HiUsers className="w-3 h-3" />
                            {ticketAvailableSlots} seats
                          </span>
                          <span>Max: {ticket.restrictions.maxQuantity}</span>
                        </div>
                      </div>
                      {ticket.benefits?.length > 0 && (
                        <div className="mt-2 pt-2 border-t border-amber-200">
                          <span className="text-xs text-green-600 font-medium line-clamp-1">
                            Benefits: {ticket.benefits.join(', ')}
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Current Category Info */}
          {!shouldShowCategorySelector && availableTickets.length > 1 && (
            <div className="p-3 sm:p-4 border-b border-amber-200 bg-amber-100/50">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                <div className="flex-1 min-w-0">
                  <span className="font-bold text-amber-800 text-xs sm:text-sm capitalize truncate">{currentTicketCategory} Pass Selected</span>
                  <p className="text-amber-700 text-xs mt-0.5">₹{currentPrice} per ticket • {availableSlots} seats available</p>
                </div>
                <button 
                  onClick={() => setShowAllCategories(true)}
                  className="bg-white text-amber-700 hover:text-amber-900 px-3 py-1.5 rounded border border-amber-300 hover:border-amber-400 font-medium transition-colors text-xs sm:text-sm self-start sm:self-auto"
                >
                  Change Category
                </button>
              </div>
            </div>
          )}

          {/* Participant Counter */}
          <div className="p-4 sm:p-6 border-b border-amber-200">
            <div className="flex flex-col gap-4">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-gray-800 mb-1">
                  {fromCart ? 'Select Seats for Cart Items' : 'Select Your Seats'}
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm">
                  {fromCart ? 
                    `Choose seats for ${participantCount} participant${participantCount !== 1 ? 's' : ''} from your cart` : 
                    'Choose your preferred seats for the event'
                  }
                </p>
                {fromCart && (
                  <p className="text-green-600 text-xs mt-1 font-medium">
                    Quantity locked from cart - you can reduce but not increase
                  </p>
                )}
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-amber-50 px-4 py-3 rounded-lg border border-amber-200">
                <span className="text-gray-700 font-medium text-sm">Number of Participants:</span>
                <div className="flex items-center justify-between sm:justify-start gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleParticipantCountChange(Math.max(
                        ticketDetails.restrictions.minQuantity || 1, 
                        participantCount - 1
                      ))}
                      disabled={participantCount <= (ticketDetails.restrictions.minQuantity || 1)}
                      className="w-8 h-8 border border-amber-300 rounded-full flex items-center justify-center hover:bg-amber-100 text-amber-700 font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      −
                    </button>
                    <span className="text-lg font-bold min-w-[30px] text-center text-gray-800">{participantCount}</span>
                    <button
                      onClick={() => handleParticipantCountChange(participantCount + 1)}
                      disabled={participantCount >= maxParticipants || (fromCart && participantCount >= parseInt(cartQuantity))}
                      className="w-8 h-8 border border-amber-300 rounded-full flex items-center justify-center hover:bg-amber-100 text-amber-700 font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      +
                    </button>
                  </div>
                  {fromCart && (
                    <span className="text-green-600 text-xs font-medium bg-green-100 px-2 py-1 rounded">
                      Cart: {cartQuantity}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Seat Selection Area */}
          <div className="p-3 sm:p-6">
            {/* Screen/Stage indicator */}
            <div className="text-center mb-6 sm:mb-8">
              <div className="inline-block">
                <div className="bg-gradient-to-r from-amber-600 to-amber-700 text-white px-6 sm:px-8 py-2 rounded-t-lg text-xs sm:text-sm font-bold">
                  ARENA STAGE
                </div>
                <div className="h-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-b"></div>
              </div>
            </div>

            {/* Seat Map */}
            {isMobile ? <MobileSeatMap /> : <DesktopSeatMap />}

            {/* Legend */}
            <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 mb-6 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-white border border-amber-300 rounded"></div>
                <span className="text-gray-700 font-medium text-xs">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-green-500 border border-green-600 rounded"></div>
                <span className="text-gray-700 font-medium text-xs">Selected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-blue-100 border border-blue-300 rounded"></div>
                <span className="text-gray-700 font-medium text-xs">Reserved</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-orange-100 border border-orange-300 rounded"></div>
                <span className="text-gray-700 font-medium text-xs">Filling Fast</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-gray-300 border border-gray-400 rounded"></div>
                <span className="text-gray-700 font-medium text-xs">Sold Out</span>
              </div>
            </div>

            {/* Reserved Seats Info */}
            {seats.some(seat => seat.isReserved) && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <HiClock className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-800 font-medium text-xs sm:text-sm">Reserved Seats Information</span>
                </div>
                <p className="text-blue-700 text-xs">
                  Some seats are temporarily reserved by other users. These seats will become available if not purchased within the reservation time limit.
                  Reserved seats are marked with a blue dot.
                </p>
              </div>
            )}
          </div>

          {/* Footer with selection info and button */}
          <div className="px-3 sm:px-6 py-4 border-t border-amber-200 bg-amber-50/50">
            <div className="flex flex-col gap-4">
              <div className="text-gray-700">
                {selectedSlots.length > 0 && (
                  <div>
                    <span className="font-medium text-gray-600 text-xs sm:text-sm">Selected Seats: </span>
                    <span className="font-bold text-gray-800 text-sm sm:text-base break-words">{selectedSlots.join(', ')}</span>
                  </div>
                )}
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="text-xs sm:text-sm">
                  {selectedSlots.length === participantCount ? (
                    <span className="text-green-600 font-bold text-sm flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      All seats selected
                    </span>
                  ) : (
                    <span className="text-gray-600 font-medium text-sm">
                      Select {participantCount - selectedSlots.length} more seat{participantCount - selectedSlots.length !== 1 ? 's' : ''}
                    </span>
                  )}
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="text-center sm:text-right">
                    <div className="text-lg sm:text-xl font-bold text-amber-700">
                      ₹{(currentPrice * participantCount).toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-600">
                      Total amount
                    </div>
                  </div>
                  <button
                    onClick={handleDirectProceed}
                    disabled={selectedSlots.length !== participantCount}
                    className="bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3 px-6 rounded-lg font-semibold text-base disabled:opacity-50 disabled:cursor-not-allowed hover:from-amber-600 hover:to-amber-700 transition-all w-full sm:w-auto text-center"
                  >
                    {fromCart ? 'Continue to Registration' : 'Proceed to Registration'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlotBooking;