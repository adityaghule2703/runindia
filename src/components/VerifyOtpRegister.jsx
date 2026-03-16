import React, { useState, useEffect } from 'react';
import { 
  HiMail, 
  HiShieldCheck,
  HiRefresh,
  HiCheckCircle,
  HiExclamationCircle,
  HiUser,
  HiStar,
  HiHeart
} from 'react-icons/hi';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

const VerifyOtpRegister = () => {
  const [formData, setFormData] = useState({
    email: '',
    otp: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [countdown, setCountdown] = useState(0);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [otpExpired, setOtpExpired] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Get email from localStorage or location state
    const emailFromStorage = localStorage.getItem('emailForRegistration');
    const emailFromState = location.state?.email;
    
    const email = emailFromStorage || emailFromState || '';
    setFormData(prev => ({ ...prev, email }));
    
    // Start countdown for OTP expiry (5 minutes)
    setCountdown(300); // 5 minutes in seconds

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [location]);

  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0 && formData.otp) {
      setOtpExpired(true);
      setError('OTP has expired. Please request a new one.');
    }
    return () => clearTimeout(timer);
  }, [countdown, formData.otp]);

  const formatCountdown = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // For OTP input, only allow numbers and auto-advance
    if (name === 'otp') {
      // Remove non-numeric characters
      const numericValue = value.replace(/\D/g, '');
      
      // Limit to 6 digits
      if (numericValue.length <= 6) {
        setFormData({
          ...formData,
          [name]: numericValue
        });
        
        // Auto-submit when 6 digits are entered
        if (numericValue.length === 6) {
          document.getElementById('verify-button').focus();
        }
      }
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
    
    // Clear errors when user starts typing
    if (error) setError('');
    if (otpExpired) setOtpExpired(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate OTP format
    if (formData.otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }
    
    setIsLoading(true);
    setError('');
    setSuccessMessage('');

    try {
      const response = await axios.post('https://codiantsolutions.com/api/auth/user/verify', {
        email: formData.email,
        otp: formData.otp
      });

      // Fixed: Check for token instead of success flag
      if (response.data.token) {
        setSuccessMessage('Registration successful! Redirecting to login...');
        
        // Clear stored email
        localStorage.removeItem('emailForRegistration');
        
        // Redirect to login page after a short delay
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setError('Verification failed. Please try again.');
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      
      if (error.response) {
        // Handle specific error cases
        if (error.response.status === 400) {
          if (error.response.data.message?.includes('expired') || error.response.data.message?.toLowerCase().includes('expired')) {
            setOtpExpired(true);
            setError('OTP has expired. Please request a new one.');
          } else if (error.response.data.message?.includes('Invalid') || error.response.data.message?.toLowerCase().includes('invalid')) {
            setError('Invalid OTP. Please check the code and try again.');
          } else {
            setError(error.response.data.message || 'OTP verification failed. Please try again.');
          }
        } else if (error.response.status === 429) {
          setError('Too many attempts. Please try again later.');
        } else {
          setError(error.response.data.message || 'OTP verification failed. Please try again.');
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

  const handleResendOtp = async () => {
    if (!formData.email) {
      setError('Please enter your email first');
      return;
    }
    
    try {
      setIsLoading(true);
      setError('');
      setOtpExpired(false);
      
      const response = await axios.post('https://codiantsolutions.com/api/auth/user/resend-otp', {
        email: formData.email
      });

      if (response.data.success) {
        // Reset countdown for 5 minutes
        setCountdown(300);
        setSuccessMessage(`New OTP sent to ${formData.email}`);
        
        // Clear success message after 5 seconds
        setTimeout(() => setSuccessMessage(''), 5000);
      } else {
        setError('Failed to resend OTP. Please try again.');
      }
    } catch (error) {
      console.error('Resend OTP error:', error);
      
      if (error.response) {
        setError(error.response.data.message || 'Failed to resend OTP. Please try again.');
      } else {
        setError('Network error. Please check your connection.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Floating Orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-32 w-96 h-96 bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-32 w-80 h-80 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        {/* Animated Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-ping"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          ></div>
        ))}

        {/* Mouse-following Gradient */}
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-full blur-3xl transition-all duration-300 ease-out"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            transform: 'translate(0, 0)'
          }}
        ></div>
      </div>

      {/* Glassmorphism Overlay */}
      <div className="absolute inset-0 backdrop-blur-sm bg-black/10"></div>

      {/* Content */}
      <div className="relative z-10 h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Left Side - Enhanced Branding */}
          <div className="w-full lg:w-1/2 max-w-lg">
            <div className="mb-6">
              <div className="mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-medium mb-4">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  Secure • OTP Verification
                </div>
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                Complete Your{' '}
                <span className="bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent animate-pulse">
                  Registration
                </span>
              </h1>
              <p className="text-lg text-white/80 mb-6 leading-relaxed">
                For enhanced security, we've sent a one-time password to your email. Enter it below to complete your registration.
              </p>
            </div>

            {/* Enhanced Feature Cards */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { icon: HiShieldCheck, color: 'green', title: 'Secure Signup', desc: 'Extra layer of security', gradient: 'from-green-500 to-teal-500' },
                { icon: HiUser, color: 'blue', title: 'Quick Setup', desc: 'Get started in minutes', gradient: 'from-blue-500 to-cyan-500' },
                { icon: HiStar, color: 'purple', title: 'Instant Access', desc: 'Start using immediately', gradient: 'from-purple-500 to-pink-500' },
                { icon: HiHeart, color: 'red', title: 'User Friendly', desc: 'Simple and easy', gradient: 'from-red-500 to-orange-500' }
              ].map((feature, index) => (
                <div 
                  key={index}
                  className="group bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-500 hover:scale-105"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-8 h-8 bg-gradient-to-r ${feature.gradient} rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="text-white text-sm" />
                    </div>
                    <h3 className="font-bold text-white text-sm">{feature.title}</h3>
                  </div>
                  <p className="text-white/70 text-xs leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>

            {/* Stats Bar */}
            <div className="bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="flex items-center justify-between text-center">
                <div>
                  <div className="text-lg font-bold text-white mb-1">99.9%</div>
                  <div className="text-white/60 text-xs">Success Rate</div>
                </div>
                <div className="w-px h-8 bg-white/20"></div>
                <div>
                  <div className="text-lg font-bold text-white mb-1">5m</div>
                  <div className="text-white/60 text-xs">OTP Expiry</div>
                </div>
                <div className="w-px h-8 bg-white/20"></div>
                <div>
                  <div className="text-lg font-bold text-white mb-1">4.8★</div>
                  <div className="text-white/60 text-xs">User Rating</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Enhanced OTP Verification Form */}
          <div className="w-full lg:w-1/2 max-w-md">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/20 hover:shadow-white/10 transition-all duration-500">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">Complete Registration</h2>
                <p className="text-white/70 text-sm">Enter the code sent to your email</p>
                
                {/* OTP Timer */}
                {countdown > 0 && (
                  <div className="mt-2 text-sm text-white/80">
                    OTP expires in: <span className="font-mono">{formatCountdown(countdown)}</span>
                  </div>
                )}
              </div>

              {/* Success Message */}
              {successMessage && (
                <div className="mb-4 p-3 bg-green-500/20 border border-green-500/30 rounded-lg text-green-200 text-sm flex items-center">
                  <HiCheckCircle className="w-4 h-4 mr-2" />
                  {successMessage}
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-200 text-sm flex items-center">
                  <HiExclamationCircle className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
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
                      className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div className="group">
                  <div className="flex justify-between items-center mb-2">
                    <div className="block text-sm font-medium text-white/90">
                      OTP Code
                    </div>
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={countdown > 240 || isLoading} // Allow resend after 1 minute
                      className={`text-xs font-medium flex items-center ${countdown > 240 || isLoading ? 'text-white/50 cursor-not-allowed' : 'text-green-400 hover:text-green-300'} transition-colors`}
                    >
                      {countdown > 240 ? (
                        `Resend in ${formatCountdown(countdown - 240)}`
                      ) : (
                        <>
                          <HiRefresh className="w-3 h-3 mr-1" />
                          Resend OTP
                        </>
                      )}
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <HiShieldCheck className="h-4 w-4 text-white/40 group-hover:text-white/60 transition-colors" />
                    </div>
                    <input
                      name="otp"
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      placeholder="Enter 6-digit OTP"
                      maxLength="6"
                      className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm tracking-widest font-mono"
                      value={formData.otp}
                      onChange={handleChange}
                      required
                      disabled={isLoading || otpExpired}
                      autoComplete="one-time-code"
                    />
                  </div>
                </div>

                <button
                  id="verify-button"
                  type="submit"
                  className="group w-full bg-gradient-to-r from-green-500 to-teal-500 text-white font-bold py-3 rounded-lg shadow-2xl hover:shadow-green-500/25 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center overflow-hidden relative disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  disabled={isLoading || otpExpired}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-teal-400 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  <div className="relative z-10 flex items-center">
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <HiCheckCircle className="w-4 h-4 mr-2" />
                        {otpExpired ? 'REQUEST NEW OTP' : 'VERIFY & COMPLETE REGISTRATION'}
                      </>
                    )}
                  </div>
                </button>
              </form>

              {/* Support section remains the same */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/20"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-3 bg-slate-900/50 text-white/70 backdrop-blur-sm rounded-full">Need help?</span>
                </div>
              </div>

              <button
                type="button"
                className="group w-full flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 py-3 rounded-lg hover:bg-white/20 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <HiMail className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
                <span className="text-white font-medium text-sm">Contact Support</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtpRegister;