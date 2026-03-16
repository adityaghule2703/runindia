import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiCalendar, HiTicket, HiArrowLeft, HiCheckCircle, HiXCircle, HiClock, HiEye, HiChevronLeft, HiChevronRight, HiCurrencyDollar } from 'react-icons/hi';
import ViewMyRefund from './ViewMyRefund';

const MyRefunds = () => {
  const navigate = useNavigate();
  const [refunds, setRefunds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRefund, setSelectedRefund] = useState(null);
  const [showRefundDetails, setShowRefundDetails] = useState(false);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchRefunds();
  }, []);

  const fetchRefunds = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://codiantsolutions.com/api/orders/my-refunds', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch refunds');
      }

      const data = await response.json();
      
      // Sort refunds by latest first
      const sortedRefunds = (data.orders || [])
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
      setRefunds(sortedRefunds);
    } catch (error) {
      console.error('Error fetching refunds:', error);
      alert('Failed to load your refunds');
    } finally {
      setLoading(false);
    }
  };

  // Pagination calculations
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentRefunds = refunds.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(refunds.length / itemsPerPage);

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

  const getRefundStatus = (refund) => {
    // Handle all possible status scenarios
    if (refund.refundStatus === 'completed') return 'completed';
    if (refund.refundStatus === 'pending_approval') return 'pending';
    if (refund.refundStatus === 'rejected') return 'rejected';
    if (refund.payment?.status === 'refunded') return 'completed';
    if (refund.status === 'refunded') return 'completed';
    
    // Check refund requests status
    const activeRequest = refund.activeRefundRequest;
    if (activeRequest) {
      if (activeRequest.status === 'approved') return 'completed';
      if (activeRequest.status === 'rejected') return 'rejected';
      if (activeRequest.status === 'pending') return 'pending';
    }
    
    return refund.refundStatus || 'pending';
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
      case 'failed':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
      case 'approved':
        return <HiCheckCircle className="w-4 h-4" />;
      case 'pending':
      case 'pending_approval':
        return <HiClock className="w-4 h-4" />;
      case 'rejected':
      case 'failed':
        return <HiXCircle className="w-4 h-4" />;
      default:
        return <HiClock className="w-4 h-4" />;
    }
  };

  const handleViewRefund = (refund) => {
    setSelectedRefund(refund);
    setShowRefundDetails(true);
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
          <p className="mt-4 text-gray-600">Loading your refunds...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50/70 pt-24 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header - Mobile Responsive */}
        <div className="flex items-center justify-between mb-6">
          {/* Mobile: Back button and My Refunds title spaced between */}
          <div className="md:hidden flex items-center justify-between w-full">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors text-sm"
            >
              <HiArrowLeft className="w-4 h-4" />
            </button>
            
            <h1 className="text-xl font-bold text-gray-800">
              My <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">Refunds</span>
            </h1>
            
            <div className="w-4 h-4"></div> {/* Spacer for balance */}
          </div>

          {/* Desktop: Back button, My Refunds title, and spacer spaced between */}
          <div className="hidden md:flex items-center justify-between w-full">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors text-sm"
            >
              <HiArrowLeft className="w-4 h-4" />
              Back
            </button>
            
            <h1 className="text-2xl font-bold text-gray-800">
              My <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">Refunds</span>
            </h1>
            
            <div className="w-20"></div> {/* Spacer for balance */}
          </div>
        </div>

        {refunds.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8 text-center">
            <HiCurrencyDollar className="w-10 h-10 md:w-12 md:h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-base md:text-lg font-semibold text-gray-700 mb-2">No Refunds Found</h3>
            <p className="text-gray-500 text-xs md:text-sm mb-6">You don't have any refund requests or processed refunds yet.</p>
            <button
              onClick={() => navigate('/myorders')}
              className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:from-indigo-700 hover:to-blue-700 transition-all"
            >
              View My Orders
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            {/* Mobile Card View */}
            <div className="md:hidden">
              {currentRefunds.map((refund) => {
                const refundStatus = getRefundStatus(refund);
                const refundAmount = getRefundAmount(refund);
                const refundReason = getRefundReason(refund);

                return (
                  <div key={refund._id} className="border-b border-gray-200 p-4 last:border-b-0">
                    {/* Refund Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start">
                        <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                          <HiCurrencyDollar className="w-4 h-4 text-white" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-semibold text-gray-900 line-clamp-2">
                            {getEventTitle(refund)}
                          </div>
                          <div className="text-xs text-gray-500">
                            #{refund.orderNumber}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-green-600">
                          ₹{refundAmount?.toLocaleString() || '0'}
                        </div>
                        <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(refundStatus)} mt-1`}>
                          {getStatusIcon(refundStatus)}
                          <span>
                            {refundStatus === 'pending_approval' ? 'Pending' : refundStatus.charAt(0).toUpperCase() + refundStatus.slice(1)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Refund Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-xs text-gray-600">
                        <HiCalendar className="w-3 h-3 text-indigo-500 mr-2 flex-shrink-0" />
                        <span>{formatDate(getEventDate(refund))}</span>
                      </div>
                      <div className="text-xs text-gray-600 line-clamp-2">
                        <span className="font-medium">Reason:</span> {refundReason}
                      </div>
                      <div className="text-xs text-gray-500">
                        {refundStatus === 'completed' ? 
                          `Refunded: ${formatDate(getRefundDate(refund))}` : 
                          `Requested: ${formatDate(refund.refundRequests?.[0]?.requestedAt || refund.createdAt)}`
                        }
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="flex items-center justify-center pt-3 border-t border-gray-100">
                      <button 
                        onClick={() => handleViewRefund(refund)}
                        className="flex items-center gap-1 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors w-full justify-center"
                      >
                        <HiEye className="w-4 h-4" />
                        View Details
                      </button>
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
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Refund Details
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Event Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Refund Reason
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Refund Amount
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentRefunds.map((refund) => {
                    const refundStatus = getRefundStatus(refund);
                    const refundAmount = getRefundAmount(refund);
                    const refundReason = getRefundReason(refund);
                    
                    return (
                      <tr 
                        key={refund._id} 
                        className="hover:bg-gray-50 transition-colors"
                      >
                        {/* Refund Details */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                              <HiCurrencyDollar className="w-5 h-5 text-white" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-semibold text-gray-900">
                                {getEventTitle(refund)}
                              </div>
                              <div className="text-sm text-gray-500">
                                #{refund.orderNumber}
                              </div>
                              <div className="text-xs text-gray-400">
                                {refundStatus === 'completed' ? `Refunded: ${formatDate(getRefundDate(refund))}` : `Requested: ${formatDate(refund.refundRequests?.[0]?.requestedAt || refund.createdAt)}`}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Event Date */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center text-sm text-gray-900">
                            <HiCalendar className="w-4 h-4 text-indigo-500 mr-2 flex-shrink-0" />
                            {formatDate(getEventDate(refund))}
                          </div>
                        </td>

                        {/* Refund Reason */}
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900 max-w-xs truncate" title={refundReason}>
                            {refundReason}
                          </div>
                        </td>

                        {/* Status */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(refundStatus)}`}>
                            {getStatusIcon(refundStatus)}
                            {refundStatus === 'pending_approval' ? 'Pending Approval' : refundStatus.charAt(0).toUpperCase() + refundStatus.slice(1)}
                          </div>
                        </td>

                        {/* Refund Amount */}
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <div className="text-lg font-bold text-green-600">
                            ₹{refundAmount?.toLocaleString() || '0'}
                          </div>
                          <div className="text-sm text-gray-500">
                            {refund.pricing?.currency || 'USD'}
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button 
                              onClick={() => handleViewRefund(refund)}
                              className="inline-flex items-center gap-2 bg-indigo-600 text-white px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
                            >
                              <HiEye className="w-4 h-4" />
                              View Details
                            </button>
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
                      {Math.min(indexOfLastItem, refunds.length)}
                    </span> of{' '}
                    <span className="font-semibold">{refunds.length}</span> refunds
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
      </div>

      {/* ViewMyRefund Popup */}
      <ViewMyRefund 
        refund={selectedRefund}
        isOpen={showRefundDetails}
        onClose={() => setShowRefundDetails(false)}
      />
    </div>
  );
};

export default MyRefunds;