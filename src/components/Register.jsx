import React, { useState, useEffect } from "react";
import {
  HiEye,
  HiEyeOff,
  HiMail,
  HiLockClosed,
  HiFingerPrint,
  HiUser,
  HiStar,
  HiTrendingUp,
  HiFire,
  HiHeart,
  HiPhone,
  HiCalendar,
  HiLocationMarker,
  HiPhotograph,
  HiArrowRight,
  HiArrowLeft,
  HiExclamationCircle,
} from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Register = ({ setIsAuthenticated }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    // Step 1: Basic Information
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",

    // Step 2: Personal Details
    avatar: null,
    dateOfBirth: "",
    gender: "",

    // Step 3: Address Information
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",

    // Step 4: Preferences
    newsletter: true,
    eventReminders: false,
    promotionalEmails: true,
  });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
    
    // Clear error when user starts typing
    if (error) setError("");
    if (fieldErrors[name]) {
      setFieldErrors(prev => {
        const newErrors = {...prev};
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleAvatarChange = (e) => {
    setFormData({
      ...formData,
      avatar: e.target.files[0],
    });
  };

  const validateStep = (step) => {
    const errors = {};
    
    if (step === 1) {
      if (!formData.firstName.trim()) errors.firstName = "First name is required";
      if (!formData.email.trim()) errors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = "Email is invalid";
      if (!formData.password) errors.password = "Password is required";
      else if (formData.password.length < 6) errors.password = "Password must be at least 6 characters";
      if (!formData.phone.trim()) errors.phone = "Phone number is required";
    }
    
    if (step === 2) {
      // Add validation for step 2 if needed
    }
    
    if (step === 3) {
      // Add validation for step 3 if needed
    }
    
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep(currentStep)) {
      setError("Please fix the errors before submitting");
      return;
    }
    
    setIsLoading(true);
    setError("");
    setFieldErrors({});

    try {
      const formDataToSend = new FormData();

      // Append all form data to FormData object
      Object.keys(formData).forEach((key) => {
        if (key === "avatar" && formData[key]) {
          formDataToSend.append(key, formData[key]);
        } else {
          formDataToSend.append(key, formData[key]);
        }
      });

      const response = await axios.post(
        "https://codiantsolutions.com/api/auth/user/register",
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Registration response:", response.data);
      
      // More flexible check for OTP success
      if (response.data && 
          (response.data.message === "OTP sent to email." || 
           response.data.message?.toLowerCase().includes("otp") ||
           response.data.success)) {
        // Store email for OTP verification
        localStorage.setItem("emailForVerification", formData.email);
        // Navigate to OTP verification page
        navigate("/verify-otp-register");
      } else {
        console.warn("Unexpected response format:", response.data);
        setError("Registration completed but unexpected response from server");
      }
    } catch (error) {
      console.error("Registration error:", error);
      
      let errorMessage = "An unexpected error occurred.";
      
      if (error.response) {
        // The server responded with an error status
        if (error.response.status === 500) {
          errorMessage = "Server error. Please try again later or contact support.";
        } else if (error.response.data && error.response.data.errors) {
          // Handle field-specific errors from server
          setFieldErrors(error.response.data.errors);
          errorMessage = "Please fix the validation errors.";
        } else if (error.response.data && error.response.data.message) {
          errorMessage = error.response.data.message;
        } else {
          errorMessage = `Registration failed (${error.response.status}). Please try again.`;
        }
      } else if (error.request) {
        // The request was made but no response was received
        errorMessage = "Network error. Please check your connection.";
      }
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = () => {
    navigate("/login");
  };

  // Render field error message
  const renderFieldError = (fieldName) => {
    if (fieldErrors[fieldName]) {
      return (
        <div className="flex items-center mt-1 text-red-300 text-xs">
          <HiExclamationCircle className="mr-1" />
          {fieldErrors[fieldName]}
        </div>
      );
    }
    return null;
  };

  // Step 1: Basic Information
  const renderStep1 = () => (
    <div className="space-y-4 sm:space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="group">
          <div className="block text-xs sm:text-sm font-medium text-white/90 mb-1 sm:mb-2">
            First Name *
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <HiUser className="h-4 w-4 text-white/40 group-hover:text-white/60 transition-colors" />
            </div>
            <input
              name="firstName"
              type="text"
              placeholder="First Name"
              className={`w-full bg-white/10 border rounded-lg pl-10 pr-4 py-2 sm:py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm ${
                fieldErrors.firstName ? "border-red-400" : "border-white/20"
              }`}
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </div>
          {renderFieldError("firstName")}
        </div>

        <div className="group">
          <div className="block text-xs sm:text-sm font-medium text-white/90 mb-1 sm:mb-2">
            Last Name
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <HiUser className="h-4 w-4 text-white/40 group-hover:text-white/60 transition-colors" />
            </div>
            <input
              name="lastName"
              type="text"
              placeholder="Last Name"
              className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-2 sm:py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="group">
        <div className="block text-xs sm:text-sm font-medium text-white/90 mb-1 sm:mb-2">
          Email Address *
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <HiMail className="h-4 w-4 text-white/40 group-hover:text-white/60 transition-colors" />
          </div>
          <input
            name="email"
            type="email"
            placeholder="Enter your email"
            className={`w-full bg-white/10 border rounded-lg pl-10 pr-4 py-2 sm:py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm ${
              fieldErrors.email ? "border-red-400" : "border-white/20"
            }`}
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        {renderFieldError("email")}
      </div>

      <div className="group">
        <div className="block text-xs sm:text-sm font-medium text-white/90 mb-1 sm:mb-2">
          Password *
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <HiLockClosed className="h-4 w-4 text-white/40 group-hover:text-white/60 transition-colors" />
          </div>
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Create a password"
            className={`w-full bg-white/10 border rounded-lg pl-10 pr-10 py-2 sm:py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm ${
              fieldErrors.password ? "border-red-400" : "border-white/20"
            }`}
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button
            type="button"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <HiEyeOff className="h-4 w-4" />
            ) : (
              <HiEye className="h-4 w-4" />
            )}
          </button>
        </div>
        {renderFieldError("password")}
      </div>

      <div className="group">
        <div className="block text-xs sm:text-sm font-medium text-white/90 mb-1 sm:mb-2">
          Phone Number *
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <HiPhone className="h-4 w-4 text-white/40 group-hover:text-white/60 transition-colors" />
          </div>
          <input
            name="phone"
            type="tel"
            placeholder="+91 1234567890"
            className={`w-full bg-white/10 border rounded-lg pl-10 pr-4 py-2 sm:py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm ${
              fieldErrors.phone ? "border-red-400" : "border-white/20"
            }`}
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>
        {renderFieldError("phone")}
      </div>
    </div>
  );

  // Step 2: Personal Details
  const renderStep2 = () => (
    <div className="space-y-4 sm:space-y-5">
      <div className="group">
        <div className="block text-xs sm:text-sm font-medium text-white/90 mb-1 sm:mb-2">
          Profile Picture
        </div>
        <div className="flex items-center justify-center w-full">
          <label className="flex flex-col items-center justify-center w-full h-28 sm:h-32 border-2 border-dashed border-white/30 rounded-lg cursor-pointer bg-white/10 hover:bg-white/20 transition-all duration-300">
            <div className="flex flex-col items-center justify-center pt-4 pb-5 sm:pt-5 sm:pb-6">
              <HiPhotograph className="w-6 h-6 sm:w-8 sm:h-8 mb-2 sm:mb-3 text-white/50" />
              <p className="mb-1 sm:mb-2 text-xs sm:text-sm text-white/70 text-center px-2">
                {formData.avatar ? formData.avatar.name : "Upload a photo"}
              </p>
            </div>
            <input
              id="avatar"
              name="avatar"
              type="file"
              className="hidden"
              onChange={handleAvatarChange}
            />
          </label>
        </div>
      </div>

      <div className="group">
        <div className="block text-xs sm:text-sm font-medium text-white/90 mb-1 sm:mb-2">
          Date of Birth
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <HiCalendar className="h-4 w-4 text-white/40 group-hover:text-white/60 transition-colors" />
          </div>
          <input
            name="dateOfBirth"
            type="date"
            className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-2 sm:py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm"
            value={formData.dateOfBirth}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="group">
        <div className="block text-xs sm:text-sm font-medium text-white/90 mb-1 sm:mb-2">
          Gender
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
          {["male", "female", "other"].map((gender) => (
            <div key={gender} className="relative">
              <input
                className="sr-only"
                id={`gender-${gender}`}
                name="gender"
                type="radio"
                value={gender}
                checked={formData.gender === gender}
                onChange={handleChange}
              />
              <label
                className={`flex cursor-pointer justify-center rounded-lg border py-2 sm:py-3 text-xs sm:text-sm transition-all duration-300 ${
                  formData.gender === gender
                    ? "border-red-400 bg-red-400/10 text-white"
                    : "border-white/20 bg-white/5 text-white/70 hover:bg-white/10"
                }`}
                htmlFor={`gender-${gender}`}
              >
                {gender.charAt(0).toUpperCase() + gender.slice(1)}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Step 3: Address Information
  const renderStep3 = () => (
    <div className="space-y-4 sm:space-y-5">
      <div className="group">
        <div className="block text-xs sm:text-sm font-medium text-white/90 mb-1 sm:mb-2">
          Street Address
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <HiLocationMarker className="h-4 w-4 text-white/40 group-hover:text-white/60 transition-colors" />
          </div>
          <input
            name="street"
            type="text"
            placeholder="Street address"
            className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-2 sm:py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm"
            value={formData.street}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="group">
          <div className="block text-xs sm:text-sm font-medium text-white/90 mb-1 sm:mb-2">
            City
          </div>
          <div className="relative">
            <input
              name="city"
              type="text"
              placeholder="City"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 sm:py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm"
              value={formData.city}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="group">
          <div className="block text-xs sm:text-sm font-medium text-white/90 mb-1 sm:mb-2">
            State
          </div>
          <div className="relative">
            <input
              name="state"
              type="text"
              placeholder="State"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 sm:py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm"
              value={formData.state}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="group">
          <div className="block text-xs sm:text-sm font-medium text-white/90 mb-1 sm:mb-2">
            ZIP Code
          </div>
          <div className="relative">
            <input
              name="zipCode"
              type="text"
              placeholder="ZIP Code"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 sm:py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm"
              value={formData.zipCode}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="group">
          <div className="block text-xs sm:text-sm font-medium text-white/90 mb-1 sm:mb-2">
            Country
          </div>
          <div className="relative">
            <input
              name="country"
              type="text"
              placeholder="Country"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 sm:py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm hover:bg-white/20 text-sm"
              value={formData.country}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>
    </div>
  );

  // Step 4: Preferences
  const renderStep4 = () => (
    <div className="space-y-4 sm:space-y-5">
      <div className="text-white/80 text-xs sm:text-sm mb-3 sm:mb-4">
        Customize your experience by selecting your preferences below:
      </div>

      <div className="space-y-3 sm:space-y-4">
        {[
          {
            name: "newsletter",
            label: "Subscribe to newsletter",
            description: "Get the latest news and updates about running events",
          },
          {
            name: "eventReminders",
            label: "Event reminders",
            description: "Receive notifications about upcoming events",
          },
          {
            name: "promotionalEmails",
            label: "Promotional emails",
            description: "Get special offers and promotions",
          },
        ].map((pref) => (
          <div key={pref.name} className="flex items-start">
            <div className="flex items-center h-4 sm:h-5 mt-0.5">
              <input
                id={pref.name}
                name={pref.name}
                type="checkbox"
                checked={formData[pref.name]}
                onChange={handleChange}
                className="w-3 h-3 sm:w-4 sm:h-4 text-red-500 bg-white/10 border-white/20 rounded focus:ring-red-400 focus:ring-2"
              />
            </div>
            <div className="ml-2 sm:ml-3 text-xs sm:text-sm">
              <label htmlFor={pref.name} className="font-medium text-white/90">
                {pref.label}
              </label>
              <p className="text-white/60 text-xs mt-0.5 sm:mt-1">{pref.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white/5 rounded-lg p-3 sm:p-4 border border-white/10 mt-4 sm:mt-6">
        <h4 className="font-medium text-white/90 text-xs sm:text-sm mb-1 sm:mb-2">Privacy Note</h4>
        <p className="text-white/60 text-xs">
          We value your privacy. Your personal information will be kept secure
          and never shared with third parties without your consent.
        </p>
      </div>
    </div>
  );

  // Progress Steps
  // Progress Steps - Fixed version with black text for white background
const ProgressSteps = () => (
  <div className="flex justify-between mb-4 sm:mb-6 relative">
    {/* Background connecting line */}
    <div className="absolute top-1/2 left-2 right-2 transform -translate-y-1/2 h-0.5 bg-white/20 -z-10"></div>
    
    {/* Progress line */}
    <div 
      className="absolute top-1/2 left-2 transform -translate-y-1/2 h-0.5 bg-red-500 -z-10 transition-all duration-300"
      style={{ 
        width: `${((currentStep - 1) / 3) * 100}%`,
        maxWidth: 'calc(100% - 1rem)'
      }}
    ></div>

    {[1, 2, 3, 4].map((step) => (
      <div key={step} className="flex flex-col items-center relative z-10">
        <div
          className={`flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 text-xs sm:text-sm transition-all duration-300 ${
            currentStep >= step
              ? "bg-red-500 border-red-500 text-white shadow-lg shadow-red-500/25"
              : "bg-white border-white/20 text-black"
          }`}
        >
          {step}
        </div>
        {step < 4 && (
          <div className="absolute top-1/2 left-full transform -translate-y-1/2 w-4 sm:w-6 md:w-12 lg:w-16 h-0.5 bg-transparent"></div>
        )}
      </div>
    ))}
  </div>
);

  // Step Titles
  const stepTitles = [
    "Basic Information",
    "Personal Details",
    "Address Information",
    "Preferences",
  ];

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
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          ></div>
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
              animationDuration: `${2 + Math.random() * 2}s`,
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
              transform: "translate(0, 0)",
            }}
          ></div>
        )}
      </div>

      {/* Glassmorphism Overlay */}
      <div className="absolute inset-0 backdrop-blur-sm bg-black/10"></div>

      {/* Content */}
      <div className="relative z-10 h-screen flex items-center justify-center px-3 sm:px-6 lg:px-8 overflow-y-auto py-4 sm:py-8">
        <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center justify-between gap-3 sm:gap-4 lg:gap-8">
          
          {/* Left Side - Hidden on mobile, shown on desktop */}
          {!isMobile && (
            <div className="w-full lg:w-1/2 max-w-lg">
              <div className="mb-6">
                <div className="mb-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-medium mb-4">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    Live • 50,000+ Active Runners
                  </div>
                </div>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                  Join India's{" "}
                  <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent animate-pulse">
                    Running
                  </span>{" "}
                  Revolution
                </h1>
                <p className="text-lg text-white/80 mb-6 leading-relaxed">
                  Create your account and join thousands of runners across India.
                  Track your progress, discover events, and achieve your fitness
                  goals.
                </p>
              </div>

              {/* Enhanced Feature Cards */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  {
                    icon: HiFire,
                    color: "red",
                    title: "100+ Events",
                    desc: "Marathons & trail runs",
                    gradient: "from-red-500 to-orange-500",
                  },
                  {
                    icon: HiUser,
                    color: "blue",
                    title: "50K+ Runners",
                    desc: "Growing community",
                    gradient: "from-blue-500 to-cyan-500",
                  },
                  {
                    icon: HiStar,
                    color: "green",
                    title: "25+ Cities",
                    desc: "Mumbai to Delhi",
                    gradient: "from-green-500 to-emerald-500",
                  },
                  {
                    icon: HiHeart,
                    color: "purple",
                    title: "Health First",
                    desc: "Your wellbeing priority",
                    gradient: "from-purple-500 to-pink-500",
                  },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="group bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-500 hover:scale-105"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className={`w-8 h-8 bg-gradient-to-r ${feature.gradient} rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      >
                        <feature.icon className="text-white text-sm" />
                      </div>
                      <h3 className="font-bold text-white text-sm">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="text-white/70 text-xs leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Stats Bar */}
              <div className="bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="flex items-center justify-between text-center">
                  <div>
                    <div className="text-lg font-bold text-white mb-1">2.5M+</div>
                    <div className="text-white/60 text-xs">Kilometers</div>
                  </div>
                  <div className="w-px h-8 bg-white/20"></div>
                  <div>
                    <div className="text-lg font-bold text-white mb-1">98%</div>
                    <div className="text-white/60 text-xs">Achievement</div>
                  </div>
                  <div className="w-px h-8 bg-white/20"></div>
                  <div>
                    <div className="text-lg font-bold text-white mb-1">4.9★</div>
                    <div className="text-white/60 text-xs">Rating</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Right Side - Enhanced Registration Form */}
          <div className="w-full lg:w-1/2 max-w-md">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 sm:p-6 shadow-2xl border border-white/20 hover:shadow-white/10 transition-all duration-500">
              <div className="text-center mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-1 sm:mb-2">
                  Create Account
                </h2>
                <p className="text-white/70 text-xs sm:text-sm">
                  Step {currentStep} of 4: {stepTitles[currentStep - 1]}
                </p>
              </div>

              <ProgressSteps />

              {/* Error Message */}
              {error && (
                <div className="mb-3 sm:mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-200 text-xs sm:text-sm">
                  <div className="flex items-center">
                    <HiExclamationCircle className="mr-2" />
                    {error}
                  </div>
                </div>
              )}

              <form
                onSubmit={
                  currentStep === 4 ? handleSubmit : (e) => e.preventDefault()
                }
                className="space-y-4 sm:space-y-5"
              >
                {currentStep === 1 && renderStep1()}
                {currentStep === 2 && renderStep2()}
                {currentStep === 3 && renderStep3()}
                {currentStep === 4 && renderStep4()}

                <div className="flex justify-between mt-4 sm:mt-6">
                  {/* Step 1: Only Next button */}
                  {currentStep === 1 && (
                    <>
                      <div></div>
                      <button
                        type="button"
                        className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 text-white hover:bg-white/20 transition-all duration-300 text-xs sm:text-sm"
                        onClick={nextStep}
                      >
                        Next
                        <HiArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                    </>
                  )}

                  {/* Step 2 & 3: Back and Next buttons */}
                  {(currentStep === 2 || currentStep === 3) && (
                    <>
                      <button
                        type="button"
                        className="flex items-center gap-2 px-3 sm:px-4 py-2 text-white/70 hover:text-white transition-colors text-xs sm:text-sm"
                        onClick={prevStep}
                      >
                        <HiArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                        Back
                      </button>
                      <button
                        type="button"
                        className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 text-white hover:bg-white/20 transition-all duration-300 text-xs sm:text-sm"
                        onClick={nextStep}
                      >
                        Next
                        <HiArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                    </>
                  )}

                  {/* Step 4: Back and Submit buttons */}
                  {currentStep === 4 && (
                    <>
                      <button
                        type="button"
                        className="flex items-center gap-2 px-3 sm:px-4 py-2 text-white/70 hover:text-white transition-colors text-xs sm:text-sm"
                        onClick={prevStep}
                      >
                        <HiArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                        Back
                      </button>
                      <button
                        type="submit"
                        className="group flex items-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold rounded-lg shadow-2xl hover:shadow-red-500/25 hover:scale-[1.02] transition-all duration-300 overflow-hidden relative text-xs sm:text-sm"
                        disabled={isLoading}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-orange-400 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        <div className="relative z-10 flex items-center">
                          {isLoading ? (
                            <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            <>
                              <HiFingerPrint className="w-3 h-3 sm:w-4 sm:h-4" />
                              CREATE ACCOUNT
                            </>
                          )}
                        </div>
                      </button>
                    </>
                  )}
                </div>
              </form>

              <div className="mt-4 sm:mt-6 text-center">
                <p className="text-xs text-white/70">
                  Already have an account?{" "}
                  <button
                    className="text-red-400 font-semibold hover:text-red-300 transition-colors text-xs"
                    onClick={handleLogin}
                  >
                    Sign In
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;