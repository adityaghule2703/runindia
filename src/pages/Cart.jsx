import React, { useState, useEffect } from 'react';
import { 
  HiCalendar, 
  HiLocationMarker, 
  HiClock, 
  HiUsers,
  HiTrash,
  HiPlus,
  HiMinus,
  HiShoppingCart,
  HiTicket,
  HiSelector,
  HiArrowLeft
} from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingItem, setUpdatingItem] = useState(null);
  const navigate = useNavigate();

  // Fetch cart data from API
  const fetchCart = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const token = localStorage.getItem("token");
      const response = await fetch('https://codiantsolutions.com/api/cart', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setCart(data.cart);
    } catch (err) {
      console.error('Error fetching cart:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Update item quantity with optimistic updates
  const updateQuantity = async (itemId, action) => {
    if (action === 'decrease' && cart.items.find(item => item._id === itemId)?.quantity <= 1) {
      return;
    }

    try {
      setUpdatingItem(itemId);
      
      // Optimistic update - update UI immediately
      setCart(prevCart => {
        if (!prevCart) return prevCart;
        
        const updatedItems = prevCart.items.map(item => {
          if (item._id === itemId) {
            const newQuantity = action === 'increase' ? item.quantity + 1 : item.quantity - 1;
            const newSubtotal = item.price * newQuantity;
            
            return {
              ...item,
              quantity: newQuantity,
              subtotal: newSubtotal
            };
          }
          return item;
        });

        const newTotalAmount = updatedItems.reduce((total, item) => total + (item.price * item.quantity), 0);
        
        return {
          ...prevCart,
          items: updatedItems,
          totalAmount: newTotalAmount
        };
      });

      const token = localStorage.getItem("token");
      
      const response = await fetch(`https://codiantsolutions.com/api/cart/update/${itemId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ action })
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // If API call fails, refetch to sync with server
      if (!data.success) {
        throw new Error(data.message || 'Failed to update quantity');
      }
      
      // Refresh cart data to ensure sync with server
      await fetchCart();
      
    } catch (err) {
      console.error('Error updating quantity:', err);
      // Removed alert for quantity updates
      // Revert optimistic update on error
      fetchCart();
    } finally {
      setUpdatingItem(null);
    }
  };

  // Remove item from cart with optimistic update
  const removeItem = async (itemId) => {
    try {
      setUpdatingItem(itemId);
      
      // Optimistic update - remove from UI immediately
      setCart(prevCart => {
        if (!prevCart) return prevCart;
        
        const updatedItems = prevCart.items.filter(item => item._id !== itemId);
        const newTotalAmount = updatedItems.reduce((total, item) => total + (item.price * item.quantity), 0);
        
        return {
          ...prevCart,
          items: updatedItems,
          totalAmount: newTotalAmount
        };
      });

      const token = localStorage.getItem("token");
      
      const response = await fetch(`https://codiantsolutions.com/api/cart/remove/${itemId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.message || 'Failed to remove item');
      }
      
      // Refresh cart data to ensure sync with server
      await fetchCart();
      
    } catch (err) {
      console.error('Error removing item:', err);
      alert('Error removing item: ' + err.message);
      
      // Revert optimistic update on error
      fetchCart();
    } finally {
      setUpdatingItem(null);
    }
  };

  // Clear entire cart
  const clearCart = async () => {
    if (!window.confirm('Are you sure you want to clear your entire cart?')) return;
    
    try {
      // Optimistic update - clear UI immediately
      setCart(null);

      const token = localStorage.getItem("token");
      
      const response = await fetch('https://codiantsolutions.com/api/cart/clear', {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      if (!data.success) {
        throw new Error(data.message || 'Failed to clear cart');
      }
      
      // Refresh to ensure sync
      await fetchCart();
      
    } catch (err) {
      console.error('Error clearing cart:', err);
      alert('Error clearing cart: ' + err.message);
      
      // Revert optimistic update on error
      fetchCart();
    }
  };

  // Proceed to checkout
  const proceedToCheckout = () => {
    if (cart && cart.items.length > 0) {
      navigate('/checkout', { state: { cart } });
    }
  };

  // Continue shopping
  const continueShopping = () => {
    navigate('/events');
  };

  // Handle slot selection
  const handleSelectSlot = (eventId, ticketTypeId, quantity) => {
    console.log('Navigating to slot booking with:', { 
      eventId, 
      ticketTypeId, 
      quantity,
      fromCart: true 
    });
    
    navigate('/slot-booking', { 
      state: { 
        eventId,
        ticketTypeId,
        fromCart: true,
        cartQuantity: parseInt(quantity)
      } 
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50/70 flex items-center justify-center pt-20 pb-16 md:pb-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your cart...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50/70 flex items-center justify-center pt-20 pb-16 md:pb-8">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Error Loading Cart</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={fetchCart}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50/70 pt-20 pb-20 md:pb-8">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
              <HiShoppingCart className="w-8 h-8 md:w-12 md:h-12 text-gray-400" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3 md:mb-4">Your Cart is Empty</h2>
            <p className="text-gray-600 mb-6 md:mb-8 max-w-md mx-auto text-sm md:text-base">
              Looks like you haven't added any events to your cart yet. Explore our events and find something you'll love!
            </p>
            <button 
              onClick={continueShopping}
              className="bg-blue-600 text-white px-6 py-3 md:px-8 md:py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm md:text-base"
            >
              Browse Events
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50/70 pt-20 pb-20 md:pb-8">
      <div className="max-w-4xl mx-auto px-4 py-6 md:py-8">
        {/* Header - Mobile Responsive */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
          {/* Mobile: Back button and Shopping Cart title spaced between */}
          <div className="md:hidden flex items-center justify-between w-full">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors text-sm"
            >
              <HiArrowLeft className="w-4 h-4" />
            </button>
            
            <h1 className="text-xl font-bold text-gray-800">Shopping Cart</h1>
            
            <div className="w-4 h-4"></div> {/* Spacer for balance */}
          </div>

          {/* Desktop: Shopping Cart title and total amount */}
          <div className="hidden md:flex items-center justify-between w-full">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Shopping Cart</h1>
              <p className="text-gray-600">
                Review your selected events and proceed to checkout
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">
                Total: ₹{cart.totalAmount}
              </div>
              <div className="text-sm text-gray-600">
                {cart.items.length} item{cart.items.length !== 1 ? 's' : ''}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:gap-8">
          {/* Cart Items */}
          <div>
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              {/* Cart Header - Desktop */}
              <div className="hidden md:block p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-gray-800">
                    Cart Items ({cart.items.length})
                  </h2>
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={clearCart}
                      className="text-red-600 hover:text-red-700 text-sm font-medium flex items-center gap-1"
                    >
                      <HiTrash className="w-4 h-4" />
                      Clear Cart
                    </button>
                  </div>
                </div>
              </div>

              {/* Cart Header - Mobile */}
              <div className="md:hidden p-4 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {cart.items.length} Item{cart.items.length !== 1 ? 's' : ''}
                  </h2>
                  <button 
                    onClick={clearCart}
                    className="text-red-600 hover:text-red-700 text-sm font-medium flex items-center gap-1"
                  >
                    <HiTrash className="w-4 h-4" />
                    Clear All
                  </button>
                </div>
              </div>

              {/* Cart Items List */}
              <div className="divide-y divide-gray-200">
                {cart.items.map((item) => {
                  return (
                    <div key={item._id} className="p-4 md:p-6">
                      {/* Mobile: Full-width Image */}
                      <div className="md:hidden mb-4">
                        <img 
                          src={getEventImage(item.eventId)} 
                          alt={item.eventId.title}
                          className="w-full h-48 rounded-lg object-cover border border-gray-200"
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80';
                          }}
                        />
                      </div>

                      <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                        {/* Desktop: Regular Image */}
                        <div className="hidden md:flex flex-shrink-0">
                          <img 
                            src={getEventImage(item.eventId)} 
                            alt={item.eventId.title}
                            className="w-28 h-28 rounded-lg object-cover border border-gray-200"
                            onError={(e) => {
                              e.target.src = 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80';
                            }}
                          />
                        </div>

                        {/* Event Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start mb-2 md:mb-3">
                            <h3 className="text-base md:text-xl font-semibold text-gray-800 line-clamp-2">
                              {item.eventId.title}
                            </h3>
                            <button 
                              onClick={() => removeItem(item._id)}
                              disabled={updatingItem === item._id}
                              className="text-gray-400 hover:text-red-500 transition-colors p-1 md:p-2 rounded-lg hover:bg-red-50 flex-shrink-0 ml-2"
                            >
                              {updatingItem === item._id ? (
                                <div className="animate-spin rounded-full w-4 h-4 border-b-2 border-red-600"></div>
                              ) : (
                                <HiTrash className="w-4 h-4 md:w-5 md:h-5" />
                              )}
                            </button>
                          </div>

                          {/* Ticket Type and Price */}
                          <div className="flex items-center gap-2 mb-3 md:mb-4">
                            <HiTicket className="w-4 h-4 text-blue-500 flex-shrink-0" />
                            <span className="text-sm font-medium text-gray-700 capitalize truncate">
                              {item.ticketTypeId.name}
                            </span>
                            <span className="text-base md:text-lg font-bold text-blue-600 ml-auto">
                              ₹{item.price * item.quantity}
                            </span>
                          </div>

                          {/* Event Date and Location */}
                          <div className="grid grid-cols-1 gap-2 text-xs md:text-sm text-gray-600 mb-3 md:mb-4">
                            <div className="flex items-center gap-2">
                              <HiCalendar className="w-4 h-4 text-amber-500 flex-shrink-0" />
                              <span>{formatDate(item.eventId.dates.startDate)}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <HiLocationMarker className="w-4 h-4 text-blue-500 flex-shrink-0" />
                              <span className="truncate">
                                {item.eventId.location?.venue?.name || item.eventId.location?.name || 'Venue TBA'}
                              </span>
                            </div>
                          </div>

                          {/* Quantity Controls and Slot Selection */}
                          <div className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
                            {/* Quantity Controls */}
                            <div className="flex items-center justify-between md:justify-start">
                              <span className="text-sm font-medium text-gray-700 md:mr-4">Quantity:</span>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => updateQuantity(item._id, 'decrease')}
                                  disabled={updatingItem === item._id || item.quantity <= 1}
                                  className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                                >
                                  <HiMinus className="w-3 h-3" />
                                </button>
                                
                                <span className="w-8 text-center font-medium text-gray-800">
                                  {updatingItem === item._id ? (
                                    <div className="animate-spin rounded-full w-4 h-4 border-b-2 border-blue-600 mx-auto"></div>
                                  ) : (
                                    item.quantity
                                  )}
                                </span>
                                
                                <button
                                  onClick={() => updateQuantity(item._id, 'increase')}
                                  disabled={updatingItem === item._id}
                                  className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                                >
                                  <HiPlus className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                            
                            {/* Select Slot Button */}
                            <button
                              onClick={() => handleSelectSlot(item.eventId._id, item.ticketTypeId._id, item.quantity)}
                              className="bg-green-600 text-white px-4 py-2 md:px-6 md:py-2 rounded-lg hover:bg-green-700 transition-colors font-medium text-sm md:text-base flex items-center gap-2 justify-center"
                            >
                              <HiSelector className="w-4 h-4" />
                              Select Slot ({item.quantity})
                            </button>
                          </div>

                          {/* Price Breakdown */}
                          <div className="mt-2 text-xs md:text-sm text-gray-500 text-right">
                            ₹{item.price} × {item.quantity} tickets
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Total Amount - Mobile */}
              <div className="md:hidden p-4 border-t border-gray-200 bg-gray-50">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-800">Total:</span>
                  <span className="text-xl font-bold text-blue-600">₹{cart.totalAmount}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 md:mt-6 flex flex-col sm:flex-row gap-3 md:gap-4">
              <button 
                onClick={continueShopping}
                className="flex-1 bg-white border border-gray-300 text-gray-700 px-4 py-3 md:px-6 md:py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm md:text-base"
              >
                Continue Shopping
              </button>
              <button 
                onClick={proceedToCheckout}
                className="flex-1 bg-blue-600 text-white px-4 py-3 md:px-6 md:py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm md:text-base"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 md:mt-8 bg-blue-50 rounded-lg p-3 md:p-4 border border-blue-200">
          <h3 className="font-semibold text-blue-800 mb-1 md:mb-2 flex items-center gap-2 text-sm md:text-base">
            <HiUsers className="w-4 h-4" />
            Need Help?
          </h3>
          <p className="text-xs md:text-sm text-blue-700">
            For any questions about your order, contact our support team at support@runindia.com
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;