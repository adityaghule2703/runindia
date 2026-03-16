import React, { useState } from 'react';
import { HiX, HiCalendar, HiLocationMarker, HiTicket, HiUser, HiCurrencyDollar, HiCheckCircle, HiXCircle, HiChevronRight, HiChevronLeft, HiClock, HiExclamation } from 'react-icons/hi';

const ViewMyRefund = ({ refund, isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  
  if (!isOpen || !refund) return null;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getEventTitle = (refund) => {
    return refund.eventId?.title || 'Event';
  };

  const getEventDate = (refund) => {
    return refund.eventId?.dates?.startDate || refund.createdAt;
  };

  const getEventLocation = (refund) => {
    if (refund.eventId?.location?.venue?.name) return refund.eventId.location.venue.name;
    if (refund.eventId?.location?.name) return refund.eventId.location.name;
    if (refund.eventId?.location?.address?.city) return `${refund.eventId.location.address.city}, ${refund.eventId.location.address.state}`;
    return 'TBA';
  };

  const getRefundStatus = (refund) => {
    // Handle all possible status scenarios
    if (refund.refundStatus === 'completed') return 'completed';
    if (refund.refundStatus === 'pending_approval') return 'pending_approval';
    if (refund.refundStatus === 'rejected') return 'rejected';
    if (refund.payment?.status === 'refunded') return 'completed';
    if (refund.status === 'refunded') return 'completed';
    
    // Check refund requests status
    const activeRequest = refund.activeRefundRequest;
    if (activeRequest) {
      if (activeRequest.status === 'approved') return 'completed';
      if (activeRequest.status === 'rejected') return 'rejected';
      if (activeRequest.status === 'pending') return 'pending_approval';
    }
    
    return refund.refundStatus || 'pending_approval';
  };

  const getRefundAmount = (refund) => {
    return refund.refundDetails?.refundAmount || 
           refund.payment?.refunds?.[0]?.amount || 
           refund.pricing?.total || 0;
  };

  const getRefundReason = (refund) => {
    return refund.refundDetails?.refundReason || 
           refund.refundRequests?.[0]?.reason || 
           refund.activeRefundRequest?.reason ||
           refund.payment?.refunds?.[0]?.reason || 
           'Not specified';
  };

  const getRefundDate = (refund) => {
    return refund.refundDetails?.refundedAt || 
           refund.payment?.refunds?.[0]?.refundedAt || 
           refund.refundRequests?.[0]?.respondedAt || 
           refund.updatedAt;
  };

  const getRequestDate = (refund) => {
    return refund.refundRequests?.[0]?.requestedAt || 
           refund.activeRefundRequest?.requestedAt ||
           refund.refundDetails?.requestedAt ||
           refund.createdAt;
  };

  const getResponseMessage = (refund) => {
    return refund.refundRequests?.[0]?.responseMessage ||
           refund.refundDetails?.responseMessage || 
           'No response message provided';
  };

  const getRefundId = (refund) => {
    return refund.refundDetails?.refundId || 
           refund.payment?.refunds?.[0]?.refundId || 
           'N/A';
  };

  const getRequestId = (refund) => {
    return refund.refundDetails?.requestId ||
           refund.refundRequests?.[0]?._id ||
           refund.activeRefundRequest?._id ||
           'N/A';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'approved':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending':
      case 'pending_approval':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
      case 'approved':
        return <HiCheckCircle className="w-3 h-3 md:w-4 md:h-4" />;
      case 'pending':
      case 'pending_approval':
        return <HiClock className="w-3 h-3 md:w-4 md:h-4" />;
      case 'rejected':
        return <HiXCircle className="w-3 h-3 md:w-4 md:h-4" />;
      default:
        return <HiClock className="w-3 h-3 md:w-4 md:h-4" />;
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

  const refundStatus = getRefundStatus(refund);

  // Step 1: Refund Overview
  const renderRefundOverview = () => (
    <div className="space-y-4 md:space-y-6">
      {/* Refund Status Card */}
      <div className={`rounded-lg p-4 md:p-5 border ${
        refundStatus === 'completed' ? 'bg-green-50 border-green-200' :
        refundStatus === 'approved' ? 'bg-blue-50 border-blue-200' :
        refundStatus === 'pending_approval' ? 'bg-yellow-50 border-yellow-200' :
        'bg-red-50 border-red-200'
      }`}>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h4 className="font-bold text-gray-800 text-base md:text-lg mb-2">Refund Status</h4>
            <div className={`inline-flex items-center gap-1 md:gap-2 px-3 py-1 md:px-4 md:py-2 rounded-full text-sm md:text-lg font-semibold border ${getStatusColor(refundStatus)}`}>
              {getStatusIcon(refundStatus)}
              {refundStatus === 'pending_approval' ? 'Pending Approval' : refundStatus.charAt(0).toUpperCase() + refundStatus.slice(1)}
            </div>
            {refund.refundRequestsSummary && (
              <div className="mt-2 md:mt-3 text-xs md:text-sm text-gray-600">
                <span className="font-medium">Requests Summary:</span> {refund.refundRequestsSummary.total} total, {refund.refundRequestsSummary.approved} approved, {refund.refundRequestsSummary.rejected} rejected
              </div>
            )}
          </div>
          <div className="text-left md:text-right">
            <div className="text-2xl md:text-3xl font-bold text-green-600">
              ₹{getRefundAmount(refund)?.toLocaleString() || '0'}
            </div>
            <div className="text-xs md:text-sm text-gray-600">Refund Amount</div>
          </div>
        </div>
      </div>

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
              <p className="text-base md:text-lg font-semibold text-gray-800">{getEventTitle(refund)}</p>
            </div>
            <div className="flex items-start gap-2">
              <HiCalendar className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
              <div>
                <label className="text-xs md:text-sm font-medium text-gray-600">Event Date & Time</label>
                <p className="text-xs md:text-sm text-gray-800">{formatDate(getEventDate(refund))}</p>
              </div>
            </div>
          </div>
          <div className="space-y-2 md:space-y-3">
            <div className="flex items-start gap-2">
              <HiLocationMarker className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
              <div>
                <label className="text-xs md:text-sm font-medium text-gray-600">Venue</label>
                <p className="text-xs md:text-sm text-gray-800">{getEventLocation(refund)}</p>
              </div>
            </div>
            <div>
              <label className="text-xs md:text-sm font-medium text-gray-600">Order Number</label>
              <p className="text-xs md:text-sm font-semibold text-gray-800">#{refund.orderNumber}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Step 2: Refund Details
  const renderRefundDetails = () => (
    <div className="space-y-4 md:space-y-6">
      <h4 className="font-bold text-gray-800 text-base md:text-lg mb-3 md:mb-4">Refund Details</h4>
      
      {/* Timeline */}
      <div className="bg-white rounded-lg p-4 md:p-5 border border-gray-200">
        <h5 className="font-semibold text-gray-700 text-sm md:text-base mb-3 md:mb-4">Refund Timeline</h5>
        <div className="space-y-3 md:space-y-4">
          {/* Request Date */}
          <div className="flex items-start gap-3 md:gap-4">
            <div className="flex-shrink-0 w-6 h-6 md:w-8 md:h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <HiClock className="w-3 h-3 md:w-4 md:h-4 text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-gray-800 text-sm md:text-base">Refund Requested</div>
              <div className="text-xs md:text-sm text-gray-600">{formatDate(getRequestDate(refund))}</div>
              <div className="text-xs md:text-sm text-gray-700 mt-1">
                <span className="font-medium">Reason:</span> {getRefundReason(refund)}
              </div>
              {refund.activeRefundRequest && (
                <div className="text-xs text-gray-500 mt-1">
                  Active Request ID: {getRequestId(refund)}
                </div>
              )}
            </div>
          </div>

          {/* Response Date */}
          {getRefundDate(refund) && refundStatus !== 'pending_approval' && (
            <div className="flex items-start gap-3 md:gap-4">
              <div className={`flex-shrink-0 w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center ${
                refundStatus === 'rejected' ? 'bg-red-100' : 'bg-green-100'
              }`}>
                {refundStatus === 'rejected' ? (
                  <HiXCircle className="w-3 h-3 md:w-4 md:h-4 text-red-600" />
                ) : (
                  <HiCheckCircle className="w-3 h-3 md:w-4 md:h-4 text-green-600" />
                )}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-gray-800 text-sm md:text-base">
                  {refundStatus === 'rejected' ? 'Refund Rejected' : 'Refund Processed'}
                </div>
                <div className="text-xs md:text-sm text-gray-600">{formatDate(getRefundDate(refund))}</div>
                {getResponseMessage(refund) && (
                  <div className="text-xs md:text-sm text-gray-700 mt-1">
                    <span className="font-medium">Response:</span> {getResponseMessage(refund)}
                  </div>
                )}
                {getRefundId(refund) && getRefundId(refund) !== 'N/A' && (
                  <div className="text-xs text-gray-500 mt-1">
                    Refund ID: {getRefundId(refund)}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Pending Approval Notice */}
          {refundStatus === 'pending_approval' && (
            <div className="flex items-start gap-3 md:gap-4">
              <div className="flex-shrink-0 w-6 h-6 md:w-8 md:h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                <HiClock className="w-3 h-3 md:w-4 md:h-4 text-yellow-600" />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-gray-800 text-sm md:text-base">Awaiting Approval</div>
                <div className="text-xs md:text-sm text-gray-700">
                  Your refund request is currently under review by the organizer.
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Request ID: {getRequestId(refund)}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Refund Information */}
      <div className="bg-gray-50 rounded-lg p-4 md:p-5 border border-gray-200">
        <h5 className="font-semibold text-gray-700 text-sm md:text-base mb-3 md:mb-4">Refund Information</h5>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 text-xs md:text-sm">
          <div>
            <span className="text-gray-600">Refund ID:</span>
            <span className="font-medium text-gray-800 ml-2">
              {getRefundId(refund)}
            </span>
          </div>
          <div>
            <span className="text-gray-600">Request ID:</span>
            <span className="font-medium text-gray-800 ml-2">
              {getRequestId(refund)}
            </span>
          </div>
          <div>
            <span className="text-gray-600">Transaction ID:</span>
            <span className="font-medium text-gray-800 ml-2">
              {refund.payment?.transactionId || 'N/A'}
            </span>
          </div>
          <div>
            <span className="text-gray-600">Payment Method:</span>
            <span className="font-medium text-gray-800 ml-2">
              {refund.payment?.method ? refund.payment.method.charAt(0).toUpperCase() + refund.payment.method.slice(1) : 'N/A'}
            </span>
          </div>
          <div>
            <span className="text-gray-600">Refund Type:</span>
            <span className="font-medium text-gray-800 ml-2">
              {refund.refundDetails?.type ? refund.refundDetails.type.charAt(0).toUpperCase() + refund.refundDetails.type.slice(1) : 'Standard'}
            </span>
          </div>
          <div>
            <span className="text-gray-600">Order Status:</span>
            <span className="font-medium text-gray-800 ml-2">
              {refund.status ? refund.status.charAt(0).toUpperCase() + refund.status.slice(1) : 'N/A'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  // Step 3: Order Summary
  const renderOrderSummary = () => (
    <div className="space-y-4 md:space-y-6">
      <h4 className="font-bold text-gray-800 text-base md:text-lg mb-3 md:mb-4">Original Order Summary</h4>
      
      {/* Items */}
      <div className="bg-white rounded-lg p-4 md:p-5 border border-gray-200">
        <h5 className="font-semibold text-gray-700 text-sm md:text-base mb-3 md:mb-4">Order Items</h5>
        <div className="space-y-3">
          {refund.items?.map((item, index) => (
            <div key={index} className="flex justify-between items-start border-b border-gray-200 pb-3 last:border-0 last:pb-0">
              <div className="flex-1">
                <div className="font-medium text-gray-800 text-sm md:text-base">{item.ticketTypeName}</div>
                <div className="text-xs md:text-sm text-gray-600">
                  Quantity: {item.quantity} × ₹{item.unitPrice?.toLocaleString() || '0'}
                </div>
                {/* Attendee Information */}
                {item.attendees?.[0] && (
                  <div className="text-xs md:text-sm text-gray-600 mt-1">
                    Attendee: {item.attendees[0].firstName} {item.attendees[0].lastName}
                    {item.attendees[0].seat && (
                      <span className="ml-1 md:ml-2">• Seat: {item.attendees[0].seat.row}{item.attendees[0].seat.number}</span>
                    )}
                    {item.attendees[0].tier && (
                      <span className="ml-1 md:ml-2">• {item.attendees[0].tier.tierName}</span>
                    )}
                  </div>
                )}
              </div>
              <div className="text-right ml-2">
                <div className="font-semibold text-gray-800 text-sm md:text-base">₹{item.totalPrice?.toLocaleString() || '0'}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Breakdown */}
      <div className="bg-gray-50 rounded-lg p-4 md:p-5 border border-gray-200">
        <h5 className="font-semibold text-gray-700 text-sm md:text-base mb-3 md:mb-4">Pricing Breakdown</h5>
        <div className="space-y-2 text-xs md:text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal:</span>
            <span className="font-medium">₹{refund.pricing?.subtotal?.toLocaleString() || '0'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Fees:</span>
            <span className="font-medium">₹{refund.pricing?.fees?.toLocaleString() || '0'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Taxes:</span>
            <span className="font-medium">₹{refund.pricing?.taxes?.toLocaleString() || '0'}</span>
          </div>
          {refund.pricing?.discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Discount:</span>
              <span>-₹{refund.pricing.discount.toLocaleString()}</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-base md:text-lg border-t border-gray-300 pt-2 md:pt-3">
            <span>Total Paid:</span>
            <span className="text-gray-800">₹{refund.pricing?.total?.toLocaleString() || '0'}</span>
          </div>
          <div className="flex justify-between font-bold text-base md:text-lg border-t border-green-300 pt-2 md:pt-3">
            <span className="text-green-600">Refund Amount:</span>
            <span className="text-green-600">₹{getRefundAmount(refund)?.toLocaleString() || '0'}</span>
          </div>
        </div>
      </div>

      {/* Billing Information */}
      {refund.billing && (
        <div className="bg-white rounded-lg p-4 md:p-5 border border-gray-200">
          <h5 className="font-semibold text-gray-700 text-sm md:text-base mb-3 md:mb-4">Billing Information</h5>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 text-xs md:text-sm">
            <div>
              <span className="text-gray-600">Name:</span>
              <span className="font-medium text-gray-800 ml-2">
                {refund.billing.firstName} {refund.billing.lastName}
              </span>
            </div>
            <div>
              <span className="text-gray-600">Email:</span>
              <span className="font-medium text-gray-800 ml-2">
                {refund.billing.email}
              </span>
            </div>
            {refund.billing.address && (
              <>
                <div className="md:col-span-2">
                  <span className="text-gray-600">Address:</span>
                  <span className="font-medium text-gray-800 ml-2">
                    {refund.billing.address.street}, {refund.billing.address.city}
                  </span>
                </div>
                <div className="md:col-span-2">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium text-gray-800 ml-2">
                    {refund.billing.address.state}, {refund.billing.address.country} - {refund.billing.address.zipCode}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );

  const steps = [
    { number: 1, title: 'Overview', component: renderRefundOverview() },
    { number: 2, title: 'Refund Details', component: renderRefundDetails() },
    { number: 3, title: 'Order Summary', component: renderOrderSummary() }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center pb-24 md:pb-0 justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-2xl md:max-w-4xl shadow-xl flex flex-col max-h-[85vh] md:max-h-[90vh] mx-auto">
        {/* Header - Fixed */}
        <div className="flex-shrink-0 flex items-center justify-between p-4 md:p-6 border-b border-gray-200 bg-white rounded-t-xl">
          <div className="flex items-center gap-2 md:gap-3">
            <HiCurrencyDollar className="w-6 h-6 md:w-8 md:h-8 text-green-600" />
            <div>
              <h3 className="font-bold text-gray-800 text-lg md:text-xl">Refund Details</h3>
              <p className="text-gray-600 text-xs md:text-sm">Order #{refund.orderNumber}</p>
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
                  console.log('Download refund statement');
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

export default ViewMyRefund;