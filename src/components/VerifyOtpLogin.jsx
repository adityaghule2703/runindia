import React, { useState, useEffect } from 'react';
import { 
  HiMail, 
  HiFingerPrint,
  HiUser,
  HiStar,
  HiTrendingUp,
  HiFire,
  HiHeart,
  HiShieldCheck,
  HiRefresh
} from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const VerifyOtpLogin = ({ setIsAuthenticated }) => {
  const [formData, setFormData] = useState({
    email: localStorage.getItem('emailForVerification') || '',
    otp: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [countdown, setCountdown] = useState(0);
  const [error, setError] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const navigate = useNavigate();

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await axios.post('https://codiantsolutions.com/api/auth/user/verify-login-otp', {
        email: formData.email,
        otp: formData.otp
      });

      if (response.data.token) {
        // Store the token in localStorage
        localStorage.setItem('token', response.data.token);
        
        // Update authentication state
        setIsAuthenticated(true);
        
        // Redirect to home page
        navigate('/');
      } else {
        setError('Invalid OTP. Please try again.');
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      if (error.response) {
        // The server responded with an error status
        setError(error.response.data.message || 'OTP verification failed. Please try again.');
      } else if (error.request) {
        // The request was made but no response was received
        setError('Network error. Please check your connection.');
      } else {
        // Something else happened
        setError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendOtp = async () => {
    if (!formData.email) {
      setError('Please enter your email first');
      return;
    }
    
    try {
      setIsLoading(true);
      const response = await axios.post('https://codiantsolutions.com/api/auth/user/login', {
        email: formData.email,
        password: 'dummy_password' // This might need adjustment based on your API
      });

      if (response.data.message === "OTP sent to email.") {
        // Store email for OTP verification
        localStorage.setItem('emailForVerification', formData.email);
        // Start countdown for 30 seconds
        setCountdown(30);
        setError('');
        alert(`OTP sent to ${formData.email}`);
      } else {
        setError('Failed to send OTP. Please try again.');
      }
    } catch (error) {
      console.error('Send OTP error:', error);
      if (error.response) {
        setError(error.response.data.message || 'Failed to send OTP. Please try again.');
      } else {
        setError('Network error. Please check your connection.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSwitchToPassword = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background - Simplified for mobile */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Floating Orbs - Reduced size and frequency for mobile */}
        {!isMobile && (
          <>
            <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute top-40 right-32 w-96 h-96 bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute bottom-20 left-32 w-80 h-80 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
          </>
        )}
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        {/* Animated Particles - Reduced for mobile */}
        {!isMobile && [...Array(20)].map((_, i) => (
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

        {/* Mouse-following Gradient - Only on desktop */}
        {!isMobile && (
          <div 
            className="absolute w-96 h-96 bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-full blur-3xl transition-all duration-300 ease-out"
            style={{
              left: mousePosition.x - 192,
              top: mousePosition.y - 192,
              transform: 'translate(0, 0)'
            }}
          ></div>
        )}
      </div>

      {/* Glassmorphism Overlay */}
      <div className="absolute inset-0 backdrop-blur-sm bg-black/10"></div>

      {/* Content */}
      <div className="relative z-10 h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-y-auto py-8">
        <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-8">
          
          {/* Left Side - Hidden on mobile, shown on desktop */}
          {!isMobile && (
            <div className="w-full lg:w-1/2 max-w-lg">
              <div className="mb-6">
                <div className="mb-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-medium mb-4">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    Secure • OTP Verification
                  </div>
                </div>
                
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                  Secure Login with{' '}
                  <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
                    OTP
                  </span>
                </h1>
                <p className="text-lg text-white/80 mb-6 leading-relaxed">
                  For enhanced security, we've sent a one-time password to your email. Enter it below to access your account.
                </p>
              </div>

              {/* Enhanced Feature Cards - Hidden on mobile */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { icon: HiShieldCheck, color: 'blue', title: 'Secure Login', desc: 'Extra layer of security', gradient: 'from-blue-500 to-cyan-500' },
                  { icon: HiUser, color: 'green', title: 'No Password', desc: 'No need to remember', gradient: 'from-green-500 to-emerald-500' },
                  { icon: HiStar, color: 'purple', title: 'Instant Access', desc: 'Quick verification', gradient: 'from-purple-500 to-pink-500' },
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
                    <div className="text-lg font-bold text-white mb-1">30s</div>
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
          )}

          {/* Right Side - Enhanced OTP Verification Form */}
          <div className="w-full lg:w-1/2 max-w-md">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/20 hover:shadow-white/10 transition-all duration-500">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">Verify OTP</h2>
                <p className="text-white/70 text-sm">Enter the code sent to your email</p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-200 text-sm">
                  {error}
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
                      className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm"
                      value={formData.email}
                      onChange={handleChange}
                      required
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
                      onClick={handleSendOtp}
                      disabled={countdown > 0 || isLoading}
                      className={`text-xs font-medium flex items-center ${countdown > 0 || isLoading ? 'text-white/50' : 'text-blue-400 hover:text-blue-300'} transition-colors`}
                    >
                      {countdown > 0 ? (
                        `Resend in ${countdown}s`
                      ) : (
                        <>
                          <HiRefresh className="w-3 h-3 mr-1" />
                          Send OTP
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
                      className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm tracking-widest"
                      value={formData.otp}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="group w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold py-3 rounded-lg shadow-2xl hover:shadow-blue-500/25 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center overflow-hidden relative"
                  disabled={isLoading}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  <div className="relative z-10 flex items-center">
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <HiFingerPrint className="w-4 h-4 mr-2" />
                        VERIFY & LOGIN
                      </>
                    )}
                  </div>
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-xs text-white/70">
                  Prefer password login?{' '}
                  <button 
                    className="text-blue-400 font-semibold hover:text-blue-300 transition-colors"
                    onClick={handleSwitchToPassword}
                  >
                    Switch to Password
                  </button>
                </p>
              </div>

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

export default VerifyOtpLogin;