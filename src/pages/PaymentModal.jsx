import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { HiLockClosed, HiCalendar, HiTicket, HiArrowLeft, HiCreditCard, HiDeviceMobile, HiEye, HiChevronLeft, HiChevronRight, HiCheckCircle } from 'react-icons/hi';

const PaymentModal = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showPaymentPopup, setShowPaymentPopup] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState('processing'); // processing, success, failed
  const [razorpayResponse, setRazorpayResponse] = useState(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);

  const { event, ticketType, selectedSeats, participantsData } = state || {};
  const token = localStorage.getItem("token");

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // Scroll to top when popup opens/closes
  useEffect(() => {
    if (showPaymentPopup || showVerificationModal) {
      window.scrollTo(0, 0);
    }
  }, [showPaymentPopup, showVerificationModal]);

  useEffect(() => {
    fetchPendingOrders();
  }, []);

  const fetchPendingOrders = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://codiantsolutions.com/api/orders/my', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch orders');
      }

      const data = await response.json();
      const pendingOrders = data.orders?.filter(order => 
        order.payment?.status === 'pending' && order.status === 'pending'
      ) || [];

      if (state?.order && !pendingOrders.some(order => order._id === state.order._id)) {
        pendingOrders.unshift(state.order);
      }

      setOrders(pendingOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
      alert('Failed to load pending orders');
    } finally {
      setLoading(false);
    }
  };

  // Pagination calculations
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentOrders = orders.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(orders.length / itemsPerPage);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const initializeRazorpayPayment = async (order) => {
    try {
      setPaymentProcessing(true);

      // Create Razorpay order
      const razorpayResponse = await fetch(`https://codiantsolutions.com/api/orders/${order._id}/razorpay-order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      });

      if (!razorpayResponse.ok) {
        throw new Error('Failed to create Razorpay order');
      }

      const razorpayData = await razorpayResponse.json();
      
      if (!razorpayData.success) {
        throw new Error('Failed to initialize payment');
      }

      const { razorpayOrder, keyId } = razorpayData;

      // Load Razorpay script
      const isScriptLoaded = await loadRazorpayScript();
      if (!isScriptLoaded) {
        throw new Error('Razorpay SDK failed to load');
      }

      // Razorpay options
      const options = {
        key: keyId,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: 'Event Booking',
        description: `Payment for Order #${order.orderNumber}`,
        order_id: razorpayOrder.id,
        handler: async function (response) {
          // Store the response and show verification modal
          setRazorpayResponse(response);
          setShowVerificationModal(true);
          setVerificationStatus('processing');
          
          // Verify payment
          await verifyPayment(order, response);
        },
        prefill: {
          name: localStorage.getItem('userName') || '',
          email: localStorage.getItem('userEmail') || '',
          contact: localStorage.getItem('userPhone') || ''
        },
        theme: {
          color: '#10B981'
        },
        modal: {
          ondismiss: function() {
            setPaymentProcessing(false);
            setShowPaymentPopup(false);
          }
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
      
    } catch (error) {
      console.error('Error initializing Razorpay:', error);
      alert('Payment initialization failed. Please try again.');
      setPaymentProcessing(false);
    }
  };

  const verifyPayment = async (order, razorpayResponse) => {
    try {
      const paymentData = {
        razorpay_order_id: razorpayResponse.razorpay_order_id,
        razorpay_payment_id: razorpayResponse.razorpay_payment_id,
        razorpay_signature: razorpayResponse.razorpay_signature
      };

      const response = await fetch(`https://codiantsolutions.com/api/orders/${order._id}/pay`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(paymentData)
      });

      if (!response.ok) {
        throw new Error('Payment verification failed');
      }

      const result = await response.json();
      
      // Update verification status to success
      setVerificationStatus('success');
      
      // Wait for 2 seconds to show success message, then navigate
      setTimeout(() => {
        navigate('/success', { 
          state: { 
            paymentOrder: order,
            paymentResult: result,
            event: event,
            ticketType: ticketType,
            razorpayPaymentId: razorpayResponse.razorpay_payment_id
          } 
        });
        setShowVerificationModal(false);
        setShowPaymentPopup(false);
      }, 2000);
      
    } catch (error) {
      console.error('Error verifying payment:', error);
      setVerificationStatus('failed');
      // Don't navigate on failure - let user retry
    } finally {
      setPaymentProcessing(false);
    }
  };

  const handleRetryPayment = () => {
    setShowVerificationModal(false);
    setVerificationStatus('processing');
    if (selectedOrder) {
      initializeRazorpayPayment(selectedOrder);
    }
  };

  const handleProcessPayment = async (order) => {
    if (paymentMethod === 'razorpay') {
      await initializeRazorpayPayment(order);
    } else {
      alert('Please select Razorpay as payment method');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getEventTitle = (order) => {
    if (event?.title) return event.title;
    return order.eventId?.title || 'Event';
  };

  const getEventDate = (order) => {
    if (event?.dates?.startDate) return event.dates.startDate;
    return order.eventId?.dates?.startDate || order.createdAt;
  };

  const getEventLocation = (order) => {
    if (event?.location?.venue?.name) return event.location.venue.name;
    if (event?.location?.name) return event.location.name;
    if (order.eventId?.location?.name) return order.eventId.location.name;
    if (event?.location?.address?.city) return `${event.location.address.city}, ${event.location.address.state}`;
    return 'TBA';
  };

  const getOrderItems = (order) => {
    return order.items || [];
  };

  // Pagination controls
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const nextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-green-50/70 pt-20 pb-16 md:pb-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-green-50/70 pt-24 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header - Mobile Responsive */}
        <div className="flex items-center justify-between mb-6">
          {/* Mobile: Back button and Pending Payments title spaced between */}
          <div className="md:hidden flex items-center justify-between w-full">
            <button
              onClick={() => navigate('/events')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors text-sm"
            >
              <HiArrowLeft className="w-4 h-4" />
            </button>
            
            <h1 className="text-xl font-bold text-gray-800">
              Pending <span className="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">Payments</span>
            </h1>
            
            <div className="w-4 h-4"></div> {/* Spacer for balance */}
          </div>

          {/* Desktop: Back button, Pending Payments title, and spacer spaced between */}
          <div className="hidden md:flex items-center justify-between w-full">
            <button
              onClick={() => navigate('/events')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors text-sm"
            >
              <HiArrowLeft className="w-4 h-4" />
              Back to Events
            </button>
            
            <h1 className="text-2xl font-bold text-gray-800">
              Pending <span className="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">Payments</span>
            </h1>
            
            <div className="w-20"></div> {/* Spacer for balance */}
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8 text-center">
            <HiTicket className="w-10 h-10 md:w-12 md:h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-base md:text-lg font-semibold text-gray-700 mb-2">No Pending Payments</h3>
            <p className="text-gray-500 text-xs md:text-sm mb-6">All your orders are completed.</p>
            <button
              onClick={() => navigate('/events')}
              className="bg-gradient-to-r from-emerald-600 to-green-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:from-emerald-700 hover:to-green-700 transition-all"
            >
              Browse Events
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            {/* Mobile Card View */}
            <div className="md:hidden">
              {currentOrders.map((order) => (
                <div 
                  key={order._id} 
                  className="border-b border-gray-200 p-4 last:border-b-0 active:bg-gray-50 transition-colors"
                  onClick={() => {
                    setSelectedOrder(order);
                    setShowPaymentPopup(true);
                  }}
                >
                  {/* Order Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start">
                      <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-green-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                        <HiTicket className="w-4 h-4 text-white" />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-semibold text-gray-900 line-clamp-2">
                          {getEventTitle(order)}
                        </div>
                        <div className="text-xs text-gray-500">
                          #{order.orderNumber}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-emerald-600">
                        ₹{order.pricing?.total?.toLocaleString() || '0'}
                      </div>
                      <div className="text-xs text-gray-500">Pending</div>
                    </div>
                  </div>

                  {/* Order Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-xs text-gray-600">
                      <HiCalendar className="w-3 h-3 text-emerald-500 mr-2 flex-shrink-0" />
                      <span>{formatDate(getEventDate(order))}</span>
                    </div>
                    <div className="text-xs text-gray-600 line-clamp-2">
                      {getEventLocation(order)}
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="flex items-center justify-center pt-3 border-t border-gray-100">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedOrder(order);
                        setShowPaymentPopup(true);
                      }}
                      className="flex items-center gap-1 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors w-full justify-center"
                    >
                      <HiEye className="w-4 h-4" />
                      Pay Now
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Event Details
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Venue
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentOrders.map((order) => (
                    <tr 
                      key={order._id} 
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => {
                        setSelectedOrder(order);
                        setShowPaymentPopup(true);
                      }}
                    >
                      {/* Event Details */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                            <HiTicket className="w-5 h-5 text-white" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-semibold text-gray-900">
                              {getEventTitle(order)}
                            </div>
                            <div className="text-sm text-gray-500">
                              #{order.orderNumber}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Date */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-900">
                          <HiCalendar className="w-4 h-4 text-emerald-500 mr-2 flex-shrink-0" />
                          {formatDate(getEventDate(order))}
                        </div>
                      </td>

                      {/* Venue */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 max-w-xs truncate">
                          {getEventLocation(order)}
                        </div>
                      </td>

                      {/* Amount */}
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="text-lg font-bold text-emerald-600">
                          ₹{order.pricing?.total?.toLocaleString() || '0'}
                        </div>
                        <div className="text-sm text-gray-500">Pending</div>
                      </td>

                      {/* Action */}
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedOrder(order);
                            setShowPaymentPopup(true);
                          }}
                          className="inline-flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors"
                        >
                          <HiEye className="w-4 h-4" />
                          Pay Now
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="bg-gray-50 px-4 md:px-6 py-3 border-t border-gray-200">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="text-sm text-gray-700">
                    Showing <span className="font-semibold">{indexOfFirstItem + 1}</span> to{' '}
                    <span className="font-semibold">
                      {Math.min(indexOfLastItem, orders.length)}
                    </span> of{' '}
                    <span className="font-semibold">{orders.length}</span> results
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {/* Previous Button */}
                    <button
                      onClick={prevPage}
                      disabled={currentPage === 1}
                      className={`inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                        currentPage === 1
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <HiChevronLeft className="w-4 h-4 mr-1" />
                      <span className="hidden sm:inline">Previous</span>
                    </button>

                    {/* Page Numbers */}
                    <div className="hidden sm:flex space-x-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                        <button
                          key={number}
                          onClick={() => paginate(number)}
                          className={`inline-flex items-center px-3 py-2 border text-sm font-medium rounded-md ${
                            currentPage === number
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {number}
                        </button>
                      ))}
                    </div>

                    {/* Mobile Page Info */}
                    <div className="sm:hidden text-sm text-gray-700">
                      Page {currentPage} of {totalPages}
                    </div>

                    {/* Next Button */}
                    <button
                      onClick={nextPage}
                      disabled={currentPage === totalPages}
                      className={`inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                        currentPage === totalPages
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-white text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <span className="hidden sm:inline">Next</span>
                      <HiChevronRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Payment Popup Modal */}
      {showPaymentPopup && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-4 md:p-6 max-w-md w-full shadow-xl mx-4">
            {/* Header */}
            <div className="flex items-center justify-between mb-4 md:mb-6">
              <div className="flex items-center gap-3">
                <HiLockClosed className="w-5 h-5 md:w-6 md:h-6 text-emerald-600" />
                <div>
                  <h3 className="font-semibold text-gray-800 text-lg md:text-xl">Complete Payment</h3>
                  <p className="text-gray-600 text-xs md:text-sm">Order #{selectedOrder.orderNumber}</p>
                </div>
              </div>
              <button
                onClick={() => setShowPaymentPopup(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors text-lg"
                disabled={paymentProcessing}
              >
                ✕
              </button>
            </div>
            
            {/* Order Summary */}
            <div className="bg-gray-50 rounded-lg p-3 md:p-5 border border-gray-200 mb-4 md:mb-6">
              <h4 className="font-semibold text-gray-800 text-base md:text-lg mb-3 md:mb-4">Order Summary</h4>
              <div className="space-y-2 md:space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 text-xs md:text-sm">Event:</span>
                  <span className="font-medium text-gray-800 text-xs md:text-sm text-right max-w-xs">
                    {getEventTitle(selectedOrder)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 text-xs md:text-sm">Date:</span>
                  <span className="font-medium text-gray-800 text-xs md:text-sm">
                    {formatDate(getEventDate(selectedOrder))}
                  </span>
                </div>
                
                {/* Ticket Details */}
                <div className="border-t border-gray-200 pt-2 md:pt-3 mt-2 md:mt-3">
                  <h5 className="font-medium text-gray-700 text-xs md:text-sm mb-1 md:mb-2">Tickets:</h5>
                  {getOrderItems(selectedOrder).map((item, index) => (
                    <div key={index} className="flex justify-between text-xs md:text-sm mb-1 md:mb-2 last:mb-0">
                      <div>
                        <span className="text-gray-600">{item.ticketTypeName}</span>
                        <span className="text-gray-500 text-xs ml-2">× {item.quantity}</span>
                      </div>
                      <span className="font-medium">₹{item.totalPrice?.toLocaleString() || '0'}</span>
                    </div>
                  ))}
                </div>

                {/* Total Amount */}
                <div className="border-t border-gray-200 pt-2 md:pt-3 mt-2 md:mt-3">
                  <div className="flex justify-between font-semibold text-base md:text-lg">
                    <span>Total Amount:</span>
                    <span className="text-emerald-600">₹{selectedOrder.pricing?.total?.toLocaleString() || '0'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method Info */}
            <div className="mb-4 md:mb-6">
              <div className="flex items-center justify-center gap-2 md:gap-3 p-3 md:p-4 border-2 border-emerald-500 bg-emerald-50 rounded-lg">
                <HiDeviceMobile className="w-5 h-5 md:w-6 md:h-6 text-emerald-600" />
                <div>
                  <div className="font-semibold text-emerald-700 text-xs md:text-sm">Razorpay Secure Payment</div>
                  <div className="text-emerald-600 text-xs">Cards, UPI, Net Banking & more</div>
                </div>
              </div>
            </div>

            {/* Pay Now Button */}
            <button
              onClick={() => handleProcessPayment(selectedOrder)}
              disabled={paymentProcessing}
              className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white py-3 md:py-4 rounded-lg font-semibold text-sm md:text-base hover:from-emerald-700 hover:to-green-700 transition-all disabled:opacity-50 shadow-sm"
            >
              {paymentProcessing ? (
                <div className="flex items-center justify-center gap-2 md:gap-3">
                  <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Opening Payment Gateway...
                </div>
              ) : (
                `Pay ₹${selectedOrder.pricing?.total?.toLocaleString() || '0'}`
              )}
            </button>

            <div className="mt-3 md:mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
              <HiLockClosed className="w-3 h-3 md:w-4 md:h-4" />
              Secure SSL Encryption • Powered by Razorpay
            </div>
          </div>
        </div>
      )}

      {/* Payment Verification Modal */}
      {showVerificationModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-4 md:p-6 max-w-md w-full shadow-xl mx-4">
            <div className="text-center">
              {verificationStatus === 'processing' && (
                <>
                  <div className="w-12 h-12 md:w-16 md:h-16 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mx-auto mb-3 md:mb-4"></div>
                  <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-1 md:mb-2">Verifying Payment</h3>
                  <p className="text-gray-600 text-sm mb-4 md:mb-6">Please wait while we verify your payment...</p>
                </>
              )}

              {verificationStatus === 'success' && (
                <>
                  <HiCheckCircle className="w-12 h-12 md:w-16 md:h-16 text-emerald-500 mx-auto mb-3 md:mb-4" />
                  <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-1 md:mb-2">Payment Successful!</h3>
                  <p className="text-gray-600 text-sm mb-4 md:mb-6">Your payment has been verified successfully.</p>
                  <p className="text-xs md:text-sm text-gray-500">Redirecting to confirmation page...</p>
                </>
              )}

              {verificationStatus === 'failed' && (
                <>
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                    <span className="text-xl md:text-2xl text-red-500">✕</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-1 md:mb-2">Payment Failed</h3>
                  <p className="text-gray-600 text-sm mb-4 md:mb-6">We couldn't verify your payment. Please try again.</p>
                  <div className="flex gap-2 md:gap-3">
                    <button
                      onClick={() => setShowVerificationModal(false)}
                      className="flex-1 border border-gray-300 text-gray-700 py-2 md:py-3 rounded-lg font-semibold text-sm hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleRetryPayment}
                      className="flex-1 bg-emerald-600 text-white py-2 md:py-3 rounded-lg font-semibold text-sm hover:bg-emerald-700 transition-colors"
                    >
                      Try Again
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentModal;