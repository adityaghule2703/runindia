import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  HiCalendar, 
  HiLocationMarker, 
  HiUsers,
  HiX,
  HiTicket,
  HiTag,
  HiUser,
  HiMail,
  HiHome,
  HiChevronDown,
  HiChevronUp,
  HiCheck,
  HiExclamation,
  HiClock,
  HiShieldCheck,
  HiMenu,
  HiArrowLeft
} from 'react-icons/hi';

const Registration = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { event, ticketType, selectedSlots, selectedSeats, participantCount, totalAmount, fromCart } = state || {};
  
  const [currentParticipant, setCurrentParticipant] = useState(0);
  const [participantsData, setParticipantsData] = useState([]);
  const [showSummary, setShowSummary] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [formFields, setFormFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);
  
  // New states for checkout popup and promo codes
  const [showCheckoutPopup, setShowCheckoutPopup] = useState(false);
  const [promoCodes, setPromoCodes] = useState([]);
  const [validPromoCodes, setValidPromoCodes] = useState([]);
  const [selectedPromoCode, setSelectedPromoCode] = useState(null);
  const [appliedPromoCode, setAppliedPromoCode] = useState(null);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [finalAmount, setFinalAmount] = useState(totalAmount);
  const [promoCodeError, setPromoCodeError] = useState('');
  const [showPromoCodeList, setShowPromoCodeList] = useState(false);
  const [loadingPromoCodes, setLoadingPromoCodes] = useState(false);
  const [userPromoUsage, setUserPromoUsage] = useState({});

  // Mobile-specific states
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [showMobileHeader, setShowMobileHeader] = useState(true);

  // Billing information state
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

  // Handle responsive layout
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Scroll to top when step changes (participant to billing)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [showSummary]);

  // Scroll to top when participant changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentParticipant]);

  // SVG Background component with green theme
  const SVGBackground = () => (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <svg 
        className="absolute w-full h-full opacity-10"
        viewBox="0 0 1200 800"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d1fae5" />
            <stop offset="50%" stopColor="#a7f3d0" />
            <stop offset="100%" stopColor="#10b981" />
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

  // Initialize participants data
  useEffect(() => {
    if (participantCount > 0) {
      const initialData = Array(participantCount).fill().map(() => ({
        firstName: '',
        lastName: '',
        email: '',
        customFields: {}
      }));
      setParticipantsData(initialData);
    }
  }, [participantCount]);

  // Fetch form fields from API
  useEffect(() => {
    const fetchFormFields = async () => {
      if (!event?._id) {
        setError('Event information not available');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`https://codiantsolutions.com/api/user/events/${event._id}/forms`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success && data.forms && data.forms.length > 0) {
          const fields = data.forms[0].fields || [];
          setFormFields(fields);
        } else {
          throw new Error('No form fields available for this event');
        }
      } catch (err) {
        console.error('Error fetching form fields:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFormFields();
  }, [event, token]);

  // Check if user is first-time user
  const checkIfFirstTimeUser = async () => {
    try {
      const response = await fetch('https://codiantsolutions.com/api/user/orders/has-previous-orders', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        return !data.hasPreviousOrders;
      }
      return true; // Assume first-time if we can't verify
    } catch (error) {
      console.error('Error checking user order history:', error);
      return true; // Assume first-time if error
    }
  };

  // Validate promo code against all restrictions
  const validatePromoCode = async (promoCode) => {
    const now = new Date();
    const validFrom = new Date(promoCode.validity.validFrom);
    const validTo = new Date(promoCode.validity.validTo);
    const restrictions = promoCode.restrictions || {};

    // Check status
    if (promoCode.status !== 'active') {
      return { isValid: false, reason: 'This promo code is not active' };
    }

    // Check validity period
    if (now < validFrom) {
      return { isValid: false, reason: `This promo code is not valid until ${validFrom.toLocaleDateString()}` };
    }

    if (now > validTo) {
      return { isValid: false, reason: 'This promo code has expired' };
    }

    // Check minimum order value
    if (restrictions.minOrderValue && totalAmount < restrictions.minOrderValue) {
      return { 
        isValid: false, 
        reason: `Minimum order value of ₹${restrictions.minOrderValue} required` 
      };
    }

    // Check usage limit
    if (restrictions.usageLimit && restrictions.usageCount >= restrictions.usageLimit) {
      return { isValid: false, reason: 'This promo code has reached its usage limit' };
    }

    // Check user limit
    if (restrictions.userLimit) {
      const userUsage = userPromoUsage[promoCode._id] || 0;
      if (userUsage >= restrictions.userLimit) {
        return { isValid: false, reason: 'You have reached the usage limit for this promo code' };
      }
    }

    // Check ticket type restrictions
    if (restrictions.ticketTypes && restrictions.ticketTypes.length > 0) {
      const allowedTicketTypeIds = restrictions.ticketTypes.map(t => t._id);
      if (!allowedTicketTypeIds.includes(ticketType._id)) {
        return { isValid: false, reason: 'This promo code is not valid for the selected ticket type' };
      }
    }

    // Check first-time users only restriction
    if (restrictions.firstTimeUsersOnly) {
      const isFirstTimeUser = await checkIfFirstTimeUser();
      if (!isFirstTimeUser) {
        return { isValid: false, reason: 'This promo code is only for first-time users' };
      }
    }

    return { isValid: true };
  };

  // Fetch and validate promo codes
  useEffect(() => {
    const fetchAndValidatePromoCodes = async () => {
      if (!showCheckoutPopup || !event?._id) return;

      try {
        setLoadingPromoCodes(true);
        setPromoCodeError('');
        
        const response = await fetch(`https://codiantsolutions.com/api/promo-codes/event/${event._id}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const responseData = await response.json();
        const allPromoCodes = Array.isArray(responseData) ? responseData : [];
        
        // Validate each promo code
        const validationResults = await Promise.all(
          allPromoCodes.map(async (promoCode) => {
            const validation = await validatePromoCode(promoCode);
            return { ...promoCode, validation };
          })
        );

        // Separate valid and invalid promo codes
        const validCodes = validationResults.filter(result => result.validation.isValid);
        const invalidCodes = validationResults.filter(result => !result.validation.isValid);

        console.log('Valid promo codes:', validCodes);
        console.log('Invalid promo codes:', invalidCodes);

        setPromoCodes(allPromoCodes);
        setValidPromoCodes(validCodes);
        
      } catch (err) {
        console.error('Error fetching promo codes:', err);
        setPromoCodeError('Failed to load promo codes');
      } finally {
        setLoadingPromoCodes(false);
      }
    };

    fetchAndValidatePromoCodes();
  }, [showCheckoutPopup, event, token, totalAmount, ticketType]);

  // Update final amount when totalAmount or discount changes
  useEffect(() => {
    setFinalAmount(totalAmount - discountAmount);
  }, [totalAmount, discountAmount]);

  // Update participant data
  const updateParticipantData = (index, field, value, isCustomField = false) => {
    const newData = [...participantsData];
    
    if (isCustomField) {
      newData[index] = {
        ...newData[index],
        customFields: {
          ...newData[index].customFields,
          [field]: value
        }
      };
    } else {
      newData[index] = {
        ...newData[index],
        [field]: value
      };
    }
    
    setParticipantsData(newData);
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

  const handleNext = () => {
    if (currentParticipant < participantCount - 1) {
      setCurrentParticipant(currentParticipant + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleBack = () => {
    if (currentParticipant > 0) {
      setCurrentParticipant(currentParticipant - 1);
    } else {
      navigate('/slot-booking', { state: { event, ticketType } });
    }
  };

  // Check if current participant form is valid
  const isParticipantFormValid = () => {
    const currentData = participantsData[currentParticipant] || {};
    
    if (!currentData.firstName?.trim()) return false;
    if (!currentData.lastName?.trim()) return false;
    if (!currentData.email?.trim()) return false;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(currentData.email)) return false;
    
    const requiredFields = formFields.filter(field => field.required || field.validation?.required);
    for (const field of requiredFields) {
      if (!currentData.customFields?.[field.fieldId] || 
          currentData.customFields[field.fieldId].toString().trim() === '') {
        return false;
      }
    }
    
    return true;
  };

  // Check if billing form is valid
  const isBillingFormValid = () => {
    if (!billingInfo.firstName?.trim()) return false;
    if (!billingInfo.lastName?.trim()) return false;
    if (!billingInfo.email?.trim()) return false;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(billingInfo.email)) return false;
    
    if (!billingInfo.address.street?.trim()) return false;
    if (!billingInfo.address.city?.trim()) return false;
    if (!billingInfo.address.state?.trim()) return false;
    if (!billingInfo.address.zipCode?.trim()) return false;
    
    return true;
  };

  // Calculate discount based on promo code
  const calculateDiscount = (promoCode, orderAmount) => {
    const restrictions = promoCode.restrictions || {};
    
    // Check minimum order value (should already be validated, but double-check)
    if (restrictions.minOrderValue && orderAmount < restrictions.minOrderValue) {
      throw new Error(`Minimum order value of ₹${restrictions.minOrderValue} required`);
    }

    let discount = 0;

    if (promoCode.type === 'percentage') {
      discount = (orderAmount * promoCode.value) / 100;
      // Apply max discount limit if specified
      if (restrictions.maxDiscount && discount > restrictions.maxDiscount) {
        discount = restrictions.maxDiscount;
      }
    } else if (promoCode.type === 'fixed_amount') {
      discount = promoCode.value;
      // Apply max discount limit if specified
      if (restrictions.maxDiscount && discount > restrictions.maxDiscount) {
        discount = restrictions.maxDiscount;
      }
    }

    // Ensure discount doesn't exceed order amount
    if (discount > orderAmount) {
      discount = orderAmount;
    }

    return discount;
  };

  // Apply promo code with final validation
  const applyPromoCode = async (promoCode) => {
    try {
      setPromoCodeError('');
      
      // Final validation before applying
      const validation = await validatePromoCode(promoCode);
      if (!validation.isValid) {
        throw new Error(validation.reason);
      }

      const discount = calculateDiscount(promoCode, totalAmount);
      setDiscountAmount(discount);
      setAppliedPromoCode(promoCode);
      setSelectedPromoCode(null);
      setShowPromoCodeList(false);
      
      // Update user usage count locally
      setUserPromoUsage(prev => ({
        ...prev,
        [promoCode._id]: (prev[promoCode._id] || 0) + 1
      }));
    } catch (err) {
      setPromoCodeError(err.message);
    }
  };

  // Remove applied promo code
  const removePromoCode = () => {
    setDiscountAmount(0);
    setAppliedPromoCode(null);
    setPromoCodeError('');
  };

  // Open checkout popup
  const handleCheckout = () => {
    if (!acceptedTerms) {
      alert('Please accept the terms and conditions');
      return;
    }
    setShowCheckoutPopup(true);
  };

  // Prepare and submit order data
  const handleCreateOrder = async () => {
    setProcessing(true);

    try {
      const attendees = participantsData.map((participant, index) => {
        const seat = selectedSeats[index];
        
        const customFields = participant.customFields || {};
        const cleanedCustomFields = {};
        Object.keys(customFields).forEach(key => {
          if (customFields[key] && customFields[key].toString().trim() !== '') {
            cleanedCustomFields[key] = customFields[key];
          }
        });

        return {
          firstName: participant.firstName?.trim() || `Participant${index + 1}`,
          lastName: participant.lastName?.trim() || '',
          email: participant.email?.trim() || billingInfo.email,
          seat: {
            row: seat?.row || '',
            number: seat?.number || 0
          },
          customFields: Object.keys(cleanedCustomFields).length > 0 ? cleanedCustomFields : undefined
        };
      });

      const orderData = {
        eventId: event._id,
        items: [
          {
            ticketTypeId: ticketType._id,
            attendees: attendees.filter(attendee => attendee.firstName && attendee.firstName !== `Participant${attendees.indexOf(attendee) + 1}`)
          }
        ],
        billing: {
          firstName: billingInfo.firstName?.trim(),
          lastName: billingInfo.lastName?.trim(),
          email: billingInfo.email?.trim(),
          address: {
            street: billingInfo.address.street?.trim(),
            city: billingInfo.address.city?.trim(),
            state: billingInfo.address.state?.trim(),
            zipCode: billingInfo.address.zipCode?.trim(),
            country: billingInfo.address.country?.trim()
          }
        },
        promoCode: appliedPromoCode ? {
          _id: appliedPromoCode._id,
          code: appliedPromoCode.code
        } : null
      };

      console.log('Submitting Order Data:', JSON.stringify(orderData, null, 2));

      const validationErrors = [];
      
      if (!orderData.billing.firstName) {
        validationErrors.push('Billing First Name is required');
      }
      if (!orderData.billing.email) {
        validationErrors.push('Billing Email is required');
      } else if (!isValidEmail(orderData.billing.email)) {
        validationErrors.push('Billing Email is invalid');
      }

      orderData.items[0].attendees.forEach((attendee, index) => {
        if (!attendee.firstName || attendee.firstName === `Participant${index + 1}`) {
          validationErrors.push(`First Name for Participant ${index + 1} is required`);
        }
        if (!attendee.email) {
          validationErrors.push(`Email for Participant ${index + 1} is required`);
        } else if (!isValidEmail(attendee.email)) {
          validationErrors.push(`Email for Participant ${index + 1} is invalid`);
        }
      });

      if (validationErrors.length > 0) {
        alert(`Please fix the following errors:\n${validationErrors.join('\n')}`);
        setProcessing(false);
        return;
      }

      const response = await fetch('https://codiantsolutions.com/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });

      const responseText = await response.text();
      console.log('Raw response:', responseText);

      let responseData;
      try {
        responseData = JSON.parse(responseText);
      } catch (e) {
        console.error('Failed to parse response as JSON:', e);
        throw new Error('Invalid JSON response from server');
      }

      if (!response.ok) {
        console.error('Server responded with error:', responseData);
        throw new Error(responseData.message || `HTTP error! status: ${response.status}`);
      }

      console.log('Order created successfully:', responseData);

      navigate('/payment-modal', { 
        state: { 
          order: responseData,
          event, 
          ticketType, 
          selectedSlots, 
          selectedSeats,
          participantsData,
          totalAmount: finalAmount,
          appliedPromoCode
        } 
      });
      
    } catch (err) {
      console.error('Error creating order:', err);
      alert(`Order creation failed: ${err.message}`);
    } finally {
      setProcessing(false);
    }
  };

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Get promo code badge color based on type
  const getPromoBadgeColor = (promoCode) => {
    if (promoCode.type === 'percentage') {
      return 'bg-orange-100 text-orange-800 border-orange-200';
    } else {
      return 'bg-purple-100 text-purple-800 border-purple-200';
    }
  };

  // Format validity period
  const formatValidityPeriod = (promoCode) => {
    const from = new Date(promoCode.validity.validFrom).toLocaleDateString();
    const to = new Date(promoCode.validity.validTo).toLocaleDateString();
    return `Valid: ${from} - ${to}`;
  };

  // Render promo code restrictions info
  const renderPromoCodeRestrictions = (promoCode) => {
    const restrictions = promoCode.restrictions || {};
    const info = [];

    if (restrictions.minOrderValue) {
      info.push(`Min. order: ₹${restrictions.minOrderValue}`);
    }
    if (restrictions.maxDiscount) {
      info.push(`Max discount: ₹${restrictions.maxDiscount}`);
    }
    if (restrictions.firstTimeUsersOnly) {
      info.push('First-time users only');
    }
    if (restrictions.ticketTypes && restrictions.ticketTypes.length > 0) {
      info.push('Specific tickets only');
    }

    return info.join(' • ');
  };

  // Render form field
  const renderFormField = (field, isBilling = false) => {
    const currentData = isBilling ? billingInfo : participantsData[currentParticipant] || {};
    const isCustomField = !isBilling && !['firstName', 'lastName', 'email'].includes(field.fieldId);
    
    const value = isCustomField 
      ? currentData.customFields?.[field.fieldId] || ''
      : field.fieldId.includes('.')
        ? currentData[field.fieldId.split('.')[0]]?.[field.fieldId.split('.')[1]] || ''
        : currentData[field.fieldId] || '';

    const onChange = isBilling 
      ? (e) => handleBillingChange(field.fieldId, e.target.value)
      : (e) => updateParticipantData(currentParticipant, field.fieldId, e.target.value, isCustomField);

    const commonProps = {
      value: value,
      onChange: onChange,
      className: "w-full border border-emerald-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors text-sm bg-white/80",
      required: field.required || field.validation?.required,
      placeholder: `Enter ${field.label.toLowerCase()}`
    };

    switch (field.type) {
      case 'text':
      case 'email':
      case 'tel':
      case 'number':
        return <input type={field.type} {...commonProps} />;
      
      case 'textarea':
        return <textarea rows="3" {...commonProps} className={`${commonProps.className} resize-none`} />;
      
      case 'select':
        return (
          <select {...commonProps}>
            <option value="">Select {field.label}</option>
            {field.options.map((option, index) => (
              <option key={index} value={option}>{option}</option>
            ))}
          </select>
        );
      
      case 'radio':
        return (
          <div className="space-y-2">
            {field.options.map((option, index) => (
              <label key={index} className="flex items-center space-x-3 py-1">
                <input
                  type="radio"
                  name={`${field.fieldId}-${currentParticipant}`}
                  value={option}
                  checked={value === option}
                  onChange={onChange}
                  className="w-4 h-4 text-emerald-600 border-gray-300 focus:ring-emerald-500"
                />
                <span className="text-gray-700 text-sm">{option}</span>
              </label>
            ))}
          </div>
        );
      
      case 'checkbox':
        return (
          <div className="space-y-2">
            {field.options.map((option, index) => (
              <label key={index} className="flex items-center space-x-3 py-1">
                <input
                  type="checkbox"
                  value={option}
                  checked={Array.isArray(value) ? value.includes(option) : false}
                  onChange={(e) => {
                    const currentArray = Array.isArray(value) ? value : [];
                    const newValue = e.target.checked
                      ? [...currentArray, option]
                      : currentArray.filter(item => item !== option);
                    onChange({ target: { value: newValue } });
                  }}
                  className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                />
                <span className="text-gray-700 text-sm">{option}</span>
              </label>
            ))}
          </div>
        );
      
      default:
        return <input type="text" {...commonProps} />;
    }
  };

  // Mobile Header Component
  const MobileHeader = () => (
    <div className="md:hidden bg-gradient-to-r from-emerald-400 to-emerald-500 border-b border-emerald-600/30 sticky top-0 z-40">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <button 
            onClick={handleBack}
            className="text-white hover:text-emerald-100 transition-colors p-1"
          >
            <HiArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="flex-1 text-center">
            <h1 className="text-base font-bold text-white">
              {showSummary ? 'Billing' : `Participant ${currentParticipant + 1}`}
            </h1>
            <p className="text-xs text-emerald-100 opacity-90">
              {showSummary ? 'Complete your order' : `${currentParticipant + 1} of ${participantCount}`}
            </p>
          </div>

          <button 
            onClick={() => navigate('/events')}
            className="text-white hover:text-emerald-100 transition-colors p-1"
          >
            <HiX className="w-5 h-5" />
          </button>
        </div>
        
        {/* Mobile Progress Bar */}
        <div className="mt-3">
          <div className="w-full bg-white/30 rounded-full h-1.5">
            <div 
              className="bg-white h-1.5 rounded-full transition-all duration-300" 
              style={{ 
                width: showSummary 
                  ? '100%' 
                  : `${((currentParticipant + 1) / participantCount) * 100}%` 
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );

  // Checkout Popup Component
const CheckoutPopup = () => (
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-4">
    {/* Mobile: Add bottom margin to avoid bottom nav, Desktop: Normal */}
    <div className="bg-white rounded-xl w-full max-w-2xl max-h-[80vh] sm:max-h-[85vh] overflow-hidden shadow-xl mx-2 mb-16 sm:mb-0 sm:mx-0 flex flex-col">
      {/* Fixed Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 p-4 rounded-t-xl sticky top-0 z-10 flex-shrink-0">
        <div className="flex justify-between items-center">
          <h2 className="text-lg sm:text-xl font-bold text-white">Order Summary</h2>
          <button 
            onClick={() => setShowCheckoutPopup(false)}
            className="text-white hover:text-emerald-100 text-lg transition-colors p-1"
          >
            <HiX className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        {/* Event Details */}
        <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-emerald-50 rounded-lg border border-emerald-200">
          <h3 className="font-semibold text-emerald-800 text-sm sm:text-base mb-2">{event?.title}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-2 text-xs sm:text-sm text-emerald-700">
            <div className="flex items-center gap-1">
              <HiCalendar className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{new Date(event?.dates?.startDate).toLocaleDateString('en-IN')}</span>
            </div>
            <div className="flex items-center gap-1">
              <HiLocationMarker className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{event?.location?.address?.city}</span>
            </div>
            <div className="flex items-center gap-1">
              <HiTicket className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{ticketType?.category} Pass</span>
            </div>
            <div className="flex items-center gap-1">
              <HiUsers className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{participantCount} Participants</span>
            </div>
          </div>
        </div>

        {/* Participants List */}
        <div className="mb-4 sm:mb-6">
          <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-2 sm:mb-3">Participants</h3>
          <div className="space-y-2 max-h-32 sm:max-h-40 overflow-y-auto">
            {participantsData.map((participant, index) => (
              <div key={index} className="flex justify-between items-center p-2 sm:p-3 bg-gray-50 rounded border text-xs sm:text-sm">
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">
                    {participant.firstName} {participant.lastName}
                  </p>
                  <p className="text-gray-600 truncate">{participant.email}</p>
                </div>
                <div className="text-xs text-gray-500 whitespace-nowrap ml-2">
                  Row {selectedSeats[index]?.row}, Seat {selectedSeats[index]?.number}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Promo Code Section */}
        <div className="mb-4 sm:mb-6">
          <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-2 sm:mb-3">Apply Promo Code</h3>
          
          {appliedPromoCode ? (
            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-300">
              <div className="flex justify-between items-start gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-medium text-emerald-700 text-sm">{appliedPromoCode.code}</span>
                    <span className={`text-xs px-2 py-1 rounded-full border ${getPromoBadgeColor(appliedPromoCode)} whitespace-nowrap`}>
                      {appliedPromoCode.type === 'percentage' ? `${appliedPromoCode.value}% OFF` : `₹${appliedPromoCode.value} OFF`}
                    </span>
                  </div>
                  <div className="text-sm text-emerald-600">
                    -₹{discountAmount.toLocaleString()} discount applied
                  </div>
                </div>
                <button 
                  onClick={removePromoCode}
                  className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors whitespace-nowrap"
                >
                  Remove
                </button>
              </div>
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setShowPromoCodeList(!showPromoCodeList)}
                disabled={validPromoCodes.length === 0}
                className="w-full flex justify-between items-center p-3 border border-emerald-300 rounded-lg bg-white hover:bg-emerald-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                <span className="text-gray-600 truncate">
                  {validPromoCodes.length === 0 ? 'No promo codes available' : 'Select a promo code'}
                </span>
                {showPromoCodeList ? <HiChevronUp /> : <HiChevronDown />}
              </button>

              {showPromoCodeList && validPromoCodes.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-emerald-300 rounded-lg shadow-lg z-20 max-h-48 sm:max-h-60 overflow-y-auto">
                  {validPromoCodes.map((promo) => (
                    <button
                      key={promo._id}
                      onClick={() => applyPromoCode(promo)}
                      className="w-full text-left p-3 hover:bg-emerald-50 border-b border-gray-100 last:border-b-0 transition-colors"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <div className="font-medium text-emerald-700 text-sm">{promo.code}</div>
                            <div className={`text-xs px-2 py-1 rounded-full border ${getPromoBadgeColor(promo)} whitespace-nowrap`}>
                              {promo.type === 'percentage' ? `${promo.value}% OFF` : `₹${promo.value} OFF`}
                            </div>
                          </div>
                          <div className="text-sm text-gray-600 mb-1 truncate">{promo.name}</div>
                          <div className="text-xs text-gray-500 flex items-center gap-1 mb-1">
                            <HiClock className="w-3 h-3 flex-shrink-0" />
                            <span className="truncate">{formatValidityPeriod(promo)}</span>
                          </div>
                          <div className="text-xs text-gray-500 line-clamp-2">
                            {renderPromoCodeRestrictions(promo)}
                          </div>
                        </div>
                        <div className="text-xs bg-emerald-100 text-emerald-800 px-2 py-1 rounded flex items-center gap-1 whitespace-nowrap flex-shrink-0">
                          <HiShieldCheck className="w-3 h-3" />
                          Apply
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {loadingPromoCodes && (
            <div className="mt-2 text-center text-gray-600 text-sm">
              Loading promo codes...
            </div>
          )}

          {promoCodeError && (
            <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-red-700 text-sm flex items-center gap-2">
              <HiExclamation className="w-4 h-4 flex-shrink-0" />
              <span className="break-words">{promoCodeError}</span>
            </div>
          )}
        </div>

        {/* Price Breakdown */}
        <div className="border-t border-gray-200 pt-4">
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span>Subtotal ({participantCount} tickets)</span>
              <span>₹{totalAmount.toLocaleString()}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-sm text-emerald-600">
                <span>Discount ({appliedPromoCode?.code})</span>
                <span>-₹{discountAmount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between font-semibold text-base sm:text-lg border-t border-gray-200 pt-2">
              <span>Total Amount</span>
              <span>₹{finalAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Footer with Action Buttons */}
      <div className="border-t border-gray-200 bg-white p-4 sm:p-6 flex-shrink-0">
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <button
            onClick={() => setShowCheckoutPopup(false)}
            className="flex-1 px-4 sm:px-6 py-3 border border-emerald-300 text-emerald-700 rounded-lg font-medium hover:bg-emerald-50 transition-colors text-sm"
          >
            Back to Registration
          </button>
          <button
            onClick={handleCreateOrder}
            disabled={processing}
            className="flex-1 px-4 sm:px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {processing ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Processing...
              </div>
            ) : (
              `Pay Now - ₹${finalAmount.toLocaleString()}`
            )}
          </button>
        </div>
      </div>
    </div>
  </div>
);

  if (!event || !ticketType) {
    navigate('/events');
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-emerald-50 flex items-center justify-center pt-16 pb-20">
        <SVGBackground />
        <div className="text-center relative z-10">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-3 text-gray-600 text-sm">Loading registration form...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-emerald-50 flex items-center justify-center pt-16 pb-20">
        <SVGBackground />
        <div className="text-center relative z-10 px-4">
          <div className="text-emerald-500 text-4xl mb-3">⚠️</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Error Loading Form</h3>
          <p className="text-gray-600 text-sm mb-4 break-words">{error}</p>
          <button 
            onClick={() => navigate(-1)}
            className="bg-emerald-600 text-white px-5 py-2 rounded-lg hover:bg-emerald-700 transition-colors text-sm"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-emerald-50 pb-12 pt-20 relative">
      <SVGBackground />
      
      {/* Mobile Header */}
      <MobileHeader />
      
      {/* Desktop Header */}
      <div className="hidden md:block bg-gradient-to-r from-emerald-400 to-emerald-500 border-b border-emerald-600/30 relative z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h1 className="text-xl font-bold text-gray-800 mb-1">
                {showSummary ? 'Billing Information' : 'Participant Registration'}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-700">
                <div className="flex items-center gap-1 bg-emerald-500/20 px-2 py-1 rounded border border-emerald-600/30">
                  <HiTicket className="w-3 h-3 text-emerald-700" />
                  <span className="font-medium capitalize text-xs">{ticketType.category} Pass</span>
                </div>
                <div className="flex items-center gap-1 bg-white/30 px-2 py-1 rounded border border-emerald-600/20">
                  <HiCalendar className="w-3 h-3 text-emerald-700" />
                  <span className="text-xs">{new Date(event?.dates?.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-1 bg-white/30 px-2 py-1 rounded border border-emerald-600/20">
                  <HiLocationMarker className="w-3 h-3 text-emerald-700" />
                  <span className="text-xs">{event?.location?.address?.city}, {event?.location?.address?.state}</span>
                </div>
                <div className="flex items-center gap-1 bg-emerald-600/20 px-2 py-1 rounded border border-emerald-700/30">
                  <HiUsers className="w-3 h-3 text-emerald-800" />
                  <span className="font-medium text-xs">
                    {showSummary ? 'Billing' : `Participant ${currentParticipant + 1} of ${participantCount}`}
                  </span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => navigate('/events')}
              className="text-emerald-700 hover:text-emerald-800 text-lg bg-white/50 hover:bg-white/70 rounded w-8 h-8 flex items-center justify-center transition-colors ml-3 border border-emerald-600/30"
            >
              <HiX className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-4 py-4 sm:py-6 relative z-10">
        <div className="bg-white/80 rounded-lg border border-emerald-200/50 overflow-hidden backdrop-blur-sm">
          {/* Progress Bar - Desktop Only */}
          <div className="hidden md:block p-6 border-b border-emerald-200">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">
                {showSummary ? 'Billing Information' : 'Registration Progress'}
              </span>
              <span className="text-emerald-600 font-medium text-sm">
                {showSummary ? 'Complete' : `${currentParticipant + 1}/${participantCount}`}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-emerald-600 h-2 rounded-full transition-all duration-300" 
                style={{ 
                  width: showSummary 
                    ? '100%' 
                    : `${((currentParticipant + 1) / participantCount) * 100}%` 
                }}
              ></div>
            </div>
          </div>

          {/* Seat Information */}
          <div className="p-3 sm:p-4 border-b border-emerald-200 bg-emerald-50/50">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-emerald-800 text-sm">Seat Assignment</h3>
                <p className="text-emerald-600 text-sm truncate">
                  {showSummary 
                    ? `All ${participantCount} seats assigned` 
                    : `Participant ${currentParticipant + 1} - ${selectedSeats[currentParticipant]?.id || 'Not assigned'}`
                  }
                </p>
              </div>
              <div className="bg-emerald-100 text-emerald-800 px-2 sm:px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ml-2">
                {showSummary 
                  ? `${participantCount} Participants`
                  : `Row ${selectedSeats[currentParticipant]?.row}, Seat ${selectedSeats[currentParticipant]?.number}`
                }
              </div>
            </div>
          </div>

          {!showSummary ? (
            /* Participant Registration Form */
            <div className="p-4 sm:p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Participant {currentParticipant + 1} Details
              </h3>

              {/* Basic Information */}
              <div className="grid grid-cols-1 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <HiUser className="w-4 h-4 inline mr-1 text-emerald-600" />
                    First Name *
                  </label>
                  <input
                    type="text"
                    value={participantsData[currentParticipant]?.firstName || ''}
                    onChange={(e) => updateParticipantData(currentParticipant, 'firstName', e.target.value)}
                    className="w-full border border-emerald-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors text-sm bg-white/80"
                    placeholder="Enter first name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    value={participantsData[currentParticipant]?.lastName || ''}
                    onChange={(e) => updateParticipantData(currentParticipant, 'lastName', e.target.value)}
                    className="w-full border border-emerald-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors text-sm bg-white/80"
                    placeholder="Enter last name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <HiMail className="w-4 h-4 inline mr-1 text-emerald-600" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={participantsData[currentParticipant]?.email || ''}
                    onChange={(e) => updateParticipantData(currentParticipant, 'email', e.target.value)}
                    className="w-full border border-emerald-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors text-sm bg-white/80"
                    placeholder="Enter email address"
                    required
                  />
                </div>
              </div>

              {/* Custom Fields */}
              {formFields.length > 0 && (
                <>
                  <h4 className="text-md font-semibold text-gray-800 mb-4">Additional Information</h4>
                  <div className="grid grid-cols-1 gap-4">
                    {formFields.map((field, index) => (
                      <div 
                        key={field.fieldId} 
                        className={field.type === 'textarea' || field.type === 'radio' || field.type === 'checkbox' ? 'col-span-1' : ''}
                      >
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {field.label}
                          {(field.required || field.validation?.required) && (
                            <span className="text-emerald-500 ml-1">*</span>
                          )}
                        </label>
                        {renderFormField(field)}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* Navigation Buttons */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-8 pt-6 border-t border-emerald-200">
                <button
                  onClick={handleBack}
                  className="w-full sm:w-auto px-6 py-3 border border-emerald-300 text-emerald-700 rounded-lg font-medium hover:bg-emerald-50 transition-colors text-sm order-2 sm:order-1"
                >
                  {currentParticipant === 0 ? 'Back to Slots' : 'Previous'}
                </button>
                
                <span className="text-gray-600 text-sm font-medium order-1 sm:order-2 text-center">
                  Participant {currentParticipant + 1} of {participantCount}
                </span>

                <button
                  onClick={handleNext}
                  disabled={!isParticipantFormValid()}
                  className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm order-3"
                >
                  {currentParticipant === participantCount - 1 ? 'Continue to Billing' : 'Next Participant'}
                </button>
              </div>
            </div>
          ) : (
            /* Billing Information Form */
            <div className="p-4 sm:p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Billing Information</h3>
              
              <div className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h4 className="text-md font-semibold text-gray-700 mb-3">Personal Details</h4>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        First Name *
                      </label>
                      <input
                        type="text"
                        value={billingInfo.firstName}
                        onChange={(e) => handleBillingChange('firstName', e.target.value)}
                        className="w-full border border-emerald-300 rounded-lg px-3 py-3 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm bg-white/80"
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
                        className="w-full border border-emerald-300 rounded-lg px-3 py-3 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm bg-white/80"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        value={billingInfo.email}
                        onChange={(e) => handleBillingChange('email', e.target.value)}
                        className="w-full border border-emerald-300 rounded-lg px-3 py-3 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm bg-white/80"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Address Information */}
                <div>
                  <h4 className="text-md font-semibold text-gray-700 mb-3">Address Details</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        <HiHome className="w-4 h-4 inline mr-1 text-emerald-600" />
                        Street Address *
                      </label>
                      <input
                        type="text"
                        value={billingInfo.address.street}
                        onChange={(e) => handleBillingChange('address.street', e.target.value)}
                        className="w-full border border-emerald-300 rounded-lg px-3 py-3 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm bg-white/80"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          City *
                        </label>
                        <input
                          type="text"
                          value={billingInfo.address.city}
                          onChange={(e) => handleBillingChange('address.city', e.target.value)}
                          className="w-full border border-emerald-300 rounded-lg px-3 py-3 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm bg-white/80"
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
                          className="w-full border border-emerald-300 rounded-lg px-3 py-3 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm bg-white/80"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          ZIP Code *
                        </label>
                        <input
                          type="text"
                          value={billingInfo.address.zipCode}
                          onChange={(e) => handleBillingChange('address.zipCode', e.target.value)}
                          className="w-full border border-emerald-300 rounded-lg px-3 py-3 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm bg-white/80"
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
                          className="w-full border border-emerald-300 rounded-lg px-3 py-3 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm bg-white/80"
                          required
                          disabled
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded border border-emerald-200">
                  <input
                    type="checkbox"
                    id="terms-acceptance"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 border-emerald-300 rounded focus:ring-emerald-500 mt-0.5 flex-shrink-0"
                  />
                  <label htmlFor="terms-acceptance" className="text-gray-800 text-sm cursor-pointer">
                    I agree to the terms and conditions and confirm that all information provided is accurate.
                  </label>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-4 border-t border-emerald-200">
                  <button
                    onClick={() => setShowSummary(false)}
                    className="flex-1 px-4 sm:px-6 py-3 border border-emerald-300 text-emerald-700 rounded-lg font-medium hover:bg-emerald-50 transition-colors text-sm"
                  >
                    Back to Participants
                  </button>
                  <button
                    onClick={handleCheckout}
                    disabled={!isBillingFormValid() || !acceptedTerms}
                    className="flex-1 px-4 sm:px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  >
                    Checkout - ₹{totalAmount.toLocaleString()}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Checkout Popup */}
      {showCheckoutPopup && <CheckoutPopup />}
    </div>
  );
};

export default Registration;