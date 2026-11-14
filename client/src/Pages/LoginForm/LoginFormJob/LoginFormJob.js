import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import logo from '../../../Logos/Logo2.png';
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiUser,
  FiPhone,
  FiMapPin,
  FiCheckCircle,
  FiAlertCircle,
  FiArrowRight,
  FiX,
} from 'react-icons/fi';
import { MdAccessibilityNew } from 'react-icons/md';

function LoginFormJob() {
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'
  const navigate = useNavigate();
  const { loginUser, registerUser, previewLoginAs, setAuthError } = useAuth();
  const { toast } = useToast();

  // Login Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginFeedback, setLoginFeedback] = useState(null);

  // Forgot password modal
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSubmitted, setForgotSubmitted] = useState(false);

  // Registration Form State
  const [fullName, setFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [gender, setGender] = useState('Prefer not to say');
  const [address, setAddress] = useState('');
  const [disabilityType, setDisabilityType] = useState('Locomotor Disability');
  const [disabilitySeverity, setDisabilitySeverity] = useState('40% - 70%');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [regLoading, setRegLoading] = useState(false);
  const [regFeedback, setRegFeedback] = useState(null);

  // Password strength calculation
  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, text: 'Empty', color: 'bg-slate-200' };
    let score = 0;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    if (score <= 1) return { score: 25, text: 'Weak', color: 'bg-red-500' };
    if (score === 2) return { score: 50, text: 'Fair', color: 'bg-amber-500' };
    if (score === 3) return { score: 75, text: 'Good', color: 'bg-blue-500' };
    return { score: 100, text: 'Strong', color: 'bg-emerald-500' };
  };

  const passStrength = getPasswordStrength(regPassword);

  // Real-time validations
  const isEmailValid = (em) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em);
  const passwordsMatch = regPassword && confirmPassword && regPassword === confirmPassword;

  // Handle Login Submit
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginFeedback(null);
    setAuthError(null);

    if (!loginEmail || !loginPassword) {
      const msg = 'Please enter both your email address and password.';
      setLoginFeedback({ type: 'error', message: msg });
      toast.error(msg, 'Required Fields');
      return;
    }

    setLoginLoading(true);
    const result = await loginUser({
      email: loginEmail,
      password: loginPassword,
      rememberMe,
    });
    setLoginLoading(false);

    if (result.success) {
      toast.success('Welcome back to ReachOut!', 'Authenticated');
      setLoginFeedback({
        type: 'success',
        message: 'Login successful! Redirecting to your dashboard...',
      });
      setTimeout(() => {
        navigate('/user/dashboard');
      }, 600);
    } else {
      setLoginFeedback({
        type: 'error',
        message: result.message || 'Login failed. Please verify credentials.',
      });
      toast.error(result.message || 'Login credentials incorrect.', 'Authentication Failed');
    }
  };

  // Handle Registration Submit
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setRegFeedback(null);
    setAuthError(null);

    // Form validations
    if (!fullName.trim()) {
      setRegFeedback({ type: 'error', message: 'Full name is required.' });
      return;
    }
    if (!isEmailValid(regEmail)) {
      setRegFeedback({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    const mobileDigits = regMobile.replace(/\D/g, '');
    if (mobileDigits.length < 10) {
      setRegFeedback({
        type: 'error',
        message: 'Please enter a valid 10-digit mobile number.',
      });
      return;
    }
    if (regPassword.length < 6) {
      setRegFeedback({
        type: 'error',
        message: 'Password must be at least 6 characters long.',
      });
      return;
    }
    if (regPassword !== confirmPassword) {
      setRegFeedback({ type: 'error', message: 'Passwords do not match.' });
      return;
    }
    if (!termsAgreed) {
      setRegFeedback({
        type: 'error',
        message: 'Please accept the ReachOut Terms & Accessibility Guidelines to proceed.',
      });
      return;
    }

    setRegLoading(true);
    const nameParts = fullName.trim().split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ') || ' ';

    const result = await registerUser({
      first_name: firstName,
      last_name: lastName,
      fullName,
      email: regEmail,
      mobile: regMobile,
      gender,
      place: address,
      disability_type: disabilityType,
      disability: disabilityType,
      severity: disabilitySeverity,
      password: regPassword,
    });
    setRegLoading(false);

    if (result.success) {
      toast.success('Candidate profile enrolled successfully!', 'Welcome to ReachOut');
      setRegFeedback({
        type: 'success',
        message: 'Registration successful! Creating your accessibility profile...',
      });
      setTimeout(() => {
        navigate('/user/dashboard');
      }, 700);
    } else {
      setRegFeedback({
        type: 'error',
        message: result.message || 'Registration failed. User may already exist.',
      });
      toast.error(result.message || 'Could not complete registration.', 'Registration Notice');
    }
  };

  // Instant demo candidate access
  const handleDemoCandidateLogin = () => {
    previewLoginAs('user');
    toast.success('Logged in with Demo Candidate Account (Rahul Verma)', 'Demo Session');
    navigate('/user/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-md w-full mx-auto">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-3 mb-2 group">
            <img src={logo} alt="ReachOut Logo" className="h-14 w-auto object-contain transition-transform group-hover:scale-105" />
            <span className="text-3xl font-black text-navy-950 tracking-tight">
              Reach<span className="text-accent-600">Out</span>
            </span>
          </Link>
          <h1 className="text-xl font-extrabold text-navy-950">
            Candidate &amp; Beneficiary Portal
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Access affirmative employment opportunities and government welfare schemes
          </p>
        </div>

        {/* Auth Card Container */}
        <div className="bg-white rounded-3xl shadow-soft border border-slate-200 overflow-hidden">
          {/* Tab Selection */}
          <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50/70 p-1.5" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'login'}
              onClick={() => {
                setActiveTab('login');
                setLoginFeedback(null);
              }}
              className={`py-3 text-xs sm:text-sm font-bold rounded-2xl transition ${
                activeTab === 'login'
                  ? 'bg-white text-navy-950 shadow-sm border border-slate-200/80'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'register'}
              onClick={() => {
                setActiveTab('register');
                setRegFeedback(null);
              }}
              className={`py-3 text-xs sm:text-sm font-bold rounded-2xl transition ${
                activeTab === 'register'
                  ? 'bg-white text-navy-950 shadow-sm border border-slate-200/80'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Create Account
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {/* 1. USER LOGIN FORM */}
            {activeTab === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-5" noValidate>
                {loginFeedback && (
                  <div
                    role="alert"
                    className={`p-3.5 rounded-2xl text-xs font-semibold flex items-start space-x-2.5 animate-fade-in ${
                      loginFeedback.type === 'success'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-red-50 text-red-800 border border-red-200'
                    }`}
                  >
                    {loginFeedback.type === 'success' ? (
                      <FiCheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-emerald-600" />
                    ) : (
                      <FiAlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-600" />
                    )}
                    <span>{loginFeedback.message}</span>
                  </div>
                )}

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="user-email"
                    className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
                  >
                    Email Address / Username <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      id="user-email"
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="e.g. rahul.verma@example.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-800 placeholder-slate-400 focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                    />
                  </div>
                </div>

                {/* Password with Show/Hide */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="user-password"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                    >
                      Password <span className="text-red-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowForgotModal(true)}
                      className="text-xs font-bold text-accent-700 hover:text-accent-800"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      id="user-password"
                      type={showLoginPassword ? 'text' : 'password'}
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-800 placeholder-slate-400 focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
                      aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                    >
                      {showLoginPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-navy-800 border-slate-300 rounded focus:ring-navy-700"
                  />
                  <label htmlFor="remember-me" className="ml-2 text-xs font-medium text-slate-600">
                    Keep me signed in on this device
                  </label>
                </div>

                {/* Sign In Submit Button */}
                <button
                  type="submit"
                  disabled={loginLoading}
                  className="w-full py-3.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm shadow-md transition flex items-center justify-center space-x-2 disabled:opacity-70"
                >
                  {loginLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Verifying Credentials...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <FiArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {/* Link to switch to Register */}
                <div className="text-center pt-2">
                  <p className="text-xs text-slate-600">
                    New to ReachOut?{' '}
                    <button
                      type="button"
                      onClick={() => setActiveTab('register')}
                      className="font-bold text-accent-700 hover:underline"
                    >
                      Create Candidate Profile
                    </button>
                  </p>
                </div>

                {/* Instant Demo Preview Option */}
                <div className="pt-4 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={handleDemoCandidateLogin}
                    className="w-full py-2.5 px-3 rounded-xl border border-dashed border-accent-600/70 bg-accent-50/50 hover:bg-accent-50 text-accent-800 text-xs font-bold transition flex items-center justify-center space-x-2"
                  >
                    <MdAccessibilityNew className="w-4 h-4 text-accent-600" />
                    <span>Quick Preview with Demo Candidate Account</span>
                  </button>
                </div>
              </form>
            )}

            {/* 2. USER REGISTRATION FORM */}
            {activeTab === 'register' && (
              <form onSubmit={handleRegisterSubmit} className="space-y-4" noValidate>
                {regFeedback && (
                  <div
                    role="alert"
                    className={`p-3.5 rounded-2xl text-xs font-semibold flex items-start space-x-2.5 animate-fade-in ${
                      regFeedback.type === 'success'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-red-50 text-red-800 border border-red-200'
                    }`}
                  >
                    {regFeedback.type === 'success' ? (
                      <FiCheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-emerald-600" />
                    ) : (
                      <FiAlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-600" />
                    )}
                    <span>{regFeedback.message}</span>
                  </div>
                )}

                {/* Full Name */}
                <div>
                  <label
                    htmlFor="reg-name"
                    className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      id="reg-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rahul Verma"
                      className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      id="reg-email"
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="e.g. rahul@example.com"
                      className={`w-full pl-10 pr-4 py-2 rounded-xl border text-sm focus:ring-2 ${
                        regEmail && !isEmailValid(regEmail)
                          ? 'border-amber-400 focus:ring-amber-400/20'
                          : 'border-slate-300 focus:border-navy-700 focus:ring-navy-600/20'
                      }`}
                    />
                  </div>
                </div>

                {/* Mobile Number & Gender */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="reg-mobile"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <FiPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                      <input
                        id="reg-mobile"
                        type="tel"
                        required
                        value={regMobile}
                        onChange={(e) => setRegMobile(e.target.value)}
                        placeholder="10-digit number"
                        className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reg-gender"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Gender
                    </label>
                    <select
                      id="reg-gender"
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Non-Binary">Non-Binary</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </select>
                  </div>
                </div>

                {/* Disability Category & Severity */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="disability-type"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Disability Category
                    </label>
                    <select
                      id="disability-type"
                      value={disabilityType}
                      onChange={(e) => setDisabilityType(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20 font-medium"
                    >
                      <option value="Locomotor Disability">Locomotor Disability</option>
                      <option value="Visual Impairment (Blind / Low Vision)">Visual Impairment (Blind / Low Vision)</option>
                      <option value="Hearing & Speech Impairment">Hearing &amp; Speech Impairment</option>
                      <option value="Cerebral Palsy">Cerebral Palsy</option>
                      <option value="Autism Spectrum / Intellectual">Autism Spectrum / Intellectual</option>
                      <option value="Multiple Disabilities">Multiple Disabilities</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="disability-severity"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Severity / Benchmark
                    </label>
                    <select
                      id="disability-severity"
                      value={disabilitySeverity}
                      onChange={(e) => setDisabilitySeverity(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20 font-medium"
                    >
                      <option value="40% - 70% (Benchmark Disability)">40% - 70% (Benchmark)</option>
                      <option value="Above 70% (High Support Needs)">Above 70% (High Support)</option>
                      <option value="Under 40% (Mild Accommodations)">Under 40% (Mild Accommodations)</option>
                    </select>
                  </div>
                </div>

                {/* Address / Location */}
                <div>
                  <label
                    htmlFor="reg-address"
                    className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                  >
                    City / State
                  </label>
                  <div className="relative">
                    <FiMapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      id="reg-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="e.g. Mumbai, Maharashtra"
                      className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                    />
                  </div>
                </div>

                {/* Password with Strength Meter */}
                <div>
                  <label
                    htmlFor="reg-pass"
                    className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                  >
                    Create Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      id="reg-pass"
                      type={showRegPassword ? 'text' : 'password'}
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full pl-10 pr-11 py-2 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPassword(!showRegPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      aria-label={showRegPassword ? 'Hide password' : 'Show password'}
                    >
                      {showRegPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Password strength indicator */}
                  {regPassword && (
                    <div className="mt-1.5 space-y-1">
                      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${passStrength.color} transition-all duration-300`}
                          style={{ width: `${passStrength.score}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-500 font-medium">
                        <span>Strength: {passStrength.text}</span>
                        <span>Min 6 characters</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label
                    htmlFor="confirm-pass"
                    className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                  >
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      id="confirm-pass"
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      className={`w-full pl-10 pr-11 py-2 rounded-xl border text-sm focus:ring-2 ${
                        confirmPassword && confirmPassword !== regPassword
                          ? 'border-red-400 focus:ring-red-400/20'
                          : confirmPassword && passwordsMatch
                          ? 'border-emerald-400 focus:ring-emerald-400/20'
                          : 'border-slate-300 focus:ring-navy-600/20 focus:border-navy-700'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                    >
                      {showConfirmPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                    </button>
                  </div>
                  {confirmPassword && (
                    <div className="flex items-center space-x-1.5 mt-1 text-[11px]">
                      {passwordsMatch ? (
                        <span className="text-emerald-600 font-bold flex items-center space-x-1">
                          <FiCheckCircle className="w-3.5 h-3.5" />
                          <span>Passwords match</span>
                        </span>
                      ) : (
                        <span className="text-red-600 font-bold flex items-center space-x-1">
                          <FiAlertCircle className="w-3.5 h-3.5" />
                          <span>Passwords do not match</span>
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Terms agreement */}
                <div className="flex items-start pt-1">
                  <input
                    id="terms"
                    type="checkbox"
                    checked={termsAgreed}
                    onChange={(e) => setTermsAgreed(e.target.checked)}
                    className="mt-1 w-4 h-4 text-navy-800 border-slate-300 rounded focus:ring-navy-700"
                  />
                  <label htmlFor="terms" className="ml-2 text-xs text-slate-600 leading-normal">
                    I agree to the ReachOut Facilitation Guidelines, affirmative data policies, and accessibility terms.
                  </label>
                </div>

                {/* Register Submit */}
                <button
                  type="submit"
                  disabled={regLoading}
                  className="w-full py-3.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-sm shadow-md transition flex items-center justify-center space-x-2 disabled:opacity-70"
                >
                  {regLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Creating Profile...</span>
                    </>
                  ) : (
                    <>
                      <span>Create Account</span>
                      <FiArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="text-center pt-1">
                  <p className="text-xs text-slate-600">
                    Already registered?{' '}
                    <button
                      type="button"
                      onClick={() => setActiveTab('login')}
                      className="font-bold text-navy-800 hover:underline"
                    >
                      Sign In here
                    </button>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Company portal redirect */}
        <div className="text-center mt-6">
          <p className="text-xs text-slate-600">
            Are you a hiring company or employer?{' '}
            <Link to="/companylogin" className="font-bold text-navy-900 hover:underline">
              Access Employer Portal &rarr;
            </Link>
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl border border-slate-200 animate-fade-in">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-bold text-navy-950">Reset Password</h3>
              <button
                onClick={() => {
                  setShowForgotModal(false);
                  setForgotSubmitted(false);
                  setForgotEmail('');
                }}
                className="text-slate-400 hover:text-slate-600"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600 mb-4">
              Enter your registered email address to receive password recovery instructions.
            </p>

            {forgotSubmitted ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 mb-4">
                Password reset instructions have been sent to <strong>{forgotEmail}</strong> if it is registered in ReachOut.
              </div>
            ) : (
              <div className="space-y-4 mb-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Registered Email
                  </label>
                  <input
                    type="email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (isEmailValid(forgotEmail)) {
                      setForgotSubmitted(true);
                      toast.info(`Recovery link sent to ${forgotEmail}`, 'Reset Requested');
                    } else {
                      toast.error('Please enter a valid email address.', 'Invalid Email');
                    }
                  }}
                  className="w-full py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-xs shadow"
                >
                  Send Recovery Link
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setShowForgotModal(false);
                setForgotSubmitted(false);
                setForgotEmail('');
              }}
              className="w-full py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default LoginFormJob;
