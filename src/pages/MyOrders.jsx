import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { HiCalendar, HiTicket, HiArrowLeft, HiCheckCircle, HiXCircle, HiClock, HiEye, HiChevronLeft, HiChevronRight, HiTrash, HiRefresh, HiCurrencyDollar, HiReceiptRefund } from 'react-icons/hi';
import ViewMyOrder from './ViewMyOrder';

const MyOrders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showTicketDetails, setShowTicketDetails] = useState(false);
  const [cancellingOrder, setCancellingOrder] = useState(null);
  const [refundingOrder, setRefundingOrder] = useState(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10); // 10 items per page

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://codiantsolutions.com/api/orders/my?limit=1000', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch orders');
      }

      const data = await response.json();
      
      // Filter only completed orders and sort by latest first
      const completedOrders = (data.orders || [])
        .filter(order => getPaymentStatus(order) === 'completed')
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); // Sort by latest first
        
      setOrders(completedOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
      alert('Failed to load your orders');
    } finally {
      setLoading(false);
    }
  };

  const cancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order? This action cannot be undone.')) {
      return;
    }

    try {
      setCancellingOrder(orderId);
      const response = await fetch(`https://codiantsolutions.com/api/orders/${orderId}/cancel`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to cancel order');
      }

      const result = await response.json();
      
      // Update the orders list with the cancelled order
      setOrders(prevOrders => 
        prevOrders.map(order => 
          order._id === orderId 
            ? { ...order, status: 'cancelled', payment: { ...order.payment, status: 'failed' } }
            : order
        )
      );
      
      alert('Order cancelled successfully!');
    } catch (error) {
      console.error('Error cancelling order:', error);
      alert('Failed to cancel order. Please try again.');
    } finally {
      setCancellingOrder(null);
    }
  };

  const requestRefund = async (orderId) => {
    const reason = prompt('Please provide a reason for your refund request:', 'Unable to attend the event');
    
    if (!reason || reason.trim() === '') {
      alert('Refund reason is required.');
      return;
    }

    if (!window.confirm('Are you sure you want to request a refund for this order?')) {
      return;
    }

    try {
      setRefundingOrder(orderId);
      const response = await fetch(`https://codiantsolutions.com/api/orders/${orderId}/refund-request`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          reason: reason.trim()
        })
      });

      if (!response.ok) {
        throw new Error('Failed to submit refund request');
      }

      const result = await response.json();
      
      // Update the orders list to reflect refund request
      setOrders(prevOrders => 
        prevOrders.map(order => 
          order._id === orderId 
            ? { 
                ...order, 
                refundRequested: true,
                refundStatus: 'pending',
                refundReason: reason.trim()
              }
            : order
        )
      );
      
      alert('Refund request submitted successfully! We will process your request shortly.');
    } catch (error) {
      console.error('Error requesting refund:', error);
      alert('Failed to submit refund request. Please try again.');
    } finally {
      setRefundingOrder(null);
    }
  };

  // Check if order can be cancelled
  const canCancelOrder = (order) => {
    const paymentStatus = getPaymentStatus(order);
    const orderStatus = getOrderStatus(order);
    
    // Allow cancellation only for pending payments or confirmed orders that haven't passed event date
    if (paymentStatus === 'pending') return true;
    if (orderStatus === 'confirmed') {
      const eventDate = new Date(getEventDate(order));
      const now = new Date();
      return eventDate > now; // Can cancel if event hasn't happened yet
    }
    return false;
  };

  // Check if order can be refunded - SIMPLIFIED VERSION
  const canRefundOrder = (order) => {
    console.log('Checking refund eligibility for order:', order._id, order);
    
    const paymentStatus = getPaymentStatus(order);
    const orderStatus = getOrderStatus(order);
    
    console.log('Payment status:', paymentStatus);
    console.log('Order status:', orderStatus);
    
    // Basic eligibility: completed payment and confirmed order
    if (paymentStatus !== 'completed' || orderStatus !== 'confirmed') {
      console.log('Not eligible: payment not completed or order not confirmed');
      return false;
    }

    // Check if event is in the future
    const eventDate = new Date(getEventDate(order));
    const now = new Date();
    const isEventFuture = eventDate > now;
    console.log('Event date:', eventDate, 'Now:', now, 'Is future:', isEventFuture);

    // Check if refund hasn't been requested already - SIMPLIFIED CHECK
    const hasRefundBeenRequested = 
      order.refundRequested === true || 
      order.refundStatus === 'pending' ||
      order.refundStatus === 'approved' ||
      order.refundStatus === 'refund_requested' ||
      (order.refundRequests && order.refundRequests.length > 0);

    console.log('Has refund been requested:', hasRefundBeenRequested);
    console.log('Refund requested flag:', order.refundRequested);
    console.log('Refund status:', order.refundStatus);
    console.log('Refund requests array:', order.refundRequests);

    const canRefund = isEventFuture && !hasRefundBeenRequested;
    console.log('Final canRefund result:', canRefund);
    
    return canRefund;
  };

  // Get refund status text and color
  const getRefundStatusInfo = (order) => {
    // Check if there are refund requests
    if (order.refundRequests && order.refundRequests.length > 0) {
      const refundRequest = order.refundRequests[0];
      switch (refundRequest.status) {
        case 'pending':
          return { text: 'Pending', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' };
        case 'approved':
          return { text: 'Approved', color: 'bg-green-100 text-green-800 border-green-200' };
        case 'rejected':
          return { text: 'Rejected', color: 'bg-red-100 text-red-800 border-red-200' };
        default:
          return { text: 'Requested', color: 'bg-purple-100 text-purple-800 border-purple-200' };
      }
    }
    
    // Check refundStatus field
    if (order.refundStatus) {
      switch (order.refundStatus) {
        case 'pending':
          return { text: 'Pending', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' };
        case 'approved':
          return { text: 'Approved', color: 'bg-green-100 text-green-800 border-green-200' };
        case 'rejected':
          return { text: 'Rejected', color: 'bg-red-100 text-red-800 border-red-200' };
        case 'processed':
          return { text: 'Processed', color: 'bg-blue-100 text-blue-800 border-blue-200' };
        case 'refund_requested':
          return { text: 'Requested', color: 'bg-purple-100 text-purple-800 border-purple-200' };
        case 'none':
          return { text: '-', color: 'bg-gray-100 text-gray-800 border-gray-200' };
        default:
          return { text: 'Requested', color: 'bg-gray-100 text-gray-800 border-gray-200' };
      }
    }

    // If no refund status information, show dash
    return { text: '-', color: 'bg-gray-100 text-gray-800 border-gray-200' };
  };

  // Get refund status text for display
  const getRefundStatusText = (order) => {
    const refundStatusInfo = getRefundStatusInfo(order);
    return refundStatusInfo.text;
  };

  // Get refund status color for display
  const getRefundStatusColor = (order) => {
    const refundStatusInfo = getRefundStatusInfo(order);
    return refundStatusInfo.color;
  };

  // Pagination calculations
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentOrders = orders.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(orders.length / itemsPerPage);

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

  const getOrderItems = (order) => {
    return order.items || [];
  };

  const getPaymentStatus = (order) => {
    if (order.payment?.status === 'completed') return 'completed';
    if (order.payment?.status === 'pending') return 'pending';
    if (order.payment?.status === 'failed') return 'failed';
    return 'pending';
  };

  const getOrderStatus = (order) => {
    if (order.status === 'confirmed') return 'confirmed';
    if (order.status === 'pending') return 'pending';
    if (order.status === 'cancelled') return 'cancelled';
    return order.status || 'pending';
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
        return <HiClock className="w-4 h-4" />;
      case 'failed':
      case 'cancelled':
        return <HiXCircle className="w-4 h-4" />;
      default:
        return <HiClock className="w-4 h-4" />;
    }
  };

  const handlePayNow = (order) => {
    navigate('/payment-modal', { state: { order } });
  };

  const handleViewTickets = (order) => {
    setSelectedOrder(order);
    setShowTicketDetails(true);
  };

  // Navigate to MyRefunds page
  const handleViewRefunds = () => {
    navigate('/myrefunds');
  };

  // Pagination controls
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const nextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50/70 pt-20 pb-16 md:pb-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50/70 pt-24 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header - Mobile Responsive */}
        <div className="flex items-center justify-between mb-6">
          {/* Mobile: Back button and My Orders title spaced between */}
          <div className="md:hidden flex items-center justify-between w-full">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors text-sm"
            >
              <HiArrowLeft className="w-4 h-4" />
            </button>
            
            <h1 className="text-xl font-bold text-gray-800">
              My <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">Orders</span>
            </h1>
            
            <div className="w-4 h-4"></div> {/* Spacer for balance */}
          </div>

          {/* Desktop: Back button, My Orders title, and View Refunds button spaced between */}
          <div className="hidden md:flex items-center justify-between w-full">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors text-sm"
            >
              <HiArrowLeft className="w-4 h-4" />
              Back
            </button>
            
            <h1 className="text-2xl font-bold text-gray-800">
              My <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">Orders</span>
            </h1>
            
            <button
              onClick={handleViewRefunds}
              className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:from-green-700 hover:to-emerald-700 transition-all"
            >
              <HiCurrencyDollar className="w-4 h-4" />
              View Refunds
            </button>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8 text-center">
            <HiTicket className="w-10 h-10 md:w-12 md:h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-base md:text-lg font-semibold text-gray-700 mb-2">No Completed Orders Found</h3>
            <p className="text-gray-500 text-xs md:text-sm mb-6">You don't have any completed orders yet.</p>
            <div className="flex flex-col md:flex-row gap-3 md:gap-4 justify-center">
              <button
                onClick={() => navigate('/events')}
                className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:from-indigo-700 hover:to-blue-700 transition-all"
              >
                Browse Events
              </button>
              <button
                onClick={handleViewRefunds}
                className="flex items-center justify-center gap-2 border border-green-600 text-green-600 px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-green-50 transition-all"
              >
                <HiCurrencyDollar className="w-4 h-4" />
                Check Refunds
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            {/* Mobile Card View */}
            <div className="md:hidden">
              {currentOrders.map((order) => {
                const paymentStatus = getPaymentStatus(order);
                const orderStatus = getOrderStatus(order);
                const isPendingPayment = paymentStatus === 'pending';
                const canCancel = canCancelOrder(order);
                const canRefund = canRefundOrder(order);
                const refundStatusText = getRefundStatusText(order);
                const refundStatusColor = getRefundStatusColor(order);

                return (
                  <div key={order._id} className="border-b border-gray-200 p-4 last:border-b-0">
                    {/* Order Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start">
                        <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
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
                        <div className="text-sm font-bold text-indigo-600">
                          ₹{order.pricing?.total?.toLocaleString() || '0'}
                        </div>
                        <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(paymentStatus)} mt-1`}>
                          {getStatusIcon(paymentStatus)}
                          <span>{paymentStatus.charAt(0).toUpperCase() + paymentStatus.slice(1)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Order Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-xs text-gray-600">
                        <HiCalendar className="w-3 h-3 text-indigo-500 mr-2 flex-shrink-0" />
                        <span>{formatDate(getEventDate(order))}</span>
                      </div>
                      <div className="text-xs text-gray-600">
                        {getEventLocation(order)}
                      </div>
                      <div className="flex items-center">
                        <span className="text-xs text-gray-500 mr-2">Refund Status:</span>
                        <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${refundStatusColor}`}>
                          <span>{refundStatusText}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <button 
                        onClick={() => handleViewTickets(order)}
                        className="flex items-center gap-1 bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-green-700 transition-colors"
                      >
                        <HiEye className="w-3 h-3" />
                        View
                      </button>
                      
                      <div className="flex items-center gap-2">
                        {(true || canRefund) && (
                          <button 
                            onClick={() => requestRefund(order._id)}
                            disabled={refundingOrder === order._id}
                            className="flex items-center gap-1 bg-purple-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <HiReceiptRefund className="w-3 h-3" />
                            Refund
                          </button>
                        )}
                        
                        {canCancel && (
                          <button 
                            onClick={() => cancelOrder(order._id)}
                            disabled={cancellingOrder === order._id}
                            className="flex items-center gap-1 bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <HiTrash className="w-3 h-3" />
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-48">
                      Order Details
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-40">
                      Event Date
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-44">
                      Venue
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-28">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-32">
                      Refund Status
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider w-28">
                      Amount
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider w-32">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentOrders.map((order) => {
                    const paymentStatus = getPaymentStatus(order);
                    const orderStatus = getOrderStatus(order);
                    const isPendingPayment = paymentStatus === 'pending';
                    const canCancel = canCancelOrder(order);
                    const canRefund = canRefundOrder(order);
                    const refundStatusText = getRefundStatusText(order);
                    const refundStatusColor = getRefundStatusColor(order);

                    return (
                      <tr 
                        key={order._id} 
                        className="hover:bg-gray-50 transition-colors"
                      >
                        {/* Order Details */}
                        <td className="px-4 py-4">
                          <div className="flex items-start">
                            <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                              <HiTicket className="w-4 h-4 text-white" />
                            </div>
                            <div className="ml-3 min-w-0">
                              <div className="text-sm font-semibold text-gray-900 truncate">
                                {getEventTitle(order)}
                              </div>
                              <div className="text-sm text-gray-500">
                                #{order.orderNumber}
                              </div>
                              <div className="text-xs text-gray-400">
                                {formatDate(order.createdAt)}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Event Date */}
                        <td className="px-4 py-4">
                          <div className="flex items-center text-sm text-gray-900">
                            <HiCalendar className="w-4 h-4 text-indigo-500 mr-2 flex-shrink-0" />
                            <span className="break-words">{formatDate(getEventDate(order))}</span>
                          </div>
                        </td>

                        {/* Venue */}
                        <td className="px-4 py-4">
                          <div className="text-sm text-gray-900 break-words">
                            {getEventLocation(order)}
                          </div>
                        </td>

                        {/* Payment Status */}
                        <td className="px-4 py-4">
                          <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(paymentStatus)}`}>
                            {getStatusIcon(paymentStatus)}
                            <span className="truncate">{paymentStatus.charAt(0).toUpperCase() + paymentStatus.slice(1)}</span>
                          </div>
                        </td>

                        {/* Refund Status */}
                        <td className="px-4 py-4">
                          <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${refundStatusColor}`}>
                            <span className="truncate">{refundStatusText}</span>
                          </div>
                        </td>

                        {/* Amount */}
                        <td className="px-4 py-4 text-right">
                          <div className="text-sm font-bold text-indigo-600">
                            ₹{order.pricing?.total?.toLocaleString() || '0'}
                          </div>
                          <div className="text-xs text-gray-500">
                            {order.pricing?.currency || 'USD'}
                          </div>
                        </td>

                        {/* Actions - ICONS ONLY */}
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-center gap-2">
                            {/* View Tickets Button */}
                            <button 
                              onClick={() => handleViewTickets(order)}
                              className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                              title="View Tickets"
                            >
                              <HiEye className="w-4 h-4" />
                            </button>
                            
                            {/* Refund Button */}
                            {(true || canRefund) && (
                              <button 
                                onClick={() => requestRefund(order._id)}
                                disabled={refundingOrder === order._id}
                                className="p-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Request Refund"
                              >
                                <HiReceiptRefund className="w-4 h-4" />
                              </button>
                            )}
                            
                            {/* Cancel Button */}
                            {canCancel && (
                              <button 
                                onClick={() => cancelOrder(order._id)}
                                disabled={cancellingOrder === order._id}
                                className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                title="Cancel Order"
                              >
                                <HiTrash className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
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
                    <span className="font-semibold">{orders.length}</span> completed orders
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
                              ? 'bg-indigo-600 text-white border-indigo-600'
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

        {/* Mobile View Refunds Button - Only shown on mobile and placed at bottom */}
        <div className="md:hidden mt-6">
          <button
            onClick={handleViewRefunds}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-3 rounded-lg font-semibold text-sm hover:from-green-700 hover:to-emerald-700 transition-all w-full"
          >
            <HiCurrencyDollar className="w-4 h-4" />
            View Refunds
          </button>
        </div>
      </div>

      {/* ViewMyOrder Popup */}
      <ViewMyOrder 
        order={selectedOrder}
        isOpen={showTicketDetails}
        onClose={() => setShowTicketDetails(false)}
      />
    </div>
  );
};

export default MyOrders;