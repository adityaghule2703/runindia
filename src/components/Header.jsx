import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { FiShoppingCart, FiDollarSign, FiPackage, FiShoppingBag } from 'react-icons/fi';
import { FaQrcode } from 'react-icons/fa';
import QrScanner from 'qr-scanner';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartItemsCount, setCartItemsCount] = useState(0);
  const [pendingOrdersCount, setPendingOrdersCount] = useState(0);
  const [myOrdersCount, setMyOrdersCount] = useState(0);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [scanResult, setScanResult] = useState('');
  const videoRef = useRef(null);
  const qrScannerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const headerRef = useRef(null);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // Fetch cart items count from API
  useEffect(() => {
    const fetchCartCount = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setCartItemsCount(0);
          return;
        }

        const response = await fetch('https://codiantsolutions.com/api/cart', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          if (data.cart && data.cart.items) {
            setCartItemsCount(data.cart.items.length);
          } else {
            setCartItemsCount(0);
          }
        }
      } catch (error) {
        console.error('Error fetching cart count:', error);
        setCartItemsCount(0);
      }
    };

    fetchCartCount();
  }, [location]);

  // Helper function to get payment status
  const getPaymentStatus = (order) => {
    if (order.payment?.status === 'completed') return 'completed';
    if (order.payment?.status === 'pending') return 'pending';
    if (order.payment?.status === 'failed') return 'failed';
    return 'pending';
  };

  // Fetch orders count for My Orders badge - ONLY COMPLETED ORDERS
  useEffect(() => {
    const fetchOrdersCount = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setMyOrdersCount(0);
          return;
        }

        const response = await fetch('https://codiantsolutions.com/api/orders/my', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          const completedOrders = data.orders?.filter(order => 
            getPaymentStatus(order) === 'completed'
          ) || [];
          setMyOrdersCount(completedOrders.length);
        } else {
          setMyOrdersCount(0);
        }
      } catch (error) {
        console.error('Error fetching orders count:', error);
        setMyOrdersCount(0);
      }
    };

    fetchOrdersCount();
  }, [location]);

  // Fetch pending orders count from API - ONLY PENDING PAYMENTS
  useEffect(() => {
    const fetchPendingOrdersCount = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setPendingOrdersCount(0);
          return;
        }

        const response = await fetch('https://codiantsolutions.com/api/orders/my', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          const pendingOrders = data.orders?.filter(order => 
            getPaymentStatus(order) === 'pending' && order.status === 'pending'
          ) || [];
          setPendingOrdersCount(pendingOrders.length);
        } else {
          setPendingOrdersCount(0);
        }
      } catch (error) {
        console.error('Error fetching pending orders count:', error);
        setPendingOrdersCount(0);
      }
    };

    fetchPendingOrdersCount();
  }, [location]);

  // QR Scanner functions
  const startScanner = async () => {
    try {
      setScannerOpen(true);
      setScanResult('');
      
      setTimeout(async () => {
        if (videoRef.current) {
          qrScannerRef.current = new QrScanner(
            videoRef.current,
            (result) => {
              setScanResult(result.data);
              handleScanResult(result.data);
            },
            {
              highlightScanRegion: true,
              highlightCodeOutline: true,
              maxScansPerSecond: 5,
            }
          );
          await qrScannerRef.current.start();
        }
      }, 100);
    } catch (error) {
      console.error('Error starting scanner:', error);
      alert('Error starting camera. Please check permissions.');
    }
  };

  const stopScanner = () => {
    if (qrScannerRef.current) {
      qrScannerRef.current.stop();
      qrScannerRef.current.destroy();
      qrScannerRef.current = null;
    }
    setScannerOpen(false);
    setScanResult('');
  };

  const handleScanResult = (result) => {
    console.log('QR Code scanned:', result);
    
    try {
      if (result.startsWith('http')) {
        window.open(result, '_blank');
      } 
      else if (result.startsWith('{') && result.endsWith('}')) {
        const parsedData = JSON.parse(result);
        console.log('Parsed QR data:', parsedData);
        
        if (parsedData.type === 'event') {
          navigate(`/events/${parsedData.id}`);
        } else if (parsedData.type === 'product') {
          navigate(`/products/${parsedData.id}`);
        } else if (parsedData.type === 'order') {
          navigate(`/orders/${parsedData.id}`);
        }
      }
      else {
        alert(`Scanned: ${result}`);
      }
    } catch (error) {
      console.error('Error processing QR result:', error);
      alert(`Scanned: ${result}`);
    }
    
    setTimeout(stopScanner, 1000);
  };

  const toggleScanner = () => {
    if (scannerOpen) {
      stopScanner();
    } else {
      startScanner();
    }
  };

  // Clean up scanner on unmount
  useEffect(() => {
    return () => {
      if (qrScannerRef.current) {
        qrScannerRef.current.stop();
        qrScannerRef.current.destroy();
      }
    };
  }, []);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Us" },
    { path: "/events", label: "Events" },
    { path: "/results", label: "Results" },
    { path: "/ranking", label: "Rankings" },
    { path: "/contact", label: "Contact Us" },
  ];

  const navVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.08,
        duration: 0.4
      }
    })
  };

  const mobileMenuVariants = {
    closed: { opacity: 0, x: "100%", transition: { duration: 0.3 } },
    open: { opacity: 1, x: 0, transition: { duration: 0.3 } }
  };

  const handleCartClick = () => {
    navigate('/cart');
    setMobileMenuOpen(false);
  };

  const handlePendingOrdersClick = () => {
    navigate('/payment-modal');
    setMobileMenuOpen(false);
  };

  const handleMyOrdersClick = () => {
    navigate('/myorders');
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Header - Unchanged */}
      <header
        ref={headerRef}
        className="hidden md:flex fixed top-0 left-0 right-0 z-50 justify-between items-center px-6 lg:px-12 py-4 bg-white shadow-sm border-b border-gray-100"
      >
        {/* Logo */}
        <div className="flex items-center">
          <img src="/runindia-logo.png" alt="RunIndia Logo" className='h-8 lg:h-10' />
        </div>

        {/* Navigation */}
        <nav className='flex items-center'>
          <div className='flex gap-8 lg:gap-10'>
            {navItems.map((item, i) => (
              <motion.div
                key={item.path}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={navVariants}
              >
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `relative text-sm lg:text-base font-medium transition-all duration-200 hover:text-[#C5860A] ${
                      isActive ? 'text-[#C5860A]' : 'text-gray-700'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </motion.div>
            ))}
          </div>
        </nav>

        {/* Icons - QR Scanner, My Orders, Pending Orders & Cart */}
        <div className="flex items-center gap-6">
          {/* QR Scanner Icon */}
          <motion.button
            onClick={toggleScanner}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative text-gray-700 hover:text-[#C5860A] transition-all duration-200 p-2 ${
              scannerOpen ? 'text-[#C5860A]' : ''
            }`}
            title="QR Scanner"
          >
            <FaQrcode size={24} />
          </motion.button>

          {/* My Orders Icon */}
          <motion.button
            onClick={handleMyOrdersClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative text-gray-700 hover:text-[#C5860A] transition-all duration-200 p-2"
            title="My Orders"
          >
            <FiShoppingBag size={24} />
            {myOrdersCount > 0 && (
              <span className="absolute -top-1 -right-2 text-xs bg-blue-500 text-white rounded-full px-1.5 min-w-[20px] h-[20px] flex items-center justify-center font-semibold border-2 border-white shadow-sm">
                {myOrdersCount}
              </span>
            )}
          </motion.button>

          {/* Pending Orders Icon */}
          <motion.button
            onClick={handlePendingOrdersClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative text-gray-700 hover:text-[#C5860A] transition-all duration-200 p-2"
            title="Pending Payments"
          >
            <FiDollarSign size={24} />
            {pendingOrdersCount > 0 && (
              <span className="absolute -top-1 -right-2 text-xs bg-red-500 text-white rounded-full px-1.5 min-w-[20px] h-[20px] flex items-center justify-center font-semibold border-2 border-white shadow-sm">
                {pendingOrdersCount}
              </span>
            )}
          </motion.button>

          {/* Cart Icon */}
          <motion.button
            onClick={handleCartClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative text-gray-700 hover:text-[#C5860A] transition-all duration-200 p-2"
            title="Cart"
          >
            <FiShoppingCart size={24} />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-2 text-xs bg-[#C5860A] text-white rounded-full px-1.5 min-w-[20px] h-[20px] flex items-center justify-center font-semibold border-2 border-white shadow-sm">
                {cartItemsCount}
              </span>
            )}
          </motion.button>
        </div>
      </header>

      {/* Mobile Header - Simplified: Only Logo and Menu Button */}
      <header
        className="md:hidden flex fixed top-0 left-0 right-0 z-50 justify-between items-center p-4 bg-white shadow-sm border-b border-gray-100"
      >
        {/* Logo */}
        <div className="flex items-center">
          <img src="/runindia-logo.png" alt="RunIndia Logo" className='h-8' />
        </div>

        {/* Menu Toggle Only */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-2xl text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {mobileMenuOpen ? <HiX /> : <HiMenu />}
        </motion.button>
      </header>

      {/* QR Scanner Modal */}
      <AnimatePresence>
        {scannerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black bg-opacity-90 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-md w-full"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Scan QR Code</h3>
                <button
                  onClick={stopScanner}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  &times;
                </button>
              </div>
              
              <div className="relative bg-black rounded-lg overflow-hidden mb-4">
                <video
                  ref={videoRef}
                  className="w-full h-64 object-cover"
                  playsInline
                />
                {/* Scanner overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 border-2 border-white rounded-lg relative">
                    <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-white"></div>
                    <div className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-white"></div>
                    <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 border-white"></div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-white"></div>
                  </div>
                </div>
              </div>

              {scanResult && (
                <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 text-sm">
                    <strong>Scanned:</strong> {scanResult}
                  </p>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={stopScanner}
                  className="flex-1 py-2 px-4 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={startScanner}
                  className="flex-1 py-2 px-4 bg-[#C5860A] text-white rounded-lg hover:bg-[#A57108] transition-colors"
                >
                  Scan Again
                </button>
              </div>

              <p className="text-xs text-gray-500 text-center mt-4">
                Point your camera at a QR code to scan
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu - Only shows the 4 icons */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-40 bg-white md:hidden"
          >
            <div className="pt-20 px-6">
              <div className="flex flex-col gap-4">
                
                {/* QR Scanner */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <button
                    onClick={() => {
                      toggleScanner();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left py-5 px-4 rounded-xl text-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 flex items-center gap-4 border border-gray-100"
                  >
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <FaQrcode size={24} className="text-blue-600" />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="font-medium">QR Scanner</span>
                      <span className="text-sm text-gray-500">Scan QR codes</span>
                    </div>
                  </button>
                </motion.div>

                
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <button
                    onClick={handleMyOrdersClick}
                    className="w-full text-left py-5 px-4 rounded-xl text-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 flex items-center gap-4 border border-gray-100"
                  >
                    <div className="p-3 bg-green-50 rounded-lg">
                      <FiShoppingBag size={24} className="text-green-600" />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="font-medium">My Orders</span>
                      <span className="text-sm text-gray-500">Completed orders</span>
                    </div>
                    {myOrdersCount > 0 && (
                      <span className="ml-auto bg-blue-500 text-white text-sm px-2 py-1 rounded-full min-w-[24px] text-center font-semibold">
                        {myOrdersCount}
                      </span>
                    )}
                  </button>
                </motion.div>

                
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <button
                    onClick={handlePendingOrdersClick}
                    className="w-full text-left py-5 px-4 rounded-xl text-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 flex items-center gap-4 border border-gray-100"
                  >
                    <div className="p-3 bg-orange-50 rounded-lg">
                      <FiDollarSign size={24} className="text-orange-600" />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="font-medium">Pending Payments</span>
                      <span className="text-sm text-gray-500">Awaiting payment</span>
                    </div>
                    {pendingOrdersCount > 0 && (
                      <span className="ml-auto bg-red-500 text-white text-sm px-2 py-1 rounded-full min-w-[24px] text-center font-semibold">
                        {pendingOrdersCount}
                      </span>
                    )}
                  </button>
                </motion.div>

                
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <button
                    onClick={handleCartClick}
                    className="w-full text-left py-5 px-4 rounded-xl text-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 flex items-center gap-4 border border-gray-100"
                  >
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <FiShoppingCart size={24} className="text-purple-600" />
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="font-medium">Cart</span>
                      <span className="text-sm text-gray-500">Your items</span>
                    </div>
                    {cartItemsCount > 0 && (
                      <span className="ml-auto bg-[#C5860A] text-white text-sm px-2 py-1 rounded-full min-w-[24px] text-center font-semibold">
                        {cartItemsCount}
                      </span>
                    )}
                  </button>
                </motion.div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;