import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Events from './pages/Events'
import Athelets from './pages/Athelets'
import AthleteProfile from './pages/AthleteProfile'
import Results from './pages/Results'
import IndiaRanking from './pages/IndiaRanking'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './components/Login'
import Register from './components/Register'
import Header from './components/Header'
import Footer from './components/Footer'
import BottomNav from './components/BottomNav'
import VerifyOtpLogin from './components/VerifyOtpLogin'
import VerifyOtpRegister from './components/VerifyOtpRegister'
import Logout from './components/Logout'
import ResetPassword from './components/ResetPassword'
import ForgotPassword from './components/ForgotPassword'
import ScrollToTopButton from './components/ScrollToTopButton'
import RegisterPage from './pages/RegisterPage'
import Bookings from './pages/Bookings'
import SlotBooking from './pages/SlotBooking'
import Payment from './pages/Payment'
import Success from './pages/Success'
import Registration from './pages/Registration '
import PaymentModal from './pages/PaymentModal'
import Cart from './pages/Cart'
import MyOrders from './pages/MyOrders'
import ViewMyOrder from './pages/ViewMyOrder'
import MyRefunds from './pages/MyRefunds'
import ViewMyRefund from './pages/ViewMyRefund'

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    profileImage: ''
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
      fetchUserData();
    }
  }, []);

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem('token');
      // Replace with your actual API endpoint for fetching user data
      const response = await axios.get('https://your-api-endpoint.com/api/user', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      // Safely access user data with fallbacks
      const user = response.data?.user || {};
      setUserData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        profileImage: user.profileImage || ''
      });
    } catch (error) {
      console.error('Error fetching user data:', error);
      // Set default values if there's an error
      setUserData({
        firstName: '',
        lastName: '',
        email: '',
        profileImage: ''
      });
    }
  };

  const ProtectedRoute = ({ children }) => {
    return isAuthenticated ? children : <Navigate to="/login" replace />;
  };

  const AuthRoute = ({ children }) => {
    return !isAuthenticated ? children : <Navigate to="/" replace />;
  };

  // Create a layout component that conditionally renders Header, Footer, and BottomNav
  const Layout = ({ children }) => {
    const location = useLocation();
    const authPages = [
      '/login', 
      '/register', 
      '/verify-otp-login', 
      '/verify-otp-register', 
      '/forgotpassword', 
      '/resetpassword'
    ];
    
    const hideHeaderFooter = authPages.includes(location.pathname);
    const hideBottomNav = authPages.includes(location.pathname);
    
    return (
      <>
        {!hideHeaderFooter && <Header userData={userData} isAuthenticated={isAuthenticated} />}
        {children}
        {!hideHeaderFooter && <Footer />}
        {!hideBottomNav && <BottomNav isAuthenticated={isAuthenticated} />}
      </>
    );
  };

  return (
    <>
      <Router>
        <Layout>
          <Routes>
            {/* Authentication Routes (Public) */}
            <Route
              path='/login'
              element={
                <AuthRoute>
                  <Login setIsAuthenticated={setIsAuthenticated} />
                </AuthRoute>
              }
            />
            <Route
              path='/register'
              element={
                <AuthRoute>
                  <Register />
                </AuthRoute>
              }
            />
            <Route
              path='/verify-otp-login'
              element={
                <AuthRoute>
                  <VerifyOtpLogin setIsAuthenticated={setIsAuthenticated} />
                </AuthRoute>
              }
            />
            <Route
              path='/verify-otp-register'
              element={
                <AuthRoute>
                  <VerifyOtpRegister />
                </AuthRoute>
              }
            />
            <Route
              path='/forgotpassword'
              element={
                <AuthRoute>
                  <ForgotPassword />
                </AuthRoute>
              }
            />
            <Route
              path='/resetpassword'
              element={
                <AuthRoute>
                  <ResetPassword />
                </AuthRoute>
              }
            />
            <Route
              path='/logout'
              element={<Logout setIsAuthenticated={setIsAuthenticated} />}
            />
            
            {/* Protected Routes (Require Authentication) */}
            <Route
              path='/'
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />
            <Route
              path='/events'
              element={
                <ProtectedRoute>
                  <Events />
                </ProtectedRoute>
              }
            />
            <Route
              path='/cart'
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              }
            />
            <Route
              path='/slot-booking' 
              element={
                <ProtectedRoute>
                  <SlotBooking />
                </ProtectedRoute>
              }
            />
            <Route
              path='/payment'
              element={
                <ProtectedRoute>
                  <Payment />
                </ProtectedRoute>
              }
            />
            <Route
              path='/payment-modal'
              element={
                <ProtectedRoute>
                  <PaymentModal />
                </ProtectedRoute>
              }
            />
            <Route
              path='/success'
              element={
                <ProtectedRoute>
                  <Success />
                </ProtectedRoute>
              }
            />
            <Route
              path='/myorders'
              element={
                <ProtectedRoute>
                  <MyOrders />
                </ProtectedRoute>
              }
            />
            <Route
              path='/viewmyorder'
              element={
                <ProtectedRoute>
                  <ViewMyOrder />
                </ProtectedRoute>
              }
            />
            <Route
              path='/myrefunds'
              element={
                <ProtectedRoute>
                  <MyRefunds />
                </ProtectedRoute>
              }
            />
            <Route
              path='/viewmyrefund'
              element={
                <ProtectedRoute>
                  <ViewMyRefund />
                </ProtectedRoute>
              }
            />
            <Route
              path='/registration'
              element={
                <ProtectedRoute>
                  <Registration />
                </ProtectedRoute>
              }
            />
            <Route
              path='/registerpage'
              element={
                <ProtectedRoute>
                  <RegisterPage />
                </ProtectedRoute>
              }
            />
            <Route
              path='/bookings'
              element={
                <ProtectedRoute>
                  <Bookings />
                </ProtectedRoute>
              }
            />
            <Route
              path='/athelets'
              element={
                <ProtectedRoute>
                  <Athelets />
                </ProtectedRoute>
              }
            />
            <Route
              path='/athelets/:id'
              element={
                <ProtectedRoute>
                  <AthleteProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path='/results'
              element={
                <ProtectedRoute>
                  <Results />
                </ProtectedRoute>
              }
            />
            <Route
              path='/ranking'
              element={
                <ProtectedRoute>
                  <IndiaRanking />
                </ProtectedRoute>
              }
            />
            <Route
              path='/about'
              element={
                <ProtectedRoute>
                  <About />
                </ProtectedRoute>
              }
            />
            <Route
              path='/contact'
              element={
                <ProtectedRoute>
                  <Contact />
                </ProtectedRoute>
              }
            />
            
            {/* Redirect any unknown routes to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <ScrollToTopButton />
        </Layout>
      </Router>
    </>
  )
}

export default App