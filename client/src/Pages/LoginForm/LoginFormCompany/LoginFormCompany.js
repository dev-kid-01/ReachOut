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
  FiBriefcase,
  FiPhone,
  FiGlobe,
  FiFileText,
  FiMapPin,
  FiCheckCircle,
  FiAlertCircle,
  FiArrowRight,
  FiX,
} from 'react-icons/fi';

function LoginFormCompany() {
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'
  const navigate = useNavigate();
  const { loginCompany, registerCompany, previewLoginAs, setAuthError } = useAuth();
  const { toast } = useToast();

  // Company Login State
  const [companyEmail, setCompanyEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginFeedback, setLoginFeedback] = useState(null);

  // Forgot password modal
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSubmitted, setForgotSubmitted] = useState(false);

  // Company Registration State
  const [companyName, setCompanyName] = useState('');
  const [officialEmail, setOfficialEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [gstin, setGstin] = useState('');
  const [industry, setIndustry] = useState('Information Technology');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [officeAddress, setOfficeAddress] = useState('');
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
  const isEmailValid = (em) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em);
  const passwordsMatch = regPassword && confirmPassword && regPassword === confirmPassword;

  // Handle Company Login
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginFeedback(null);
    setAuthError(null);

    if (!companyEmail || !loginPassword) {
      const msg = 'Please provide both company email and password.';
      setLoginFeedback({ type: 'error', message: msg });
      toast.error(msg, 'Required Fields');
      return;
    }

    setLoginLoading(true);
    const result = await loginCompany({
      company_email: companyEmail,
      password: loginPassword,
      rememberMe,
    });
    setLoginLoading(false);

    if (result.success) {
      toast.success('Welcome to ReachOut Employer Portal!', 'Employer Verified');
      setLoginFeedback({
        type: 'success',
        message: 'Employer verified! Accessing company recruitment dashboard...',
      });
      setTimeout(() => {
        navigate('/company/dashboard');
      }, 600);
    } else {
      setLoginFeedback({
        type: 'error',
        message: result.message || 'Login failed. Check company credentials.',
      });
      toast.error(result.message || 'Employer credentials incorrect.', 'Authentication Failed');
    }
  };

  // Handle Company Registration
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setRegFeedback(null);
    setAuthError(null);

    if (!companyName.trim()) {
      setRegFeedback({ type: 'error', message: 'Company name is required.' });
      return;
    }
    if (!isEmailValid(officialEmail)) {
      setRegFeedback({ type: 'error', message: 'Valid official email address is required.' });
      return;
    }
    if (contactNumber.replace(/\D/g, '').length < 10) {
      setRegFeedback({ type: 'error', message: 'Please enter a valid 10-digit contact number.' });
      return;
    }
    if (regPassword.length < 6) {
      setRegFeedback({ type: 'error', message: 'Password must be at least 6 characters long.' });
      return;
    }
    if (regPassword !== confirmPassword) {
      setRegFeedback({ type: 'error', message: 'Passwords do not match.' });
      return;
    }
    if (!termsAgreed) {
      setRegFeedback({
        type: 'error',
        message: 'Please accept the Equal Opportunity Employer covenant to proceed.',
      });
      return;
    }

    setRegLoading(true);
    const result = await registerCompany({
      company_name: companyName,
      company_head: officeAddress || 'Headquarters',
      company_email: officialEmail,
      company_mobile: contactNumber,
      company_website: companyWebsite,
      gstin: gstin || 'UNREGISTERED',
      industry,
      password: regPassword,
    });
    setRegLoading(false);

    if (result.success) {
      toast.success('Enterprise successfully registered!', 'Welcome, Partner');
      setRegFeedback({
        type: 'success',
        message: 'Company successfully enrolled! Opening recruitment dashboard...',
      });
      setTimeout(() => {
        navigate('/company/dashboard');
      }, 700);
    } else {
      setRegFeedback({
        type: 'error',
        message: result.message || 'Registration failed. Company may already be registered.',
      });
      toast.error(result.message || 'Could not complete company registration.', 'Registration Notice');
    }
  };

  // Quick Demo Employer Access
  const handleDemoCompanyLogin = () => {
    previewLoginAs('company');
    toast.success('Logged in with Demo Employer (TechnoGlobal Solutions)', 'Demo Session');
    navigate('/company/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-xl w-full mx-auto">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-3 mb-2 group">
            <img src={logo} alt="ReachOut Logo" className="h-14 w-auto object-contain transition-transform group-hover:scale-105" />
            <span className="text-3xl font-black text-navy-950 tracking-tight">
              Reach<span className="text-accent-600">Out</span>
            </span>
          </Link>
          <div className="inline-block px-3 py-1 bg-navy-100 text-navy-800 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            Employer &amp; Recruiter Portal
          </div>
          <h1 className="text-2xl font-black text-navy-950">
            Inclusive Corporate Recruitment
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Hire skilled talent with disabilities and manage affirmative action programs
          </p>
        </div>

        {/* Auth Card Container */}
        <div className="bg-white rounded-3xl shadow-soft border border-slate-200 overflow-hidden">
          {/* Tabs */}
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
              Employer Login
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
              Register Company
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {/* 1. COMPANY LOGIN */}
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

                {/* Company Email */}
                <div>
                  <label
                    htmlFor="company-email"
                    className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
                  >
                    Official Company Email <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      id="company-email"
                      type="email"
                      required
                      value={companyEmail}
                      onChange={(e) => setCompanyEmail(e.target.value)}
                      placeholder="e.g. hr@company.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="company-pass"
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
                      id="company-pass"
                      type={showLoginPassword ? 'text' : 'password'}
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                    >
                      {showLoginPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center">
                  <input
                    id="comp-remember"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-navy-800 border-slate-300 rounded focus:ring-navy-700"
                  />
                  <label htmlFor="comp-remember" className="ml-2 text-xs font-medium text-slate-600">
                    Remember company credentials on this browser
                  </label>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loginLoading}
                  className="w-full py-3.5 rounded-xl bg-navy-950 hover:bg-navy-900 text-white font-bold text-sm shadow-md transition flex items-center justify-center space-x-2 disabled:opacity-70"
                >
                  {loginLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Verifying Company Record...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In as Employer</span>
                      <FiArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="text-center pt-2">
                  <p className="text-xs text-slate-600">
                    Not registered as an employer?{' '}
                    <button
                      type="button"
                      onClick={() => setActiveTab('register')}
                      className="font-bold text-accent-700 hover:underline"
                    >
                      Register Company Profile
                    </button>
                  </p>
                </div>

                {/* Demo Company Access */}
                <div className="pt-4 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={handleDemoCompanyLogin}
                    className="w-full py-2.5 px-3 rounded-xl border border-dashed border-navy-700 bg-navy-50/60 hover:bg-navy-50 text-navy-900 text-xs font-bold transition flex items-center justify-center space-x-2"
                  >
                    <FiBriefcase className="w-4 h-4 text-navy-700" />
                    <span>Quick Preview with Demo Employer Account</span>
                  </button>
                </div>
              </form>
            )}

            {/* 2. COMPANY REGISTRATION */}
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

                {/* Company Name */}
                <div>
                  <label
                    htmlFor="comp-name"
                    className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                  >
                    Company / Organization Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <FiBriefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      id="comp-name"
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. TechnoGlobal Solutions Pvt Ltd"
                      className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                    />
                  </div>
                </div>

                {/* Official Email & Contact Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="comp-reg-email"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Official Email <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                      <input
                        id="comp-reg-email"
                        type="email"
                        required
                        value={officialEmail}
                        onChange={(e) => setOfficialEmail(e.target.value)}
                        placeholder="careers@company.com"
                        className={`w-full pl-10 pr-4 py-2 rounded-xl border text-sm focus:ring-2 ${
                          officialEmail && !isEmailValid(officialEmail)
                            ? 'border-amber-400 focus:ring-amber-400/20'
                            : 'border-slate-300 focus:border-navy-700 focus:ring-navy-600/20'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="comp-reg-mobile"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Contact Phone <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <FiPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                      <input
                        id="comp-reg-mobile"
                        type="tel"
                        required
                        value={contactNumber}
                        onChange={(e) => setContactNumber(e.target.value)}
                        placeholder="10-digit phone"
                        className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                      />
                    </div>
                  </div>
                </div>

                {/* Registration Number (GSTIN / CIN) & Industry */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="comp-gstin"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Registration Number / GSTIN
                    </label>
                    <div className="relative">
                      <FiFileText className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                      <input
                        id="comp-gstin"
                        type="text"
                        value={gstin}
                        onChange={(e) => setGstin(e.target.value)}
                        placeholder="e.g. 27AABCT3518Q1Z3"
                        className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20 uppercase"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="comp-industry"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Industry / Sector
                    </label>
                    <select
                      id="comp-industry"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                    >
                      <option value="Information Technology">Information Technology</option>
                      <option value="Banking & Financial Services">Banking &amp; Financial Services</option>
                      <option value="Customer Operations & BPO">Customer Operations &amp; BPO</option>
                      <option value="Healthcare & Life Sciences">Healthcare &amp; Life Sciences</option>
                      <option value="Education & EdTech">Education &amp; EdTech</option>
                      <option value="Manufacturing & Logistics">Manufacturing &amp; Logistics</option>
                      <option value="Other">Other Sector</option>
                    </select>
                  </div>
                </div>

                {/* Website & Office Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="comp-web"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Company Website
                    </label>
                    <div className="relative">
                      <FiGlobe className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                      <input
                        id="comp-web"
                        type="url"
                        value={companyWebsite}
                        onChange={(e) => setCompanyWebsite(e.target.value)}
                        placeholder="https://company.com"
                        className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="comp-addr"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Office Headquarters / City
                    </label>
                    <div className="relative">
                      <FiMapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                      <input
                        id="comp-addr"
                        type="text"
                        value={officeAddress}
                        onChange={(e) => setOfficeAddress(e.target.value)}
                        placeholder="e.g. Bangalore, Karnataka"
                        className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                      />
                    </div>
                  </div>
                </div>

                {/* Password & Confirm */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="comp-reg-pass"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                      <input
                        id="comp-reg-pass"
                        type={showRegPassword ? 'text' : 'password'}
                        required
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Min 6 chars"
                        className="w-full pl-10 pr-11 py-2 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegPassword(!showRegPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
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
                          <span>Min 6 chars</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="comp-confirm-pass"
                      className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1"
                    >
                      Confirm Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                      <input
                        id="comp-confirm-pass"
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
                            : 'border-slate-300 focus:border-navy-700 focus:ring-navy-600/20'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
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
                </div>

                {/* Equal Opportunity Employer checkbox */}
                <div className="flex items-start pt-1">
                  <input
                    id="comp-terms"
                    type="checkbox"
                    checked={termsAgreed}
                    onChange={(e) => setTermsAgreed(e.target.checked)}
                    className="mt-1 w-4 h-4 text-navy-800 border-slate-300 rounded focus:ring-navy-700"
                  />
                  <label htmlFor="comp-terms" className="ml-2 text-xs text-slate-600 leading-normal">
                    We pledge to uphold Equal Opportunity Employer standards under the RPwD Act 2016 and provide appropriate workplace accommodations.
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
                      <span>Enrolling Enterprise...</span>
                    </>
                  ) : (
                    <>
                      <span>Register Company Profile</span>
                      <FiArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="text-center pt-1">
                  <p className="text-xs text-slate-600">
                    Already registered as an employer?{' '}
                    <button
                      type="button"
                      onClick={() => setActiveTab('login')}
                      className="font-bold text-navy-900 hover:underline"
                    >
                      Sign In here
                    </button>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Candidate redirect */}
        <div className="text-center mt-6">
          <p className="text-xs text-slate-600">
            Are you a job seeker or candidate?{' '}
            <Link to="/userlogin" className="font-bold text-navy-900 hover:underline">
              Access Candidate Portal &rarr;
            </Link>
          </p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl border border-slate-200 animate-fade-in">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-bold text-navy-950">Company Password Reset</h3>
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
              Enter your official registered company email to receive reset instructions.
            </p>

            {forgotSubmitted ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 mb-4">
                Password reset link dispatched to <strong>{forgotEmail}</strong>.
              </div>
            ) : (
              <div className="space-y-4 mb-4">
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="official@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (isEmailValid(forgotEmail)) {
                      setForgotSubmitted(true);
                      toast.info(`Recovery link sent to ${forgotEmail}`, 'Reset Requested');
                    } else {
                      toast.error('Please enter a valid company email address.', 'Invalid Email');
                    }
                  }}
                  className="w-full py-2.5 rounded-xl bg-navy-950 hover:bg-navy-900 text-white font-bold text-xs shadow"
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

export default LoginFormCompany;
