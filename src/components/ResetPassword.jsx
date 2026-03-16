import React, { useState, useEffect } from 'react';
import { 
  HiMail, 
  HiLockClosed, 
  HiArrowLeft,
  HiCheck,
  HiExclamation,
  HiEye,
  HiEyeOff,
  HiKey
} from 'react-icons/hi';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

const ResetPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  // Pre-fill email from location state if available
  useEffect(() => {
    if (location.state && location.state.email) {
      setFormData(prev => ({ ...prev, email: location.state.email }));
    }
  }, [location.state]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear messages when user starts typing
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    // Validate passwords match
    if (formData.newPassword !== formData.confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    // Validate password strength (optional but recommended)
    if (formData.newPassword.length < 6) {
      setError('Password must be at least 6 characters long');
      setIsLoading(false);
      return;
    }

    try {
      console.log('Submitting reset password request with:', {
        email: formData.email,
        otp: formData.otp,
        newPassword: formData.newPassword
      });

      const response = await axios.post('https://codiantsolutions.com/api/auth/user/reset-password', {
        email: formData.email,
        otp: formData.otp,
        newPassword: formData.newPassword
      });

      console.log('Reset password response:', response.data);

      if (response.data.message) {
        setSuccess('Password reset successfully! Redirecting to login...');
        // Redirect to login page after a short delay
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
    } catch (error) {
      console.error('Reset password error:', error);
      
      if (error.response) {
        // The server responded with an error status
        console.error('Error response data:', error.response.data);
        console.error('Error response status:', error.response.status);
        
        if (error.response.status === 400) {
          // Handle 400 errors specifically
          if (error.response.data.message) {
            setError(error.response.data.message);
          } else if (error.response.data.error) {
            setError(error.response.data.error);
          } else {
            setError('Invalid request. Please check your inputs and try again.');
          }
        } else if (error.response.status === 404) {
          setError('User not found with this email address.');
        } else if (error.response.status === 401) {
          setError('Invalid or expired OTP. Please request a new one.');
        } else {
          setError(error.response.data.message || 'Failed to reset password. Please try again.');
        }
      } else if (error.request) {
        setError('Network error. Please check your connection.');
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToForgotPassword = () => {
    navigate('/forgotpassword');
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Floating Orbs - Adjusted for mobile */}
        <div className="absolute top-10 left-4 w-48 h-48 sm:top-20 sm:left-20 sm:w-72 sm:h-72 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-full blur-2xl sm:blur-3xl animate-pulse"></div>
        <div className="absolute top-20 right-4 w-56 h-56 sm:top-40 sm:right-32 sm:w-96 sm:h-96 bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-full blur-2xl sm:blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-10 left-6 w-52 h-52 sm:bottom-20 sm:left-32 sm:w-80 sm:h-80 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-2xl sm:blur-3xl animate-pulse delay-2000"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        {/* Animated Particles - Reduced count for mobile */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 sm:w-2 sm:h-2 bg-white/20 rounded-full animate-ping"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          ></div>
        ))}

        {/* Mouse-following Gradient - Smaller on mobile */}
        <div 
          className="absolute w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-full blur-2xl sm:blur-3xl transition-all duration-300 ease-out"
          style={{
            left: mousePosition.x - 128,
            top: mousePosition.y - 128,
            transform: 'translate(0, 0)'
          }}
        ></div>
      </div>

      {/* Glassmorphism Overlay */}
      <div className="absolute inset-0 backdrop-blur-sm bg-black/10"></div>

      {/* Content - Added vertical padding */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="max-w-md w-full">
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20 hover:shadow-white/10 transition-all duration-500 mx-auto">
            {/* Back Button */}
            <button 
              onClick={handleBackToForgotPassword}
              className="flex items-center text-white/70 hover:text-white transition-colors mb-6 text-sm font-medium"
            >
              <HiArrowLeft className="mr-2" />
              Back
            </button>

            <div className="text-center mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Reset Password</h2>
              <p className="text-white/70 text-xs sm:text-sm">
                Enter the OTP sent to your email and your new password.
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center gap-2 text-red-200 text-sm">
                <HiExclamation className="flex-shrink-0" />
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="mb-4 p-3 bg-green-500/20 border border-green-500/30 rounded-lg flex items-center gap-2 text-green-200 text-sm">
                <HiCheck className="flex-shrink-0" />
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="group">
                <div className="block text-sm font-medium text-white/90 mb-2">
                  Email Address
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <HiMail className="h-4 w-4 text-white/40 group-hover:text-white/60 transition-colors" />
                  </div>
                  <input
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="group">
                <div className="block text-sm font-medium text-white/90 mb-2">
                  OTP Code
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <HiKey className="h-4 w-4 text-white/40 group-hover:text-white/60 transition-colors" />
                  </div>
                  <input
                    name="otp"
                    type="text"
                    placeholder="Enter the 6-digit OTP"
                    className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm"
                    value={formData.otp}
                    onChange={handleChange}
                    required
                    maxLength="6"
                  />
                </div>
                <p className="text-xs text-white/60 mt-1">
                  Check your email for the 6-digit verification code
                </p>
              </div>

              <div className="group">
                <div className="block text-sm font-medium text-white/90 mb-2">
                  New Password
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <HiLockClosed className="h-4 w-4 text-white/40 group-hover:text-white/60 transition-colors" />
                  </div>
                  <input
                    name="newPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your new password (min 6 characters)"
                    className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-10 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm"
                    value={formData.newPassword}
                    onChange={handleChange}
                    required
                    minLength="6"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <HiEyeOff className="h-4 w-4" /> : <HiEye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="group">
                <div className="block text-sm font-medium text-white/90 mb-2">
                  Confirm New Password
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <HiLockClosed className="h-4 w-4 text-white/40 group-hover:text-white/60 transition-colors" />
                  </div>
                  <input
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your new password"
                    className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-10 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    minLength="6"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <HiEyeOff className="h-4 w-4" /> : <HiEye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="group w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold py-3 rounded-lg shadow-2xl hover:shadow-red-500/25 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center overflow-hidden relative"
                disabled={isLoading}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-orange-400 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <div className="relative z-10 flex items-center">
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <HiLockClosed className="w-4 h-4 mr-2" />
                      RESET PASSWORD
                    </>
                  )}
                </div>
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-xs text-white/70">
                Remember your password?{' '}
                <button 
                  className="text-red-400 font-semibold hover:text-red-300 transition-colors"
                  onClick={() => navigate('/login')}
                >
                  Login here
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;