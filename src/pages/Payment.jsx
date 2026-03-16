import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { HiTag, HiCheckCircle, HiXCircle, HiTicket, HiUsers, HiCalendar, HiLocationMarker, HiCreditCard, HiLockClosed } from 'react-icons/hi';

const Payment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { event, ticketType, selectedSlots, selectedSeats, participantsData, participantCount, totalAmount } = state || {};
  
  const [promoCodes, setPromoCodes] = useState([]);
  const [selectedPromoCode, setSelectedPromoCode] = useState(null);
  const [appliedPromoCode, setAppliedPromoCode] = useState(null);
  const [promoInput, setPromoInput] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [showPromoInput, setShowPromoInput] = useState(false);
  const [promoError, setPromoError] = useState('');
  
  // Billing form state
  const [billingInfo, setBillingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'India'
    }
  });

  const token = localStorage.getItem("token");

  // Get current price for ticket
  const getCurrentPrice = (ticket) => {
    if (!ticket?.pricing?.tierPricing) return ticket?.pricing?.basePrice || 0;
    
    const currentTier = ticket.pricing.tierPricing.find(tier => 
      tier.quantity > tier.sold
    ) || ticket.pricing.tierPricing[0];
    
    return currentTier ? currentTier.price : (ticket?.pricing?.basePrice || 0);
  };

  // Calculate base amount
  const baseAmount = totalAmount || (ticketType ? (getCurrentPrice(ticketType) * participantCount) : 0);
  const finalAmount = baseAmount - discountAmount;
  const pricePerParticipant = baseAmount / (participantCount || 1);

  // Fetch promo codes
  useEffect(() => {
    const fetchPromoCodes = async () => {
      if (!event?._id) {
        setError('Event information not available');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`https://codiantsolutions.com/api/promo-codes/event/${event._id}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        const currentDate = new Date();
        const validPromoCodes = Array.isArray(data) ? data.filter(promo => 
          promo.status === 'active' &&
          new Date(promo.validity.validFrom) <= currentDate &&
          new Date(promo.validity.validTo) >= currentDate
        ) : [];
        setPromoCodes(validPromoCodes);
      } catch (err) {
        console.error('Error fetching promo codes:', err);
        setError('Failed to load promo codes');
      } finally {
        setLoading(false);
      }
    };

    fetchPromoCodes();
  }, [event, token]);

  // Handle promo code application
  const applyPromoCode = (code = null) => {
    setPromoError('');
    
    const promoCodeToApply = code || promoInput.trim();
    
    if (!promoCodeToApply) {
      setPromoError('Please enter a promo code');
      return;
    }

    const promo = promoCodes.find(p => 
      p.code.toLowerCase() === promoCodeToApply.toLowerCase()
    );

    if (!promo) {
      setPromoError('Invalid promo code');
      return;
    }

    // Check validity dates
    const now = new Date();
    const validFrom = new Date(promo.validity.validFrom);
    const validTo = new Date(promo.validity.validTo);

    if (now < validFrom) {
      setPromoError(`This promo code will be valid from ${formatDate(promo.validity.validFrom)}`);
      return;
    }

    if (now > validTo) {
      setPromoError('This promo code has expired');
      return;
    }

    // Check minimum order value
    if (baseAmount < promo.restrictions.minOrderValue) {
      setPromoError(`Minimum order value of ₹${promo.restrictions.minOrderValue} required for this promo`);
      return;
    }

    // Check if promo code applies to this ticket type
    const isApplicableToTicket = promo.restrictions.ticketTypes.some(
      ticket => ticket._id === ticketType._id
    );

    if (!isApplicableToTicket) {
      setPromoError('This promo code is not applicable to your selected ticket type');
      return;
    }

    // Calculate discount
    let discount = 0;
    if (promo.type === 'percentage') {
      discount = (baseAmount * promo.value) / 100;
      // Apply max discount limit if set
      if (promo.restrictions.maxDiscount && discount > promo.restrictions.maxDiscount) {
        discount = promo.restrictions.maxDiscount;
      }
    } else if (promo.type === 'fixed_amount') {
      discount = promo.value;
      // Apply max discount limit if set
      if (promo.restrictions.maxDiscount && discount > promo.restrictions.maxDiscount) {
        discount = promo.restrictions.maxDiscount;
      }
    }

    // Ensure discount doesn't exceed order amount
    if (discount > baseAmount) {
      discount = baseAmount;
    }

    setAppliedPromoCode({
      ...promo,
      discount,
      originalAmount: baseAmount,
      finalAmount: baseAmount - discount
    });
    setDiscountAmount(discount);
    setPromoInput('');
    setShowPromoInput(false);
    setPromoError('');
  };

  // Remove applied promo code
  const removePromoCode = () => {
    setAppliedPromoCode(null);
    setDiscountAmount(0);
  };

  // Handle billing info changes
  const handleBillingChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setBillingInfo(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setBillingInfo(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  // Validate billing information
  const validateBillingInfo = () => {
    const requiredFields = [
      'firstName', 'lastName', 'email',
      'address.street', 'address.city', 'address.state', 'address.zipCode'
    ];

    for (const field of requiredFields) {
      const value = field.includes('.') 
        ? billingInfo[field.split('.')[0]][field.split('.')[1]]
        : billingInfo[field];

      if (!value || value.trim() === '') {
        alert(`Please fill in all required billing information: ${field}`);
        return false;
      }
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(billingInfo.email)) {
      alert('Please enter a valid email address');
      return false;
    }

    return true;
  };

  // Prepare order data for API with seat information
 // Prepare order data for API with seat information
const prepareOrderData = () => {
  // Extract required fields from participants data and assign seats
  const attendees = participantsData.map((participant, index) => {
    // Get the seat for this participant
    const seat = selectedSeats[index];
    
    // Create customFields object - move all non-standard fields here
    const customFields = {};
    
    // Default values
    let firstName = '';
    let lastName = '';
    let email = '';

    // Extract values based on common field names or patterns
    Object.keys(participant).forEach(key => {
      const value = participant[key];
      
      // Check for firstName patterns
      if (key.toLowerCase().includes('firstname') || key.toLowerCase().includes('first_name') || key === 'firstName') {
        firstName = value;
      }
      // Check for lastName patterns  
      else if (key.toLowerCase().includes('lastname') || key.toLowerCase().includes('last_name') || key === 'lastName') {
        lastName = value;
      }
      // Check for email patterns
      else if (key.toLowerCase().includes('email') || key === 'email') {
        email = value;
      }
      else {
        // All other fields go to customFields
        customFields[key] = value;
      }
    });

    // If we couldn't find the fields, use fallbacks
    // Use the first field value as firstName if not found
    if (!firstName && Object.keys(participant).length > 0) {
      const firstKey = Object.keys(participant)[0];
      firstName = participant[firstKey] || `Participant${index + 1}`;
    }

    return {
      firstName: firstName || `Participant${index + 1}`,
      lastName: lastName || '',
      email: email || billingInfo.email, // Fallback to billing email
      seat: {
        row: seat?.row || '',
        number: seat?.number || 0
      },
      customFields: customFields
    };
  });

  const orderData = {
    eventId: event._id,
    items: [
      {
        ticketTypeId: ticketType._id,
        ticketTypeName: `${ticketType.category} Pass`,
        quantity: participantCount,
        unitPrice: pricePerParticipant,
        attendees: attendees
      }
    ],
    billing: billingInfo,
    promoCode: appliedPromoCode ? appliedPromoCode._id : null
  };

  console.log('Prepared Order Data:', orderData);
  return orderData;
};

  // Validate order data before sending
  // Validate order data before sending
const validateOrderData = (orderData) => {
  const errors = [];

  // Check billing info
  if (!orderData.billing.firstName?.trim()) {
    errors.push('• Billing First Name is required');
  }
  if (!orderData.billing.email?.trim()) {
    errors.push('• Billing Email is required');
  } else if (!isValidEmail(orderData.billing.email)) {
    errors.push('• Billing Email is invalid');
  }

  // Check attendees - be more flexible about email requirement
  orderData.items[0].attendees.forEach((attendee, index) => {
    if (!attendee.firstName?.trim()) {
      errors.push(`• First Name for Participant ${index + 1} is required`);
    }
    
    // Only require email if it's a required field in the form
    // Or use billing email as fallback
    if (!attendee.email?.trim()) {
      // Use billing email as fallback instead of throwing error
      attendee.email = orderData.billing.email;
    } else if (!isValidEmail(attendee.email)) {
      errors.push(`• Email for Participant ${index + 1} is invalid`);
    }
  });

  return errors;
};

  // Email validation
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Create order and navigate to payment modal
  const handleConfirmOrder = async () => {
    if (!validateBillingInfo()) return;

    setProcessing(true);

    try {
      const orderData = prepareOrderData();
      
      // Validate required fields before sending
      const validationErrors = validateOrderData(orderData);
      if (validationErrors.length > 0) {
        alert(`Please fill in all required fields:\n${validationErrors.join('\n')}`);
        setProcessing(false);
        return;
      }

      console.log('Creating order with data:', orderData);

      const response = await fetch('https://codiantsolutions.com/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });

      const responseData = await response.json();

      if (!response.ok) {
        console.error('API Error Response:', responseData);
        throw new Error(responseData.message || `HTTP error! status: ${response.status}`);
      }

      console.log('Order created successfully:', responseData);

      // Navigate to payment modal with order details
      navigate('/payment-modal', { 
        state: { 
          order: responseData,
          event, 
          ticketType, 
          selectedSlots, 
          selectedSeats,
          participantsData,
          baseAmount,
          totalAmount: finalAmount,
          appliedPromo: appliedPromoCode
        } 
      });
      
    } catch (err) {
      console.error('Error creating order:', err);
      alert(`Order creation failed: ${error.message}`);
    } finally {
      setProcessing(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  if (!event || !ticketType || !participantsData) {
    navigate('/events');
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50/70 pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading payment details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50/70 pt-20">
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Complete Your <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Payment</span>
          </h1>
          <p className="text-gray-600 text-sm">Secure payment for your event registration</p>
        </div>

        {/* Two-Column Card Layout */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {/* Event Header */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-5 text-white">
            <div className="flex items-center gap-3">
              <HiTicket className="w-6 h-6" />
              <div>
                <h2 className="text-xl font-bold">{event.title}</h2>
                <p className="text-blue-100 text-base">{ticketType.category} Pass</p>
              </div>
            </div>
          </div>

          {/* Two Column Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Column - Event & Booking Details */}
            <div className="p-6 border-r border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Booking Details</h3>
              
              {/* Event Information */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <HiCalendar className="w-4 h-4 text-blue-500" />
                  <div>
                    <p className="font-medium text-gray-700 text-sm">Event Date & Time</p>
                    <p className="text-gray-600 text-sm">
                      {formatDate(event.dates.startDate)} at {formatTime(event.dates.startDate)}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <HiLocationMarker className="w-4 h-4 text-green-500" />
                  <div>
                    <p className="font-medium text-gray-700 text-sm">Venue</p>
                    <p className="text-gray-600 text-sm">
                      {event.location?.venue?.name || 'TBA'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Participants Section with Seat Information */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <HiUsers className="w-4 h-4 text-purple-500" />
                  <span className="font-semibold text-gray-700 text-sm">Participants ({participantsData.length})</span>
                </div>
                <div className="space-y-2">
                  {participantsData.map((participant, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div>
                        <span className="font-medium text-gray-800 text-sm">
                          Participant {index + 1}
                        </span>
                        {participant.firstName && (
                          <span className="text-gray-600 text-sm ml-2">• {participant.firstName} {participant.lastName}</span>
                        )}
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded font-medium">
                          {selectedSeats?.[index]?.id || `Auto-${index + 1}`}
                        </span>
                        <p className="text-xs text-gray-500 mt-1">
                          Row {selectedSeats?.[index]?.row}, Seat {selectedSeats?.[index]?.number}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing Breakdown */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <h4 className="font-semibold text-blue-800 text-sm mb-2">Pricing Breakdown</h4>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-blue-700">Price per participant:</span>
                    <span className="font-medium">₹{pricePerParticipant.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Number of participants:</span>
                    <span className="font-medium">{participantsData.length}</span>
                  </div>
                  <div className="border-t border-blue-200 pt-1 mt-1">
                    <div className="flex justify-between font-semibold">
                                            <span className="text-blue-800">Base Amount:</span>
                      <span>₹{baseAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Billing Information */}
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Billing Information</h3>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        First Name *
                      </label>
                      <input
                        type="text"
                        value={billingInfo.firstName}
                        onChange={(e) => handleBillingChange('firstName', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        value={billingInfo.lastName}
                        onChange={(e) => handleBillingChange('lastName', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={billingInfo.email}
                      onChange={(e) => handleBillingChange('email', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Street Address *
                    </label>
                      <input
                        type="text"
                        value={billingInfo.address.street}
                        onChange={(e) => handleBillingChange('address.street', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        required
                      />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        value={billingInfo.address.city}
                        onChange={(e) => handleBillingChange('address.city', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        State *
                      </label>
                      <input
                        type="text"
                        value={billingInfo.address.state}
                        onChange={(e) => handleBillingChange('address.state', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        ZIP Code *
                      </label>
                      <input
                        type="text"
                        value={billingInfo.address.zipCode}
                        onChange={(e) => handleBillingChange('address.zipCode', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Country *
                      </label>
                      <input
                        type="text"
                        value={billingInfo.address.country}
                        onChange={(e) => handleBillingChange('address.country', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        required
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Payment Summary */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Payment Summary</h3>
              
              <div className="space-y-5">
                {/* Base Amount */}
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-700 font-medium text-sm">Base Amount</span>
                  <span className="font-semibold text-sm">₹{baseAmount.toLocaleString()}</span>
                </div>

                {/* Promo Code Section */}
                <div>
                  {!appliedPromoCode ? (
                    <>
                      {!showPromoInput ? (
                        <div className="space-y-3">
                          <button
                            onClick={() => setShowPromoInput(true)}
                            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium w-full justify-center py-2 border border-dashed border-blue-200 rounded-lg hover:border-blue-300 transition-colors text-sm"
                            disabled={loading}
                          >
                            <HiTag className="w-4 h-4" />
                            {loading ? 'Loading Offers...' : 'Apply Promo Code'}
                          </button>
                          
                          {/* Available Promo Codes */}
                          {promoCodes.length > 0 && (
                            <div className="space-y-2">
                              <p className="text-xs text-gray-600 text-center">Available Offers:</p>
                              <div className="grid gap-1">
                                {promoCodes.map((promo) => (
                                  <button
                                    key={promo._id}
                                    onClick={() => applyPromoCode(promo.code)}
                                    className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors group text-left"
                                  >
                                    <div>
                                      <div className="font-medium text-green-800 text-xs">
                                        {promo.code}
                                      </div>
                                      <div className="text-green-600 text-xs">
                                        {promo.type === 'percentage' 
                                          ? `${promo.value}% OFF` 
                                          : `₹${promo.value} OFF`
                                        }
                                        {promo.restrictions?.minOrderValue > 0 && (
                                          <span className="text-green-500"> • Min. ₹{promo.restrictions.minOrderValue}</span>
                                        )}
                                      </div>
                                    </div>
                                    <div className="bg-green-600 text-white px-2 py-1 rounded text-xs font-medium group-hover:bg-green-700 whitespace-nowrap ml-2">
                                      APPLY
                                    </div>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={promoInput}
                              onChange={(e) => setPromoInput(e.target.value)}
                              placeholder="Enter promo code"
                              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none"
                              onKeyPress={(e) => e.key === 'Enter' && applyPromoCode()}
                            />
                            <button
                              onClick={() => applyPromoCode()}
                              className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 whitespace-nowrap"
                            >
                              Apply
                            </button>
                          </div>
                          {promoError && (
                            <div className="flex items-center gap-1 text-red-500 text-xs">
                              <HiXCircle className="w-3 h-3" />
                              {promoError}
                            </div>
                          )}
                          <button
                            onClick={() => {
                              setShowPromoInput(false);
                              setPromoError('');
                            }}
                            className="w-full border border-gray-300 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-50"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-3">
                      <div className="flex justify-between items-center mb-1">
                        <div className="flex items-center gap-1">
                          <HiCheckCircle className="w-4 h-4 text-green-600" />
                          <span className="font-semibold text-green-800 text-sm">
                            Promo Applied
                          </span>
                        </div>
                        <button
                          onClick={removePromoCode}
                          className="text-green-600 hover:text-green-800 font-medium text-xs flex items-center gap-1"
                        >
                          <HiXCircle className="w-3 h-3" />
                          Remove
                        </button>
                      </div>
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="text-green-700 font-medium text-sm">{appliedPromoCode.code}</div>
                          <div className="text-green-600 text-xs">
                            {appliedPromoCode.type === 'percentage' 
                              ? `${appliedPromoCode.value}% discount applied`
                              : `₹${appliedPromoCode.value} discount applied`
                            }
                          </div>
                        </div>
                        <div className="text-green-700 font-bold text-sm">
                          -₹{appliedPromoCode.discount.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Discount Amount */}
                {appliedPromoCode && (
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-gray-700 font-medium text-sm">Discount</span>
                    <span className="font-semibold text-green-600 text-sm">
                      -₹{discountAmount.toLocaleString()}
                    </span>
                  </div>
                )}

                {/* Total Amount */}
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-base font-bold text-gray-800">Total Amount</span>
                    <div className="text-right">
                      {appliedPromoCode && (
                        <div className="text-xs text-gray-500 line-through mb-1">
                          ₹{baseAmount.toLocaleString()}
                        </div>
                      )}
                      <div className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                        ₹{finalAmount.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  
                  {appliedPromoCode && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 text-center mt-2">
                      <div className="text-xs font-semibold text-blue-700">
                        🎉 You saved ₹{appliedPromoCode.discount.toLocaleString()}!
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Order Button */}
                <button
                  onClick={handleConfirmOrder}
                  disabled={processing || finalAmount <= 0}
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 rounded-lg font-semibold text-base hover:from-blue-700 hover:to-cyan-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md flex items-center justify-center gap-2"
                >
                  {processing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Creating Order...
                    </>
                  ) : (
                    `Confirm Order - ₹${finalAmount.toLocaleString()}`
                  )}
                </button>

                {/* Security Badges */}
                <div className="text-center pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-center gap-3 text-gray-500 text-xs mb-1">
                    <HiLockClosed className="w-3 h-3 text-green-500" />
                    <span>Secure Payment</span>
                    <span>•</span>
                    <span>SSL Encrypted</span>
                  </div>
                  <p className="text-xs text-gray-500">
                    By proceeding, you agree to our Terms & Conditions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Support Info */}
        <div className="mt-4 bg-white rounded-lg border border-gray-200 p-3 text-center">
          <p className="text-xs text-gray-600">
            Need help? Contact support at{' '}
            <a href="mailto:support@codiantsolutions.com" className="text-blue-600 hover:underline font-medium">
              support@codiantsolutions.com
            </a>
          </p>
        </div>
      </div>

      {/* Processing Overlay */}
      {processing && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 text-center max-w-sm mx-4 shadow-lg">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Creating Order</h3>
            <p className="text-gray-600 text-sm">Please wait while we prepare your order...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payment;