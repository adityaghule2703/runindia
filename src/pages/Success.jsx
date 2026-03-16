import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { HiCalendar, HiLocationMarker, HiUsers, HiTicket, HiCheckCircle, HiHome, HiPrinter } from 'react-icons/hi';

const Success = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  
  // Handle both payment flow and direct registration flow data structures
  const { 
    event, 
    ticketType, 
    selectedSlots, 
    participantsData, 
    totalAmount,
    // Payment flow data
    paymentOrder,
    paymentResult,
    razorpayPaymentId
  } = state || {};

  // Use payment order data if available, otherwise use direct registration data
  const displayEvent = paymentOrder?.eventId || event;
  const displayTicketType = paymentOrder?.items?.[0]?.ticketType || ticketType;
  const displayParticipants = paymentOrder?.items?.[0]?.attendees || participantsData;
  const displayTotalAmount = paymentOrder?.pricing?.total || totalAmount;
  const displaySlots = selectedSlots;

  if (!displayEvent) {
    navigate('/events');
    return null;
  }

  // Generate reference ID
  const referenceId = paymentOrder?.orderNumber || `RUN${Date.now().toString().slice(-6)}`;
  const paymentId = razorpayPaymentId || paymentResult?.razorpay_payment_id;

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'TBA';
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  // Format time
  const formatTime = (dateString) => {
    if (!dateString) return 'TBA';
    return new Date(dateString).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50/70 pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <HiCheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h1>
          <p className="text-gray-600">
            Your registration for <strong className="text-green-700">{displayEvent.title}</strong> has been confirmed.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="flex flex-col lg:flex-row gap-6 max-w-5xl mx-auto">
          {/* Left Column - Order Details */}
          <div className="flex-1">
            <div className="bg-white rounded-lg border border-green-200 shadow-sm overflow-hidden h-full">
              {/* Event Header */}
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-4 text-white">
                <h2 className="text-lg font-bold mb-1 truncate">{displayEvent.title}</h2>
                <div className="flex flex-wrap gap-3 text-xs">
                  <div className="flex items-center gap-1">
                    <HiCalendar className="w-3 h-3" />
                    <span>{formatDate(displayEvent.dates?.startDate)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <HiLocationMarker className="w-3 h-3" />
                    <span className="truncate max-w-[150px]">
                      {displayEvent.location?.venue?.name || displayEvent.location?.name || 'Venue TBA'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <HiTicket className="w-3 h-3" />
                    <span className="capitalize">{displayTicketType?.category || 'General'} Pass</span>
                  </div>
                </div>
              </div>

              {/* Order Details */}
              <div className="p-4">
                <h3 className="text-base font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">
                  Order Details
                </h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Reference ID:</span>
                    <span className="text-sm font-mono font-bold text-green-700">{referenceId}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Payment ID:</span>
                    <span className="text-xs font-mono text-gray-700 truncate max-w-[180px]">
                      {paymentId || 'Completed'}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Event Date:</span>
                    <span className="text-sm text-gray-900">
                      {formatDate(displayEvent.dates?.startDate)} at {formatTime(displayEvent.dates?.startDate)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Amount:</span>
                    <span className="text-lg font-bold text-green-700">₹{displayTotalAmount?.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Participants:</span>
                    <span className="text-sm font-semibold text-gray-900 flex items-center gap-1">
                      <HiUsers className="w-4 h-4 text-green-600" />
                      {displayParticipants?.length || 1}
                    </span>
                  </div>
                </div>

                {/* Selected Seats */}
                {displaySlots && displaySlots.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <label className="block text-sm font-medium text-gray-600 mb-2">Selected Seats</label>
                    <div className="flex flex-wrap gap-1">
                      {displaySlots.map((slot, index) => (
                        <span 
                          key={index}
                          className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800"
                        >
                          {slot}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Participants & Actions */}
          <div className="flex-1">
            <div className="bg-white rounded-lg border border-green-200 shadow-sm overflow-hidden h-full">
              {/* Participants Section */}
              <div className="p-4">
                <h3 className="text-base font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-2">
                  Participant Details
                </h3>
                
                {displayParticipants && displayParticipants.length > 0 ? (
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {displayParticipants.map((participant, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded text-sm">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 truncate">
                            {participant.firstName} {participant.lastName}
                          </p>
                          <p className="text-gray-600 text-xs truncate">{participant.email}</p>
                        </div>
                        <span className="text-gray-500 text-xs ml-2 flex-shrink-0 bg-white px-2 py-1 rounded border">
                          #{index + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm text-center py-4">No participant details available</p>
                )}
              </div>

              {/* Additional Info */}
              <div className="bg-gray-50 border-t border-gray-200 p-4">
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-2">
                    Confirmation email sent to your registered email address.
                  </p>
                  <div className="flex items-center justify-center gap-1 text-xs text-gray-500">
                    <HiCheckCircle className="w-3 h-3 text-green-500" />
                    E-tickets available 24 hours before event
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 border-t border-gray-200">
                <div className="space-y-3">
                  <button
                    onClick={() => navigate('/events')}
                    className="w-full flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors text-sm"
                  >
                    <HiHome className="w-4 h-4" />
                    Browse More Events
                  </button>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => navigate('/my-tickets')}
                      className="border border-green-600 text-green-700 px-3 py-2.5 rounded-lg font-medium hover:bg-green-50 transition-colors text-sm"
                    >
                      View Tickets
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="flex items-center justify-center gap-2 border border-gray-300 text-gray-700 px-3 py-2.5 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm"
                    >
                      <HiPrinter className="w-4 h-4" />
                      Print
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div className="text-center mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200 max-w-2xl mx-auto">
          <p className="text-sm text-blue-700">
            Need help? Contact{' '}
            <a href="mailto:support@runindia.com" className="font-semibold underline">
              support@runindia.com
            </a>{' '}
            or call{' '}
            <a href="tel:+911800000000" className="font-semibold">
              1800-000-0000
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Success;