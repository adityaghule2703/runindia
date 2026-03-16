import React, { useState, useEffect, useRef } from 'react';
import { 
  HiCalendar, 
  HiLocationMarker, 
  HiClock, 
  HiUsers,
  HiTicket,
  HiInformationCircle,
  HiX,
  HiMap,
  HiTag,
  HiPlus,
  HiMinus
} from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showEventPopup, setShowEventPopup] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [ticketCategories, setTicketCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [currentAction, setCurrentAction] = useState('register'); // 'register' or 'addToCart'
  const [quantities, setQuantities] = useState({}); // Track quantities for each ticket
  const [addingToCart, setAddingToCart] = useState(false); // Loading state for add to cart
  const navigate = useNavigate();
  const eventsPerPage = 9;

  // Create a ref to track if it's the initial mount
  const isInitialMount = useRef(true);

  // API configuration
  const API_BASE_URL = 'https://codiantsolutions.com/api/events/user/active-events';

  // Fetch events from API
  const fetchEvents = async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      
      const params = new URLSearchParams({
        page: page.toString(),
        limit: eventsPerPage.toString(),
      });

      const response = await fetch(`${API_BASE_URL}?${params}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        setEvents(data.data);
        setTotalPages(data.totalPages || 1);
        setCurrentPage(data.page || 1);
      } else {
        throw new Error('Failed to fetch events');
      }
    } catch (err) {
      console.error('Error fetching events:', err);
      setError(err.message);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents(currentPage);
  }, [currentPage]);

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fetch ticket categories for an event
  const fetchTicketCategories = async (eventId) => {
    try {
      setLoadingCategories(true);
      const token = localStorage.getItem("token");
      
      const response = await fetch(`https://codiantsolutions.com/api/ticket-types/event/${eventId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (Array.isArray(data) && data.length > 0) {
        setTicketCategories(data);
        
        // Initialize quantities for each ticket
        const initialQuantities = {};
        data.forEach(ticket => {
          initialQuantities[ticket._id] = 1; // Default quantity is 1
        });
        setQuantities(initialQuantities);
        
        // If only one category, auto-select it and proceed for register
        if (data.length === 1 && currentAction === 'register') {
          handleCategorySelect(data[0].category, data[0]);
        } else {
          setShowCategoryModal(true);
        }
      } else {
        throw new Error('No tickets available for this event');
      }
    } catch (err) {
      console.error('Error fetching ticket categories:', err);
      alert('Error loading ticket categories: ' + err.message);
    } finally {
      setLoadingCategories(false);
    }
  };

  // Handle Register Now button click
  const handleRegisterNow = async (event, e) => {
    e.stopPropagation();
    setCurrentAction('register');
    
    const registrationStatus = getRegistrationStatus(event);
    if (registrationStatus.status !== 'open') {
      alert(`Registration is ${registrationStatus.status}. Please check back later.`);
      return;
    }

    setSelectedEvent(event);
    await fetchTicketCategories(event._id);
  };

  // Handle Add to Cart button click
  const handleAddToCart = async (event, e) => {
    e.stopPropagation();
    setCurrentAction('addToCart');
    
    const registrationStatus = getRegistrationStatus(event);
    if (registrationStatus.status !== 'open') {
      alert(`Registration is ${registrationStatus.status}. Please check back later.`);
      return;
    }

    setSelectedEvent(event);
    await fetchTicketCategories(event._id);
  };

  // Handle category selection for registration
  const handleCategorySelect = (category, ticket, isAddToCart = false) => {
    setSelectedCategory(category);
    setShowCategoryModal(false);
    
    // Navigate to appropriate page based on action
    if (selectedEvent) {
      const selectedTicket = ticketCategories.find(t => t._id === ticket._id);
      
      if (isAddToCart) {
        // For add to cart, we'll handle it directly without navigation
        handleAddToCartConfirm(selectedTicket);
      } else {
        // Navigate to slot booking for Register Now
        navigate('/slot-booking', { 
          state: { 
            event: selectedEvent,
            selectedCategory: category,
            selectedTicket: selectedTicket,
            allTickets: ticketCategories
          } 
        });
      }
    }
    
    // Reset states
    setSelectedEvent(null);
    setTicketCategories([]);
    setSelectedCategory(null);
  };

  // Handle quantity changes
  const handleQuantityChange = (ticketId, change) => {
    const ticket = ticketCategories.find(t => t._id === ticketId);
    const currentQuantity = quantities[ticketId] || 1;
    const maxQuantity = ticket?.restrictions?.maxQuantity || 10;
    const availableSlots = getAvailableSlots(ticket);
    
    let newQuantity = currentQuantity + change;
    
    // Validate bounds
    if (newQuantity < 1) newQuantity = 1;
    if (newQuantity > maxQuantity) newQuantity = maxQuantity;
    if (newQuantity > availableSlots) newQuantity = availableSlots;
    
    setQuantities(prev => ({
      ...prev,
      [ticketId]: newQuantity
    }));
  };

  // Handle direct quantity input
  const handleQuantityInput = (ticketId, value) => {
    const ticket = ticketCategories.find(t => t._id === ticketId);
    const maxQuantity = ticket?.restrictions?.maxQuantity || 10;
    const availableSlots = getAvailableSlots(ticket);
    
    let quantity = parseInt(value) || 1;
    
    // Validate bounds
    if (quantity < 1) quantity = 1;
    if (quantity > maxQuantity) quantity = maxQuantity;
    if (quantity > availableSlots) quantity = availableSlots;
    
    setQuantities(prev => ({
      ...prev,
      [ticketId]: quantity
    }));
  };

  // Handle Add to Cart confirmation
  const handleAddToCartConfirm = async (ticket) => {
    if (!selectedEvent || !ticket) return;
    
    try {
      setAddingToCart(true);
      const token = localStorage.getItem("token");
      const quantity = quantities[ticket._id] || 1;
      
      const response = await fetch('https://codiantsolutions.com/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          eventId: selectedEvent._id,
          ticketTypeId: ticket._id,
          quantity: quantity
        })
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        // Show success message
        alert(`Successfully added ${quantity} ${ticket.category} ticket(s) to cart!`);
        
        // Reset states
        setShowCategoryModal(false);
        setSelectedEvent(null);
        setTicketCategories([]);
        setQuantities({});
      } else {
        throw new Error(data.message || 'Failed to add to cart');
      }
    } catch (err) {
      console.error('Error adding to cart:', err);
      alert('Error adding to cart: ' + err.message);
    } finally {
      setAddingToCart(false);
    }
  };

  const handleEventCardClick = (event) => {
    setSelectedEvent(event);
    setShowEventPopup(true);
  };

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Helper function to format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  // Helper function to format time
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  // Get event image
  const getEventImage = (event) => {
    if (event.images && event.images.length > 0) {
      const primaryImage = event.images.find(img => img.isPrimary) || event.images[0];
      
      if (primaryImage.url) {
        if (primaryImage.url.startsWith('http')) {
          return primaryImage.url;
        } else {
          return `https://codiantsolutions.com${primaryImage.url}`;
        }
      }
    }
    
    return 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80';
  };

  // Check registration status based on sale dates
  const getRegistrationStatus = (event) => {
    const now = new Date();
    const saleStart = new Date(event.dates.saleStartDate);
    const saleEnd = new Date(event.dates.saleEndDate);
    
    if (now < saleStart) {
      return { status: 'upcoming', text: 'Upcoming', class: 'bg-yellow-100 text-yellow-800' };
    } else if (now >= saleStart && now <= saleEnd) {
      return { status: 'open', text: 'Open', class: 'bg-green-100 text-green-800' };
    } else {
      return { status: 'closed', text: 'Closed', class: 'bg-red-100 text-red-800' };
    }
  };

  // Get organizer logo URL
  const getOrganizerLogo = (event) => {
    if (event.organizer?.logo) {
      if (event.organizer.logo.startsWith('http')) {
        return event.organizer.logo;
      } else {
        return `https://codiantsolutions.com${event.organizer.logo}`;
      }
    }
    return null;
  };

  // Get current price for a ticket
  const getCurrentPrice = (ticket) => {
    if (!ticket?.pricing?.tierPricing) return ticket?.pricing?.basePrice || 0;
    
    const currentTier = ticket.pricing.tierPricing.find(tier => 
      tier.quantity > tier.sold
    ) || ticket.pricing.tierPricing[0];
    
    return currentTier ? currentTier.price : (ticket?.pricing?.basePrice || 0);
  };

  // Get available slots for a ticket
  const getAvailableSlots = (ticket) => {
    if (!ticket?.pricing?.tierPricing) return 0;
    
    const currentTier = ticket.pricing.tierPricing.find(tier => 
      tier.quantity > tier.sold
    ) || ticket.pricing.tierPricing[0];
    
    return currentTier ? currentTier.quantity - currentTier.sold : 0;
  };

  // Generate static map URL using OpenStreetMap
  const getStaticMapUrl = (coordinates) => {
    if (!coordinates || !coordinates.coordinates) return null;
    const [lng, lat] = coordinates.coordinates;
    return `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=13&size=400x200&markers=color:red%7C${lat},${lng}&key=YOUR_GOOGLE_MAPS_API_KEY`;
  };

  // Fallback map using OpenStreetMap (no API key required)
  const getOpenStreetMapUrl = (coordinates, event) => {
    if (!coordinates || !coordinates.coordinates) return null;
    const [lng, lat] = coordinates.coordinates;
    const locationName = encodeURIComponent(event.location?.venue?.name || event.location?.name || 'Event Location');
    return `https://www.openstreetmap.org/export/embed.html?bbox=${lng-0.01},${lat-0.01},${lng+0.01},${lat+0.01}&layer=mapnik&marker=${lat},${lng}&title=${locationName}`;
  };

  // Category Selection Modal Component
  const CategorySelectionModal = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-xl w-full max-w-md max-h-[75vh] overflow-y-auto mx-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 z-10">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-800">
              {currentAction === 'addToCart' ? 'Add to Cart' : 'Select Ticket Category'}
            </h3>
            <button 
              onClick={() => {
                setShowCategoryModal(false);
                setSelectedEvent(null);
                setTicketCategories([]);
                setQuantities({});
              }}
              className="text-gray-400 hover:text-gray-600 text-xl p-1"
            >
              ×
            </button>
          </div>
          
          <p className="text-gray-600 text-sm mt-1 truncate">
            {currentAction === 'addToCart' 
              ? `Choose tickets for ${selectedEvent?.title}` 
              : `Choose category for ${selectedEvent?.title}`}
          </p>
        </div>
        
        {/* Scrollable Content */}
        <div className="p-4">
          {loadingCategories ? (
            <div className="text-center py-6">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-3 text-gray-600">Loading categories...</p>
            </div>
          ) : (
            <div className="space-y-3">
              {ticketCategories.map((ticket) => {
                const currentPrice = getCurrentPrice(ticket);
                const availableSlots = getAvailableSlots(ticket);
                const quantity = quantities[ticket._id] || 1;
                const maxQuantity = ticket?.restrictions?.maxQuantity || 10;
                const totalPrice = currentPrice * quantity;
                
                return (
                  <div
                    key={ticket._id}
                    className="w-full p-3 border border-gray-200 rounded-lg hover:border-blue-500 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-semibold text-gray-800 capitalize text-sm">
                        {ticket.category} Pass
                      </span>
                      <span className="text-base font-bold text-blue-600">₹{currentPrice}</span>
                    </div>
                    
                    <p className="text-xs text-gray-600 mb-2 line-clamp-2">{ticket.description}</p>
                    
                    {/* Quantity Selector - Only show for Add to Cart */}
                    {currentAction === 'addToCart' && (
                      <div className="mb-2">
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Quantity
                        </label>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleQuantityChange(ticket._id, -1)}
                            disabled={quantity <= 1}
                            className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                          >
                            <HiMinus className="w-3 h-3" />
                          </button>
                          
                          <input
                            type="number"
                            min="1"
                            max={Math.min(maxQuantity, availableSlots)}
                            value={quantity}
                            onChange={(e) => handleQuantityInput(ticket._id, e.target.value)}
                            className="w-12 text-center border border-gray-300 rounded py-1 text-xs"
                          />
                          
                          <button
                            onClick={() => handleQuantityChange(ticket._id, 1)}
                            disabled={quantity >= Math.min(maxQuantity, availableSlots)}
                            className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                          >
                            <HiPlus className="w-3 h-3" />
                          </button>
                          
                          <span className="text-xs text-gray-500 ml-1">
                            Max: {Math.min(maxQuantity, availableSlots)}
                          </span>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex justify-between items-center text-xs text-gray-500 mb-2">
                      <span>Available: {availableSlots} seats</span>
                      {currentAction === 'addToCart' && (
                        <span className="font-semibold text-green-600 text-xs">
                          Total: ₹{totalPrice}
                        </span>
                      )}
                    </div>
                    
                    {ticket?.benefits?.length > 0 && (
                      <div className="mb-2">
                        <span className="text-xs text-green-600 font-medium">
                          Benefits: {ticket.benefits.join(', ')}
                        </span>
                      </div>
                    )}
                    
                    {/* Action Button */}
                    <button
                      onClick={() => {
                        if (currentAction === 'addToCart') {
                          handleAddToCartConfirm(ticket);
                        } else {
                          handleCategorySelect(ticket.category, ticket, false);
                        }
                      }}
                      disabled={currentAction === 'addToCart' && addingToCart}
                      className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium text-sm"
                    >
                      {currentAction === 'addToCart' 
                        ? (addingToCart ? 'Adding...' : `Add ${quantity} to Cart - ₹${totalPrice}`)
                        : `Select ${ticket.category} Pass`}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Event Details Popup - Updated to only show available data
  const EventDetailsPopup = () => (
    <div className="fixed inset-0 z-50 pb-20 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-xl w-full max-w-4xl max-h-[80vh] overflow-hidden shadow-2xl border border-gray-200 flex flex-col mx-auto">
        {/* Compact Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-3 z-10">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 max-w-[80%]">
              <span className={`text-xs font-semibold px-2 py-1 rounded flex-shrink-0 ${getRegistrationStatus(selectedEvent).class}`}>
                {getRegistrationStatus(selectedEvent).text}
              </span>
              <h2 className="text-lg font-bold text-gray-800 truncate">{selectedEvent.title}</h2>
            </div>
            <button 
              onClick={() => setShowEventPopup(false)}
              className="text-gray-400 hover:text-gray-600 text-xl rounded-full w-7 h-7 flex items-center justify-center hover:bg-gray-100 transition-colors ml-2 flex-shrink-0"
            >
              <HiX className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content - Scrollable with reduced max height */}
        <div className="flex-1 overflow-y-auto">
          {/* Event Image */}
          <div className="w-full h-48 bg-gray-100 flex justify-start">
            <img 
              src={getEventImage(selectedEvent)} 
              alt={selectedEvent.images?.[0]?.alt || selectedEvent.title}
              className="w-full h-full object-contain"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80';
              }}
            />
          </div>

          {/* Content */}
          <div className="p-4">
            {/* Quick Info Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              <div className="flex items-center gap-2 text-xs">
                <HiCalendar className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <div>
                  <div className="font-medium text-gray-900">{formatDate(selectedEvent.dates.startDate)}</div>
                  <div className="text-gray-500 text-xs">{formatTime(selectedEvent.dates.startDate)}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-xs">
                <HiLocationMarker className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <div>
                  <div className="font-medium text-gray-900 truncate">
                    {selectedEvent.location?.venue?.name || 'TBA'}
                  </div>
                  <div className="text-gray-500 text-xs truncate">
                    {selectedEvent.location?.address?.city}, {selectedEvent.location?.address?.state}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-xs">
                <HiUsers className="w-4 h-4 text-cyan-500 flex-shrink-0" />
                <div>
                  <div className="font-medium text-gray-900">
                    {selectedEvent.availableTickets || 0} spots
                  </div>
                  <div className="text-gray-500 text-xs">Available</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-xs">
                <HiTag className="w-4 h-4 text-green-500 flex-shrink-0" />
                <div>
                  <div className="font-medium text-gray-900 capitalize">
                    {selectedEvent.status || 'Active'}
                  </div>
                  <div className="text-gray-500 text-xs">Status</div>
                </div>
              </div>
            </div>

            {/* Description */}
            {selectedEvent.description && (
              <div className="mb-4">
                <h3 className="font-bold text-base mb-2 text-gray-800">About the Event</h3>
                <p className="text-gray-700 leading-relaxed text-sm line-clamp-3">
                  {selectedEvent.description}
                </p>
              </div>
            )}

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column - Event Details */}
              <div className="space-y-3">
                {/* Organizer Info */}
                <div className="bg-gray-50 rounded-lg p-3">
                  <h3 className="font-bold text-xs text-gray-800 mb-2 uppercase tracking-wide">Organizer</h3>
                  <div className="flex items-center gap-2">
                    {getOrganizerLogo(selectedEvent) && (
                      <img 
                        src={getOrganizerLogo(selectedEvent)} 
                        alt={selectedEvent.organizer?.name}
                        className="w-8 h-8 rounded-lg object-contain border border-gray-200"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    )}
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{selectedEvent.organizer?.name}</p>
                      <p className="text-xs text-gray-600">{selectedEvent.organizer?.slug}</p>
                    </div>
                  </div>
                </div>

                {/* Registration Period */}
                <div className="bg-gray-50 rounded-lg p-3">
                  <h3 className="font-bold text-xs text-gray-800 mb-2 uppercase tracking-wide">Registration</h3>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Sale Starts:</span>
                      <span className="font-medium text-gray-900 text-right text-xs">
                        {formatDate(selectedEvent.dates.saleStartDate)} {formatTime(selectedEvent.dates.saleStartDate)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Sale Ends:</span>
                      <span className="font-medium text-gray-900 text-right text-xs">
                        {formatDate(selectedEvent.dates.saleEndDate)} {formatTime(selectedEvent.dates.saleEndDate)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Event Duration */}
                <div className="bg-gray-50 rounded-lg p-3">
                  <h3 className="font-bold text-xs text-gray-800 mb-2 uppercase tracking-wide">Event Duration</h3>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Starts:</span>
                      <span className="font-medium text-gray-900 text-right text-xs">
                        {formatDate(selectedEvent.dates.startDate)} {formatTime(selectedEvent.dates.startDate)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Ends:</span>
                      <span className="font-medium text-gray-900 text-right text-xs">
                        {formatDate(selectedEvent.dates.endDate)} {formatTime(selectedEvent.dates.endDate)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Map and Additional Info */}
              <div className="space-y-3">
                {/* Location Map */}
                {selectedEvent.location?.coordinates && (
                  <div className="bg-gray-50 rounded-lg overflow-hidden">
                    <div className="p-3 pb-0">
                      <h3 className="font-bold text-xs text-gray-800 mb-2 uppercase tracking-wide">Location</h3>
                    </div>
                    <div className="h-40 bg-gray-200">
                      <iframe
                        src={getOpenStreetMapUrl(selectedEvent.location.coordinates, selectedEvent)}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Event Location Map"
                      ></iframe>
                    </div>
                    <div className="p-3 text-xs">
                      <p className="font-semibold text-gray-900 mb-1">{selectedEvent.location?.venue?.name || selectedEvent.location?.name}</p>
                      <p className="text-gray-600">{selectedEvent.location?.address?.street}</p>
                      <p className="text-gray-600">
                        {selectedEvent.location?.address?.city}, {selectedEvent.location?.address?.state} {selectedEvent.location?.address?.zipCode}
                      </p>
                    </div>
                  </div>
                )}

                {/* Venue Information */}
                {selectedEvent.location?.venue && (
                  <div className="bg-gray-50 rounded-lg p-3">
                    <h3 className="font-bold text-xs text-gray-800 mb-2 uppercase tracking-wide">Venue Details</h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Venue:</span>
                        <span className="font-medium text-gray-900">{selectedEvent.location.venue.name}</span>
                      </div>
                      {selectedEvent.location.venue.capacity && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Capacity:</span>
                          <span className="font-medium text-gray-900">{selectedEvent.location.venue.capacity}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Additional Images Gallery */}
            {selectedEvent.images && selectedEvent.images.length > 1 && (
              <div className="mt-4">
                <h3 className="font-bold text-xs text-gray-800 mb-2 uppercase tracking-wide">Event Gallery</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {selectedEvent.images.slice(0, 3).map((image, index) => (
                    <img 
                      key={index}
                      src={`https://codiantsolutions.com${image.url}`}
                      alt={image.alt || `Event image ${index + 1}`}
                      className="w-full h-20 object-contain bg-gray-100 rounded-lg"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer - Compact */}
        <div className="sticky bottom-0 border-t border-gray-200 p-3 bg-white">
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
            <div className="text-xs text-gray-500 text-center sm:text-left">
              Don't miss out!
            </div>
            <div className="flex gap-2 justify-center">
              <button 
                onClick={() => setShowEventPopup(false)}
                className="flex-1 bg-gray-200 text-gray-700 px-3 py-2 rounded text-xs font-medium hover:bg-gray-300 transition-colors sm:flex-none"
              >
                Close
              </button>
              <button 
                onClick={() => {
                  setShowEventPopup(false);
                  handleAddToCart(selectedEvent, { stopPropagation: () => {} });
                }}
                className="flex-1 bg-gray-600 text-white px-3 py-2 rounded text-xs font-medium hover:bg-gray-700 transition-colors sm:flex-none"
              >
                Add to Cart
              </button>
              <button 
                onClick={() => {
                  setShowEventPopup(false);
                  handleRegisterNow(selectedEvent, { stopPropagation: () => {} });
                }}
                className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-xs font-medium hover:bg-blue-700 transition-colors sm:flex-none"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50/70 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading events...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50/70 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Error Loading Events</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => fetchEvents(currentPage)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50/70 text-gray-800 w-full relative">
      <div className={`w-full px-4 py-12 max-w-7xl mx-auto transition-all duration-300 pt-24 md:pt-28 ${
        showEventPopup || showCategoryModal ? 'blur-sm brightness-90' : ''
      }`}>
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            RunIndia <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Events</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover premier running events across India's most spectacular locations
          </p>
        </div>

        {/* Events Grid */}
        <div className="mb-12">
          {events.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🏃‍♂️</div>
              <h3 className="text-2xl font-bold text-gray-700 mb-2">No Events Available</h3>
              <p className="text-gray-600 max-w-md mx-auto">
                There are no active events at the moment. Please check back later for new events.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => {
                  const registrationStatus = getRegistrationStatus(event);
                  const isRegistrationOpen = registrationStatus.status === 'open';
                  
                  return (
                    <div 
                      key={event._id} 
                      onClick={() => handleEventCardClick(event)}
                      className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                    >
                      <div className="relative h-48">
                        <img 
                          src={getEventImage(event)} 
                          alt={event.images?.[0]?.alt || event.title} 
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80';
                          }}
                        />
                        {/* Removed the favorite button from here */}
                        <div className={`absolute bottom-3 left-3 text-xs font-semibold px-2 py-1 rounded ${registrationStatus.class}`}>
                          {registrationStatus.text}
                        </div>
                      </div>

                      <div className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2 max-w-[70%]">
                            {getOrganizerLogo(event) && (
                              <div className="flex-shrink-0">
                                <img 
                                  src={getOrganizerLogo(event)} 
                                  alt={event.organizer?.name}
                                  className="w-8 h-8 rounded-lg object-contain border border-gray-200"
                                  onError={(e) => {
                                    e.target.style.display = 'none';
                                  }}
                                />
                              </div>
                            )}
                            <h3 className="font-bold text-lg leading-tight truncate">{event.title}</h3>
                          </div>
                        </div>
                        
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {event.shortDescription || event.description || `Join us for an exciting running event in ${event.location?.address?.city || event.location?.address?.state || 'India'}.`}
                          {event.location?.venue?.name && ` Hosted at ${event.location.venue.name}.`}
                        </p>
                        
                        <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                          <div className="flex items-center">
                            <HiLocationMarker className="w-3 h-3 text-blue-500 mr-1 flex-shrink-0" />
                            <span className="truncate">
                              {event.location?.address?.city}, {event.location?.address?.state}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <HiCalendar className="w-3 h-3 text-amber-500 mr-1 flex-shrink-0" />
                            <span>{formatDate(event.dates.startDate)}</span>
                          </div>
                          <div className="flex items-center">
                            <HiClock className="w-3 h-3 text-green-500 mr-1 flex-shrink-0" />
                            <span>{formatTime(event.dates.startDate)}</span>
                          </div>
                          <div className="flex items-center">
                            <HiUsers className="w-3 h-3 text-cyan-500 mr-1 flex-shrink-0" />
                            <span>{event.availableTickets || 0} spots</span>
                          </div>
                        </div>

                        <div className="flex justify-end gap-2">
                          <button 
                            onClick={(e) => handleAddToCart(event, e)}
                            disabled={!isRegistrationOpen}
                            className="bg-gray-600 text-white px-3 py-2 rounded text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700 transition-colors"
                          >
                            Add to Cart
                          </button>
                          <button 
                            onClick={(e) => handleRegisterNow(event, e)}
                            disabled={!isRegistrationOpen}
                            className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
                          >
                            Register
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center mt-8">
                  <div className="flex gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <button
                        key={page}
                        onClick={() => paginate(page)}
                        className={`w-8 h-8 rounded text-sm font-medium transition-colors ${
                          currentPage === page 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Event Details Popup */}
      {showEventPopup && selectedEvent && <EventDetailsPopup />}

      {/* Category Selection Modal */}
      {showCategoryModal && <CategorySelectionModal />}
    </div>
  );
};

export default Events;









// import React, { useState, useEffect } from 'react';
// import { 
//   HiCalendar, 
//   HiLocationMarker, 
//   HiClock, 
//   HiUsers,
//   HiHeart,
//   HiOutlineHeart,
//   HiTicket,
//   HiChevronDown,
//   HiChevronUp,
//   HiInformationCircle,
//   HiDownload,
//   HiBookmark
// } from 'react-icons/hi';
// import { motion, AnimatePresence } from 'framer-motion';

// const Events = () => {
//   const [events, setEvents] = useState([]);
//   const [favorites, setFavorites] = useState(new Set());
//   const [currentPage, setCurrentPage] = useState(1);
//   const [expandedEvent, setExpandedEvent] = useState(null);
//   const eventsPerPage = 9;

//   // Sample event data
//   useEffect(() => {
//     const sampleEvents = [
//       {
//         id: 1,
//         title: 'Mumbai Coastal Marathon',
//         location: 'Mumbai, Maharashtra',
//         date: '2023-12-10',
//         time: '6:00 AM',
//         distance: '42.2K',
//         participants: '10,000+',
//         image: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
//         category: 'marathon',
//         price: '₹1,499',
//         registrationOpen: true,
//         description: 'Run along the beautiful coastline of Mumbai with stunning views of the Arabian Sea. This iconic route takes you past Marine Drive, Gateway of India, and Bandra-Worli Sea Link.',
//         elevation: '120m',
//         difficulty: 'Moderate',
//         routeMap: 'https://example.com/route-map-mumbai',
//         sponsors: ['Tata', 'ASICS', 'Red Bull'],
//         highlights: ['Scenic coastal route', 'Professional timing', 'Finisher medal', 'Post-run breakfast', 'Live entertainment'],
//         registrationDeadline: '2023-12-03'
//       },
//       {
//         id: 2,
//         title: 'Bangalore Night Run',
//         location: 'Bengaluru, Karnataka',
//         date: '2023-11-25',
//         time: '7:00 PM',
//         distance: '10K',
//         participants: '5,000+',
//         image: 'https://images.unsplash.com/photo-1541531455306-a1008c85edd9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
//         category: '10k',
//         price: '₹899',
//         registrationOpen: true,
//         description: 'Experience the vibrant nightlife of Bangalore while running through illuminated streets. This unique event showcases the city\'s tech parks and urban landscape in a completely different light.',
//         elevation: '80m',
//         difficulty: 'Easy',
//         routeMap: 'https://example.com/route-map-bangalore',
//         sponsors: ['Infosys', 'Nike', 'BMW'],
//         highlights: ['Glow-in-the-dark accessories', 'Neon zones', 'DJ stations', 'Tech park routes', 'Midnight celebration'],
//         registrationDeadline: '2023-11-18'
//       },
//       {
//         id: 3,
//         title: 'Delhi Heritage Half Marathon',
//         location: 'New Delhi',
//         date: '2023-12-17',
//         time: '6:30 AM',
//         distance: '21.1K',
//         participants: '8,000+',
//         image: 'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80',
//         category: 'half-marathon',
//         price: '₹1,199',
//         registrationOpen: true,
//         description: 'Explore Delhi\'s rich heritage sites on this scenic half marathon route. Pass by India Gate, Rashtrapati Bhavan, Qutub Minar, and other historical landmarks.',
//         elevation: '150m',
//         difficulty: 'Moderate',
//         routeMap: 'https://example.com/route-map-delhi',
//         sponsors: ['Airtel', 'Maruti', 'Puma'],
//         highlights: ['Historical route', 'Cultural performances', 'Traditional refreshments', 'Photography points', 'Certified course'],
//         registrationDeadline: '2023-12-10'
//       },
//       {
//         id: 4,
//         title: 'Chennai Beach Run',
//         location: 'Chennai, Tamil Nadu',
//         date: '2023-11-30',
//         time: '5:30 AM',
//         distance: '5K',
//         participants: '3,000+',
//         image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
//         category: '5k',
//         price: '₹599',
//         registrationOpen: true,
//         description: 'A refreshing run along Marina Beach, perfect for beginners and families. Enjoy the cool sea breeze and beautiful sunrise as you run on the second longest urban beach in the world.',
//         elevation: '20m',
//         difficulty: 'Easy',
//         routeMap: 'https://example.com/route-map-chennai',
//         sponsors: ['Chennai Silks', 'Decathlon', 'Tanishq'],
//         highlights: ['Beashore route', 'Family friendly', 'Sunrise views', 'Cultural events', 'Local cuisine stalls'],
//         registrationDeadline: '2023-11-23'
//       },
//       {
//         id: 5,
//         title: 'Himalayan Ultra Marathon',
//         location: 'Manali, Himachal Pradesh',
//         date: '2024-01-15',
//         time: '5:00 AM',
//         distance: '50K',
//         participants: '2,000+',
//         image: 'https://images.unsplash.com/photo-1464822759849-e0e100921dae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
//         category: 'ultra',
//         price: '₹2,499',
//         registrationOpen: false,
//         description: 'Challenge yourself with this high-altitude ultra marathon in the majestic Himalayas. This demanding course takes you through mountain trails, forests, and remote villages with breathtaking views.',
//         elevation: '2,200m',
//         difficulty: 'Expert',
//         routeMap: 'https://example.com/route-map-himalaya',
//         sponsors: ['Himalaya Wellness', 'Columbia', 'Tata Tea'],
//         highlights: ['Mountain trails', 'High altitude challenge', 'Professional medical support', 'Scenic landscapes', 'Adventure experience'],
//         registrationDeadline: '2023-12-31'
//       },
//       {
//         id: 6,
//         title: 'Pune Hills Trail Run',
//         location: 'Pune, Maharashtra',
//         date: '2023-12-03',
//         time: '6:00 AM',
//         distance: '15K',
//         participants: '4,000+',
//         image: 'https://images.unsplash.com/photo-1456613820599-bfe244172af5?q=80&w=1174&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
//         category: 'trail',
//         price: '₹1,099',
//         registrationOpen: true,
//         description: 'A challenging trail run through the scenic hills surrounding Pune. This course offers a mix of technical trails, steep ascents, and rewarding views of the Sahyadri mountains.',
//         elevation: '450m',
//         difficulty: 'Challenging',
//         routeMap: 'https://example.com/route-map-pune',
//         sponsors: ['Bajaj', 'Skechers', 'Monster Energy'],
//         highlights: ['Technical trails', 'Mountain views', 'Natural terrain', 'Adventure challenge', 'Trail running community'],
//         registrationDeadline: '2023-11-26'
//       },
//       {
//         id: 7,
//         title: 'Kolkata Cultural Run',
//         location: 'Kolkata, West Bengal',
//         date: '2023-12-22',
//         time: '6:30 AM',
//         distance: '10K',
//         participants: '6,000+',
//         image: 'https://images.unsplash.com/photo-1582582494707-6d009a3c0454?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80',
//         category: '10k',
//         price: '₹899',
//         registrationOpen: true,
//         description: 'Experience the cultural heart of Kolkata on this vibrant running route. Pass by Howrah Bridge, Victoria Memorial, Park Street, and other iconic landmarks of the City of Joy.',
//         elevation: '40m',
//         difficulty: 'Easy',
//         routeMap: 'https://example.com/route-map-kolkata',
//         sponsors: ['ITC', 'Senco Gold', 'Pantaloons'],
//         highlights: ['Cultural landmarks', 'Traditional music', 'Local cuisine', 'Heritage sites', 'Community spirit'],
//         registrationDeadline: '2023-12-15'
//       },
//       {
//         id: 8,
//         title: 'Hyderabad City Marathon',
//         location: 'Hyderabad, Telangana',
//         date: '2024-01-07',
//         time: '5:30 AM',
//         distance: '42.2K',
//         participants: '9,000+',
//         image: 'https://images.unsplash.com/photo-1582582494707-6d009a3c0454?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80',
//         category: 'marathon',
//         price: '₹1,499',
//         registrationOpen: true,
//         description: 'Run through the historic and modern landmarks of Hyderabad. This route showcases the city\'s unique blend of ancient heritage and modern technology, from Charminar to HITEC City.',
//         elevation: '180m',
//         difficulty: 'Moderate',
//         routeMap: 'https://example.com/route-map-hyderabad',
//         sponsors: ['Microsoft', 'Hyundai', 'Adidas'],
//         highlights: ['Historic landmarks', 'Tech corridor', 'Professional organization', 'Local support', 'Biryani refreshments'],
//         registrationDeadline: '2023-12-31'
//       },
//       {
//         id: 9,
//         title: 'Goa Beach Fun Run',
//         location: 'Goa',
//         date: '2023-12-31',
//         time: '6:00 AM',
//         distance: '5K',
//         participants: '7,000+',
//         image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80',
//         category: '5k',
//         price: '₹799',
//         registrationOpen: true,
//         description: 'Welcome the new year with a fun run along Goa\'s beautiful beaches. This relaxed event is perfect for all fitness levels and includes post-run celebrations with music and local food.',
//         elevation: '30m',
//         difficulty: 'Easy',
//         routeMap: 'https://example.com/route-map-goa',
//         sponsors: ['Kingfisher', 'Goa Tourism', 'Vivo'],
//         highlights: ['Beach route', 'New Year celebration', 'Party atmosphere', 'Costume contest', 'Beach party'],
//         registrationDeadline: '2023-12-24'
//       }
//     ];
    
//     setEvents(sampleEvents);
//   }, []);

//   // Toggle favorite
//   const toggleFavorite = (id) => {
//     const newFavorites = new Set(favorites);
//     if (newFavorites.has(id)) {
//       newFavorites.delete(id);
//     } else {
//       newFavorites.add(id);
//     }
//     setFavorites(newFavorites);
//   };

//   // Toggle event details expansion
//   const toggleExpandEvent = (id) => {
//     if (expandedEvent === id) {
//       setExpandedEvent(null);
//     } else {
//       setExpandedEvent(id);
//     }
//   };

//   // Pagination
//   const indexOfLastEvent = currentPage * eventsPerPage;
//   const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
//   const currentEvents = events.slice(indexOfFirstEvent, indexOfLastEvent);
//   const totalPages = Math.ceil(events.length / eventsPerPage);

//   const paginate = (pageNumber) => setCurrentPage(pageNumber);

//   // Animation variants
//   const fadeIn = {
//     hidden: { opacity: 0, y: 20 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
//   };

//   const staggerContainer = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1
//       }
//     }
//   };

//   const eventCard = {
//     hidden: { opacity: 0, scale: 0.9 },
//     visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50/70 text-gray-800 relative overflow-hidden pt-20">
//       {/* Advanced background elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {/* Subtle SVG patterns */}
//         <svg className="absolute top-0 left-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
//             </pattern>
//             <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
//               <circle cx="2" cy="2" r="1" fill="currentColor" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#grid)" />
//           <rect width="100%" height="100%" fill="url(#dots)" />
//         </svg>

//         {/* Subtle gradient circles */}
//         <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-100/30 rounded-full"></div>
//         <div className="absolute bottom-1/3 -right-20 w-80 h-80 bg-cyan-100/30 rounded-full"></div>
//         <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-indigo-100/20 rounded-full"></div>
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         {/* Hero Section */}
//         <motion.div 
//           initial="hidden"
//           animate="visible"
//           variants={staggerContainer}
//           className="mb-16 text-center"
//         >
//           <motion.h1 
//             variants={fadeIn}
//             className="text-4xl md:text-5xl font-bold mb-6"
//           >
//             RunIndia <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Events</span>
//           </motion.h1>
//           <motion.p 
//             variants={fadeIn}
//             className="text-lg text-gray-600 max-w-3xl mx-auto mb-10"
//           >
//             Discover premier running events across India's most spectacular locations. 
//             From coastal marathons to mountain trails, find your next challenge with professional organization and unforgettable experiences.
//           </motion.p>
//         </motion.div>

//         {/* Events Grid */}
//         <motion.div 
//           initial="hidden"
//           animate="visible"
//           variants={staggerContainer}
//           className="mb-16"
//         >
//           {currentEvents.length > 0 ? (
//             <>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 <AnimatePresence>
//                   {currentEvents.map((event) => (
//                     <motion.div
//                       key={event.id}
//                       variants={eventCard}
//                       layout
//                       className="relative group"
//                     >
//                       <div className="relative bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm group-hover:shadow-md transition-all duration-300 h-full flex flex-col">
//                         {/* Event Image */}
//                         <div className="relative h-48">
//                           <img 
//                             src={event.image} 
//                             alt={event.title}
//                             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
//                           />
                          
//                           {/* Favorite Button */}
//                           <button 
//                             className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center shadow-sm hover:bg-rose-50 transition-colors"
//                             onClick={() => toggleFavorite(event.id)}
//                           >
//                             {favorites.has(event.id) ? (
//                               <HiHeart className="w-5 h-5 text-rose-500" />
//                             ) : (
//                               <HiOutlineHeart className="w-5 h-5 text-gray-600" />
//                             )}
//                           </button>
                          
//                           {/* Registration Status */}
//                           <div className={`absolute bottom-4 left-4 text-xs font-bold px-3 py-1 rounded-full ${
//                             event.registrationOpen 
//                               ? 'bg-emerald-100 text-emerald-800' 
//                               : 'bg-rose-100 text-rose-800'
//                           }`}>
//                             {event.registrationOpen ? 'Registration Open' : 'Registration Closed'}
//                           </div>
//                         </div>
                        
//                         {/* Event Content */}
//                         <div className="p-5 flex-1 flex flex-col">
//                           <div className="flex justify-between items-start mb-2">
//                             <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
//                               {event.title}
//                             </h3>
//                             <div className="font-bold text-blue-600 whitespace-nowrap ml-4">
//                               {event.price}
//                             </div>
//                           </div>
                          
//                           <p className="text-gray-600 mb-4 text-sm line-clamp-2">
//                             {event.description}
//                           </p>
                          
//                           <div className="grid grid-cols-2 gap-3 mb-5">
//                             <div className="flex items-center text-sm text-gray-600">
//                               <HiLocationMarker className="w-4 h-4 text-blue-500 mr-2 flex-shrink-0" />
//                               <span className="truncate">{event.location}</span>
//                             </div>
                            
//                             <div className="flex items-center text-sm text-gray-600">
//                               <HiCalendar className="w-4 h-4 text-amber-500 mr-2 flex-shrink-0" />
//                               {new Date(event.date).toLocaleDateString('en-IN', { 
//                                 day: 'numeric', 
//                                 month: 'short', 
//                                 year: 'numeric' 
//                               })}
//                             </div>
                            
//                             <div className="flex items-center text-sm text-gray-600">
//                               <HiClock className="w-4 h-4 text-emerald-500 mr-2 flex-shrink-0" />
//                               {event.time}
//                             </div>
                            
//                             <div className="flex items-center text-sm text-gray-600">
//                               <HiUsers className="w-4 h-4 text-cyan-500 mr-2 flex-shrink-0" />
//                               {event.participants}
//                             </div>
//                           </div>

//                           {/* Expandable Details */}
//                           <AnimatePresence>
//                             {expandedEvent === event.id && (
//                               <motion.div 
//                                 initial={{ opacity: 0, height: 0 }}
//                                 animate={{ opacity: 1, height: 'auto' }}
//                                 exit={{ opacity: 0, height: 0 }}
//                                 transition={{ duration: 0.3 }}
//                                 className="mb-5 border-t border-gray-100 pt-4"
//                               >
//                                 <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
//                                   <HiInformationCircle className="text-blue-500 mr-2" />
//                                   Event Details
//                                 </h4>
                                
//                                 <div className="grid grid-cols-2 gap-4 text-sm">
//                                   <div>
//                                     <span className="font-medium text-gray-700">Distance:</span> {event.distance}
//                                   </div>
//                                   <div>
//                                     <span className="font-medium text-gray-700">Elevation:</span> {event.elevation}
//                                   </div>
//                                   <div>
//                                     <span className="font-medium text-gray-700">Difficulty:</span> {event.difficulty}
//                                   </div>
//                                   <div>
//                                     <span className="font-medium text-gray-700">Registration Deadline:</span> {new Date(event.registrationDeadline).toLocaleDateString('en-IN')}
//                                   </div>
//                                 </div>
                                
//                                 <div className="mt-4">
//                                   <span className="font-medium text-gray-700">Highlights:</span>
//                                   <ul className="mt-2 grid grid-cols-2 gap-2">
//                                     {event.highlights.map((highlight, index) => (
//                                       <li key={index} className="flex items-center text-sm">
//                                         <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
//                                         {highlight}
//                                       </li>
//                                     ))}
//                                   </ul>
//                                 </div>
                                
//                                 <div className="mt-4">
//                                   <span className="font-medium text-gray-700">Sponsored by:</span>
//                                   <div className="flex flex-wrap gap-2 mt-2">
//                                     {event.sponsors.map((sponsor, index) => (
//                                       <span key={index} className="px-3 py-1 bg-gray-100 rounded-full text-xs">
//                                         {sponsor}
//                                       </span>
//                                     ))}
//                                   </div>
//                                 </div>
                                
//                                 <div className="mt-4 flex gap-3">
//                                   <button className="flex items-center text-blue-600 text-sm font-medium">
//                                     <HiDownload className="mr-1" />
//                                     Route Map
//                                   </button>
//                                   <button className="flex items-center text-blue-600 text-sm font-medium">
//                                     <HiBookmark className="mr-1" />
//                                     Save for Later
//                                   </button>
//                                 </div>
//                               </motion.div>
//                             )}
//                           </AnimatePresence>
                          
//                           <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
//                             <button 
//                               className="text-blue-600 text-sm font-medium flex items-center"
//                               onClick={() => toggleExpandEvent(event.id)}
//                             >
//                               {expandedEvent === event.id ? (
//                                 <>
//                                   Less Details <HiChevronUp className="ml-1" />
//                                 </>
//                               ) : (
//                                 <>
//                                   More Details <HiChevronDown className="ml-1" />
//                                 </>
//                               )}
//                             </button>
                            
//                             <button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-4 py-2 rounded-lg font-medium flex items-center shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//                               disabled={!event.registrationOpen}>
//                               Register Now
//                               <HiTicket className="ml-2" />
//                             </button>
//                           </div>
//                         </div>
//                       </div>
//                     </motion.div>
//                   ))}
//                 </AnimatePresence>
//               </div>
              
//               {/* Pagination */}
//               {totalPages > 1 && (
//                 <div className="flex justify-center mt-12">
//                   <div className="flex items-center gap-2">
//                     {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
//                       <button
//                         key={page}
//                         onClick={() => paginate(page)}
//                         className={`w-10 h-10 rounded-lg font-medium transition-all ${
//                           currentPage === page
//                             ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-sm'
//                             : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-300'
//                         }`}
//                       >
//                         {page}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </>
//           ) : (
//             <div className="text-center py-16 bg-white/90 backdrop-blur-sm rounded-xl border border-gray-100 shadow-sm">
//               <h3 className="text-2xl font-bold text-gray-700 mb-2">No events available</h3>
//               <p className="text-gray-600 max-w-md mx-auto">
//                 Check back later for new running events.
//               </p>
//             </div>
//           )}
//         </motion.div>

//         {/* CTA Section */}
//         <motion.div 
//           initial="hidden"
//           animate="visible"
//           variants={fadeIn}
//           className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-8 text-center text-white shadow-sm"
//         >
//           <h2 className="text-2xl font-bold mb-4">Stay Updated with New Events</h2>
//           <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
//             Sign up for our newsletter to be the first to know about upcoming runs in your city.
//           </p>
          
//           <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-2xl mx-auto">
//             <input
//               type="email"
//               placeholder="Enter your email address"
//               className="flex-1 px-4 py-3 rounded-lg border border-blue-400 bg-blue-500/50 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
//             />
//             <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
//               Subscribe Now
//             </button>
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default Events;