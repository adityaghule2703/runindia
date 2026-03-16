import React, { useState } from 'react';
import { HiX, HiCalendar, HiLocationMarker, HiTicket, HiUser, HiQrcode, HiCheckCircle, HiXCircle, HiChevronRight, HiChevronLeft } from 'react-icons/hi';

const ViewMyOrder = ({ order, isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  
  if (!isOpen || !order) return null;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getEventTitle = (order) => {
    return order.eventId?.title || 'Event';
  };

  const getEventDate = (order) => {
    return order.eventId?.dates?.startDate || order.createdAt;
  };

  const getEventLocation = (order) => {
    if (order.eventId?.location?.venue?.name) return order.eventId.location.venue.name;
    if (order.eventId?.location?.name) return order.eventId.location.name;
    if (order.eventId?.location?.address?.city) return `${order.eventId.location.address.city}, ${order.eventId.location.address.state}`;
    return 'TBA';
  };

  const getPaymentStatus = (order) => {
    if (order.payment?.status === 'completed') return 'completed';
    if (order.payment?.status === 'pending') return 'pending';
    if (order.payment?.status === 'failed') return 'failed';
    return 'pending';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'failed':
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
      case 'confirmed':
        return <HiCheckCircle className="w-4 h-4" />;
      case 'pending':
        return <HiXCircle className="w-4 h-4" />;
      case 'failed':
      case 'cancelled':
        return <HiXCircle className="w-4 h-4" />;
      default:
        return <HiXCircle className="w-4 h-4" />;
    }
  };

  const handleNext = () => {
    setCurrentStep(prev => prev + 1);
  };

  const handlePrevious = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleClose = () => {
    setCurrentStep(1);
    onClose();
  };

  const paymentStatus = getPaymentStatus(order);

  // Step 1: Event Information
  const renderEventInfo = () => (
    <div className="space-y-4 md:space-y-6">
      {/* Event Information */}
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4 md:p-5 border border-indigo-100">
        <h4 className="font-bold text-gray-800 text-base md:text-lg mb-3 md:mb-4 flex items-center gap-2">
          <HiTicket className="w-4 h-4 md:w-5 md:h-5 text-indigo-600" />
          Event Information
        </h4>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-4">
          <div className="space-y-2 md:space-y-3">
            <div>
              <label className="text-xs md:text-sm font-medium text-gray-600">Event Name</label>
              <p className="text-base md:text-lg font-semibold text-gray-800">{getEventTitle(order)}</p>
            </div>
            <div className="flex items-start gap-2">
              <HiCalendar className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
              <div>
                <label className="text-xs md:text-sm font-medium text-gray-600">Event Date & Time</label>
                <p className="text-xs md:text-sm text-gray-800">{formatDate(getEventDate(order))}</p>
              </div>
            </div>
          </div>
          <div className="space-y-2 md:space-y-3">
            <div className="flex items-start gap-2">
              <HiLocationMarker className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
              <div>
                <label className="text-xs md:text-sm font-medium text-gray-600">Venue</label>
                <p className="text-xs md:text-sm text-gray-800">{getEventLocation(order)}</p>
              </div>
            </div>
            <div>
              <label className="text-xs md:text-sm font-medium text-gray-600">Payment Status</label>
              <div className={`inline-flex items-center gap-1 px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-medium border ${getStatusColor(paymentStatus)} mt-1`}>
                {getStatusIcon(paymentStatus)}
                {paymentStatus.charAt(0).toUpperCase() + paymentStatus.slice(1)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Order Summary */}
      <div className="bg-white rounded-lg p-4 md:p-5 border border-gray-200">
        <h4 className="font-bold text-gray-800 text-base md:text-lg mb-3 md:mb-4">Quick Summary</h4>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 text-xs md:text-sm">
          <div>
            <span className="text-gray-600">Order Number:</span>
            <span className="font-medium text-gray-800 ml-2">#{order.orderNumber}</span>
          </div>
          <div>
            <span className="text-gray-600">Order Date:</span>
            <span className="font-medium text-gray-800 ml-2">{formatDate(order.createdAt)}</span>
          </div>
          <div>
            <span className="text-gray-600">Total Tickets:</span>
            <span className="font-medium text-gray-800 ml-2">{order.tickets?.length || 0}</span>
          </div>
          <div>
            <span className="text-gray-600">Total Amount:</span>
            <span className="font-bold text-indigo-600 ml-2">₹{order.pricing?.total?.toLocaleString() || '0'}</span>
          </div>
        </div>
      </div>
    </div>
  );

  // Step 2: Tickets
  const renderTickets = () => (
    <div className="space-y-4 md:space-y-6">
      <h4 className="font-bold text-gray-800 text-base md:text-lg mb-3 md:mb-4">Your Tickets</h4>
      <div className="space-y-3 md:space-y-4">
        {order.tickets?.map((ticket, index) => (
          <div key={ticket._id} className="border border-gray-200 rounded-lg p-3 md:p-4 bg-white shadow-sm">
            <div className="flex flex-col gap-3 md:flex-row md:gap-4">
              {/* QR Code */}
              <div className="flex-shrink-0 flex justify-center md:justify-start">
                <div className="bg-white p-2 md:p-3 border border-gray-200 rounded-lg">
                  <img 
                    src={ticket.qrCode} 
                    alt={`QR Code for ticket ${ticket.ticketNumber}`}
                    className="w-24 h-24 md:w-32 md:h-32 object-contain"
                  />
                </div>
              </div>
              
              {/* Ticket Details */}
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2 md:mb-3 gap-2">
                  <div>
                    <h5 className="font-semibold text-gray-800 text-sm md:text-lg">
                      {ticket.ticketType?.name || 'General Admission'}
                    </h5>
                    <p className="text-xs md:text-sm text-gray-600">Ticket #{ticket.ticketNumber}</p>
                  </div>
                  <div className="text-left md:text-right">
                    <div className="text-base md:text-lg font-bold text-indigo-600">
                      ₹{ticket.pricing?.totalPrice?.toLocaleString() || '0'}
                    </div>
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                      ticket.status === 'active' 
                        ? 'bg-green-100 text-green-800 border-green-200' 
                        : 'bg-red-100 text-red-800 border-red-200'
                    } border`}>
                      {ticket.status === 'active' ? 'Active' : 'Inactive'}
                    </div>
                  </div>
                </div>

                {/* Attendee Information */}
                <div className="bg-gray-50 rounded-lg p-2 md:p-3 mb-2 md:mb-3">
                  <h6 className="font-semibold text-gray-700 text-xs md:text-sm mb-1 md:mb-2 flex items-center gap-2">
                    <HiUser className="w-3 h-3 md:w-4 md:h-4 text-gray-500" />
                    Attendee Information
                  </h6>
                  <div className="grid grid-cols-1 gap-1 md:grid-cols-2 md:gap-2 text-xs md:text-sm">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium text-gray-800 ml-2">
                        {ticket.attendee?.firstName} {ticket.attendee?.lastName}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Email:</span>
                      <span className="font-medium text-gray-800 ml-2">
                        {ticket.attendee?.email}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-4 text-xs md:text-sm">
                  <div>
                    <span className="text-gray-600">Created:</span>
                    <span className="font-medium text-gray-800 ml-2">
                      {formatDate(ticket.createdAt)}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Transferable:</span>
                    <span className="font-medium text-gray-800 ml-2">
                      {ticket.transfer?.transferable ? 'Yes' : 'No'}
                    </span>
                  </div>
                  {ticket.checkin && (
                    <div className="md:col-span-2">
                      <span className="text-gray-600">Check-in Status:</span>
                      <span className={`font-medium ml-2 ${
                        ticket.checkin.checkedIn 
                          ? 'text-green-600' 
                          : 'text-yellow-600'
                      }`}>
                        {ticket.checkin.checkedIn ? 'Checked In' : 'Not Checked In'}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Step 3: Order Summary
  const renderOrderSummary = () => (
    <div className="space-y-4 md:space-y-6">
      <h4 className="font-bold text-gray-800 text-base md:text-lg mb-3 md:mb-4">Order Summary</h4>
      <div className="bg-gray-50 rounded-lg p-4 md:p-5 border border-gray-200">
        <div className="space-y-2 md:space-y-3">
          {/* Items */}
          {order.items?.map((item, index) => (
            <div key={index} className="border-b border-gray-200 pb-2 md:pb-3 last:border-0 last:pb-0">
              {/* Item Header */}
              <div className="flex justify-between items-start mb-2 md:mb-3">
                <div className="flex-1">
                  <div className="font-medium text-gray-800 text-sm md:text-base">{item.ticketTypeName}</div>
                  <div className="text-xs md:text-sm text-gray-600">
                    Quantity: {item.quantity} × ₹{item.unitPrice?.toLocaleString() || '0'}
                  </div>
                </div>
                <div className="text-right ml-2">
                  <div className="font-semibold text-gray-800 text-sm md:text-base">₹{item.totalPrice?.toLocaleString() || '0'}</div>
                </div>
              </div>

              {/* All Attendees with Seat Information */}
              {item.attendees && item.attendees.length > 0 && (
                <div className="bg-white rounded-lg p-3 md:p-4 border border-gray-100">
                  <h5 className="font-semibold text-gray-700 text-xs md:text-sm mb-2 md:mb-3">
                    Attendees & Seats ({item.attendees.length})
                  </h5>
                  <div className="space-y-2 md:space-y-3">
                    {item.attendees.map((attendee, attendeeIndex) => (
                      <div key={attendee._id || attendeeIndex} className="flex justify-between items-center border-b border-gray-100 pb-2 md:pb-3 last:border-0 last:pb-0">
                        <div className="flex-1">
                          <div className="font-medium text-gray-800 text-xs md:text-sm">
                            {attendee.firstName} {attendee.lastName}
                          </div>
                          <div className="text-xs text-gray-600">
                            {attendee.email}
                          </div>
                          {/* Seat Information for each attendee */}
                          {attendee.seat && (
                            <div className="text-xs md:text-sm text-indigo-600 font-medium mt-1">
                              Seat: {attendee.seat.row}{attendee.seat.number}
                              {attendee.tier && ` • ${attendee.tier.tierName}`}
                            </div>
                          )}
                          {/* Custom Fields */}
                          {attendee.customFields && Object.keys(attendee.customFields).length > 0 && (
                            <div className="text-xs text-gray-500 mt-1">
                              {Object.entries(attendee.customFields).map(([key, value]) => (
                                <span key={key} className="mr-2">
                                  {key}: {value}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="text-right text-xs md:text-sm text-gray-600">
                          ₹{item.unitPrice?.toLocaleString() || '0'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Pricing Breakdown */}
          <div className="border-t border-gray-200 pt-3 md:pt-4 mt-3 md:mt-4">
            <div className="space-y-1 md:space-y-2 text-xs md:text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal:</span>
                <span className="font-medium">₹{order.pricing?.subtotal?.toLocaleString() || '0'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Fees:</span>
                <span className="font-medium">₹{order.pricing?.fees?.toLocaleString() || '0'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Taxes:</span>
                <span className="font-medium">₹{order.pricing?.taxes?.toLocaleString() || '0'}</span>
              </div>
              {order.pricing?.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount:</span>
                  <span>-₹{order.pricing.discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-base md:text-lg border-t border-gray-300 pt-2 md:pt-3">
                <span>Total:</span>
                <span className="text-indigo-600">₹{order.pricing?.total?.toLocaleString() || '0'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const steps = [
    { number: 1, title: 'Event Info', component: renderEventInfo() },
    { number: 2, title: 'Your Tickets', component: renderTickets() },
    { number: 3, title: 'Order Summary', component: renderOrderSummary() }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center pb-24 md:pb-0 justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-2xl md:max-w-4xl shadow-xl flex flex-col max-h-[85vh] md:max-h-[90vh] mx-auto">
        {/* Header - Fixed */}
        <div className="flex-shrink-0 flex items-center justify-between p-4 md:p-6 border-b border-gray-200 bg-white rounded-t-xl">
          <div className="flex items-center gap-2 md:gap-3">
            <HiTicket className="w-6 h-6 md:w-8 md:h-8 text-indigo-600" />
            <div>
              <h3 className="font-bold text-gray-800 text-lg md:text-xl">Ticket Details</h3>
              <p className="text-gray-600 text-xs md:text-sm">Order #{order.orderNumber}</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors text-xl md:text-2xl p-1"
          >
            <HiX className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>

        {/* Step Indicator - Fixed */}
        <div className="flex-shrink-0 flex items-center justify-center p-4 border-b border-gray-200 bg-white">
          <div className="flex items-center space-x-2 md:space-x-4">
            {steps.map((step, index) => (
              <React.Fragment key={step.number}>
                <div className="flex items-center">
                  <div className={`flex items-center justify-center w-6 h-6 md:w-8 md:h-8 rounded-full border-2 ${
                    currentStep === step.number
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : currentStep > step.number
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'bg-white border-gray-300 text-gray-500'
                  }`}>
                    {currentStep > step.number ? (
                      <HiCheckCircle className="w-3 h-3 md:w-4 md:h-4" />
                    ) : (
                      <span className="text-xs md:text-sm font-semibold">{step.number}</span>
                    )}
                  </div>
                  <span className={`ml-1 md:ml-2 text-xs md:text-sm font-medium ${
                    currentStep >= step.number ? 'text-gray-900' : 'text-gray-500'
                  } hidden sm:inline`}>
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-6 md:w-12 h-0.5 ${
                    currentStep > step.number ? 'bg-green-500' : 'bg-gray-300'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
        
        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {steps[currentStep - 1].component}
        </div>

        {/* Footer with Navigation Buttons - Fixed */}
        <div className="flex-shrink-0 flex justify-between p-4 border-t border-gray-200 bg-white rounded-b-xl">
          <div>
            {currentStep > 1 && (
              <button
                onClick={handlePrevious}
                className="flex items-center gap-1 md:gap-2 border border-gray-300 text-gray-700 px-4 py-2 md:px-6 md:py-3 rounded-lg font-semibold text-sm md:text-base hover:bg-gray-50 transition-colors"
              >
                <HiChevronLeft className="w-3 h-3 md:w-4 md:h-4" />
                <span className="hidden xs:inline">Previous</span>
              </button>
            )}
          </div>

          <div className="flex gap-2 md:gap-3">
            <button
              onClick={handleClose}
              className="border border-gray-300 text-gray-700 px-4 py-2 md:px-6 md:py-3 rounded-lg font-semibold text-sm md:text-base hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            
            {currentStep < steps.length ? (
              <button
                onClick={handleNext}
                className="flex items-center gap-1 md:gap-2 bg-indigo-600 text-white px-4 py-2 md:px-6 md:py-3 rounded-lg font-semibold text-sm md:text-base hover:bg-indigo-700 transition-colors"
              >
                <span className="hidden xs:inline">Next</span>
                <HiChevronRight className="w-3 h-3 md:w-4 md:h-4" />
              </button>
            ) : (
              <button
                onClick={() => {
                  // Add download functionality here
                  console.log('Download tickets');
                }}
                className="bg-green-600 text-white px-4 py-2 md:px-6 md:py-3 rounded-lg font-semibold text-sm md:text-base hover:bg-green-700 transition-colors"
              >
                Download Statement
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewMyOrder;