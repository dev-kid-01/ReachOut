import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from '../../Logos/Logo2.png';
import { useAuth } from '../../context/AuthContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { useToast } from '../../context/ToastContext';
import {
  FiMenu,
  FiX,
  FiChevronDown,
  FiUser,
  FiBriefcase,
  FiLogOut,
  FiGrid,
  FiCheckCircle,
  FiSun,
} from 'react-icons/fi';
import { MdAccessibilityNew } from 'react-icons/md';

function NavBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const userMenuRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout, isCompany } = useAuth();
  const { toast } = useToast();
  const {
    fontSize,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
    highContrast,
    toggleHighContrast,
    toggleFontFamily,
    fontFamily,
  } = useAccessibility();

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
    setIsUserMenuOpen(false);
  }, [location.pathname]);

  // Click outside to close dropdowns & Escape key support
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    }

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setIsDropdownOpen(false);
        setIsUserMenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLogout = () => {
    logout();
    toast.info('You have been signed out successfully.', 'Session Ended');
    navigate('/');
  };

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Skip to Main Content Link for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Top Accessibility & National Govt Facilitation Bar */}
      <header
        className="bg-navy-950 text-slate-300 text-xs py-1.5 px-4 sm:px-6 lg:px-8 border-b border-navy-800 transition-colors select-none"
        aria-label="Government Facilitation and Accessibility Controls"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-2">
            <span className="inline-block w-2 h-2 rounded-full bg-accent-400"></span>
            <span className="font-semibold text-slate-200 tracking-tight text-[11px] sm:text-xs">
              Govt. Facilitation Portal for Persons with Disabilities
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline text-slate-400 text-[11px]">WCAG 2.1 AA Compliant</span>
          </div>

          {/* Quick Accessibility Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3 text-xs">
            {/* Font Sizing Controls */}
            <div
              className="flex items-center bg-navy-900 border border-navy-700/80 rounded-lg px-1 py-0.5 shadow-inner"
              role="group"
              aria-label="Text size adjustments"
            >
              <span className="text-slate-400 mr-1 text-[11px] font-bold">Text:</span>
              <button
                type="button"
                onClick={() => {
                  decreaseFontSize();
                  toast.info('Text size decreased (A-)', 'Accessibility');
                }}
                className={`px-1.5 py-0.5 rounded text-[11px] font-extrabold hover:text-white transition ${
                  fontSize === 'sm' ? 'bg-navy-700 text-accent-300' : 'text-slate-300'
                }`}
                aria-label="Decrease font size"
                title="Decrease font size (A-)"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => {
                  resetFontSize();
                  toast.info('Text size reset to default (A)', 'Accessibility');
                }}
                className={`px-1.5 py-0.5 rounded text-[11px] font-extrabold hover:text-white transition ${
                  fontSize === 'base' ? 'bg-navy-700 text-accent-300' : 'text-slate-300'
                }`}
                aria-label="Default font size"
                title="Default font size (A)"
              >
                A
              </button>
              <button
                type="button"
                onClick={() => {
                  increaseFontSize();
                  toast.info('Text size increased (A+)', 'Accessibility');
                }}
                className={`px-1.5 py-0.5 rounded text-[11px] font-extrabold hover:text-white transition ${
                  fontSize === 'lg' || fontSize === 'xl' ? 'bg-navy-700 text-accent-300' : 'text-slate-300'
                }`}
                aria-label="Increase font size"
                title="Increase font size (A+)"
              >
                A+
              </button>
            </div>

            {/* Contrast Toggle */}
            <button
              type="button"
              onClick={() => {
                toggleHighContrast();
                toast.info(
                  !highContrast ? 'High Contrast Mode Enabled' : 'Standard Contrast Mode Enabled',
                  'Display'
                );
              }}
              className={`flex items-center space-x-1 px-2 py-0.5 rounded-lg border transition ${
                highContrast
                  ? 'bg-yellow-400 text-black border-yellow-300 font-bold shadow'
                  : 'bg-navy-900 border-navy-700/80 text-slate-300 hover:text-white'
              }`}
              aria-label="Toggle High Contrast Display Mode"
              title="Toggle High Contrast Display Mode"
            >
              <FiSun className="text-xs" />
              <span className="hidden sm:inline font-medium">Contrast</span>
            </button>

            {/* Font switcher */}
            <button
              type="button"
              onClick={() => {
                toggleFontFamily();
                toast.info('Reading font updated', 'Accessibility');
              }}
              className="hidden lg:flex items-center space-x-1 px-2 py-0.5 rounded-lg bg-navy-900 border border-navy-700/80 text-slate-300 hover:text-white transition font-medium"
              title="Cycle reading font: Default, Accessible, Dyslexic"
            >
              <MdAccessibilityNew className="text-xs text-accent-400" />
              <span>
                Font: {fontFamily === 'accessible' ? 'Accessible' : fontFamily === 'dyslexic' ? 'Dyslexic' : 'Default'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Sticky Navigation Bar */}
      <nav
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all"
        role="navigation"
        aria-label="Primary Navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo and Brand Name */}
            <div className="flex-shrink-0 flex items-center">
              <Link
                to="/"
                className="flex items-center space-x-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-600 rounded-xl p-1 transition"
                aria-label="ReachOut - Return to Homepage"
              >
                <img
                  src={logo}
                  alt="ReachOut Official Brand Logo"
                  className="h-11 sm:h-12 w-auto object-contain transition-transform group-hover:scale-105"
                />
                <div className="flex flex-col">
                  <span className="text-2xl font-black tracking-tight text-navy-950 flex items-center leading-none">
                    Reach<span className="text-accent-600">Out</span>
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-0.5">
                    Govt. Facilitation &amp; Careers
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              <Link
                to="/"
                className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all relative ${
                  isActive('/')
                    ? 'text-navy-950 bg-navy-50/80 shadow-xs'
                    : 'text-slate-600 hover:text-navy-950 hover:bg-slate-50'
                }`}
              >
                Home
              </Link>

              {/* Explore Schemes & Jobs Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                    isActive('/showschemes') || isActive('/showjobs')
                      ? 'text-navy-950 bg-navy-50/80 shadow-xs'
                      : 'text-slate-600 hover:text-navy-950 hover:bg-slate-50'
                  }`}
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="true"
                >
                  <span>Explore</span>
                  <FiChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isDropdownOpen ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>

                {isDropdownOpen && (
                  <div
                    className="absolute left-0 top-full mt-2 w-64 rounded-2xl shadow-xl bg-white border border-slate-200/90 p-2 z-50 animate-fade-in"
                    role="menu"
                  >
                    <Link
                      to="/showschemes"
                      className="flex items-start space-x-3 p-3 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-navy-950 transition"
                      onClick={() => setIsDropdownOpen(false)}
                      role="menuitem"
                    >
                      <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700 mt-0.5">
                        <FiCheckCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-navy-950">Govt Schemes</div>
                        <div className="text-xs text-slate-500">Aids, subsidies &amp; fellowships</div>
                      </div>
                    </Link>
                    <Link
                      to="/showjobs"
                      className="flex items-start space-x-3 p-3 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-navy-950 transition"
                      onClick={() => setIsDropdownOpen(false)}
                      role="menuitem"
                    >
                      <div className="p-2 rounded-lg bg-navy-50 text-navy-700 mt-0.5">
                        <FiBriefcase className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-navy-950">Inclusive Jobs</div>
                        <div className="text-xs text-slate-500">Verified affirmative openings</div>
                      </div>
                    </Link>
                  </div>
                )}
              </div>

              {/* Standard Nav Items */}
              <Link
                to="/apply"
                className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                  isActive('/apply')
                    ? 'text-navy-950 bg-navy-50/80 shadow-xs'
                    : 'text-slate-600 hover:text-navy-950 hover:bg-slate-50'
                }`}
              >
                Apply
              </Link>

              <Link
                to="/hire"
                className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                  isActive('/hire')
                    ? 'text-navy-950 bg-navy-50/80 shadow-xs'
                    : 'text-slate-600 hover:text-navy-950 hover:bg-slate-50'
                }`}
              >
                Hire
              </Link>

              <Link
                to="/grevience"
                className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                  isActive('/grevience')
                    ? 'text-navy-950 bg-navy-50/80 shadow-xs'
                    : 'text-slate-600 hover:text-navy-950 hover:bg-slate-50'
                }`}
              >
                Grievances
              </Link>
            </div>

            {/* Desktop Auth / Action Area */}
            <div className="hidden lg:flex items-center space-x-3">
              {currentUser ? (
                // Authenticated Profile Dropdown
                <div className="relative" ref={userMenuRef}>
                  <button
                    type="button"
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-3 py-1.5 px-3 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-slate-100 transition shadow-xs focus:ring-2 focus:ring-navy-600/30"
                    aria-expanded={isUserMenuOpen}
                    aria-haspopup="true"
                  >
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-white text-xs shadow-xs ${
                        isCompany ? 'bg-navy-900' : 'bg-accent-600'
                      }`}
                    >
                      {currentUser.details?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="text-left text-xs pr-1">
                      <div className="font-extrabold text-navy-950 truncate max-w-[130px]">
                        {currentUser.details?.name || 'Account'}
                      </div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                        {isCompany ? 'Employer Account' : 'Candidate Account'}
                      </div>
                    </div>
                    <FiChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  {isUserMenuOpen && (
                    <div
                      className="absolute right-0 top-full mt-2 w-60 rounded-2xl shadow-xl bg-white border border-slate-200/90 p-2 z-50 animate-fade-in"
                      role="menu"
                    >
                      <div className="px-3 py-2 border-b border-slate-100 mb-1">
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                          Signed in as
                        </p>
                        <p className="text-xs font-bold text-navy-950 truncate">
                          {currentUser.details?.email || 'Logged In'}
                        </p>
                      </div>

                      <Link
                        to={isCompany ? '/company/dashboard' : '/user/dashboard'}
                        className="flex items-center space-x-2.5 px-3 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-navy-50 hover:text-navy-950 transition font-bold"
                        onClick={() => setIsUserMenuOpen(false)}
                        role="menuitem"
                      >
                        <FiGrid className="w-4 h-4 text-navy-700" />
                        <span>{isCompany ? 'Company Dashboard' : 'Candidate Dashboard'}</span>
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl text-sm text-red-600 hover:bg-red-50 transition font-bold text-left mt-1"
                        role="menuitem"
                      >
                        <FiLogOut className="w-4 h-4 text-red-600" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                // Guest Login CTA Group
                <div className="flex items-center space-x-2.5">
                  <Link
                    to="/userlogin"
                    className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-xs ${
                      isActive('/userlogin')
                        ? 'bg-navy-900 text-white'
                        : 'border border-slate-300 text-slate-700 hover:border-navy-900 hover:text-navy-950 hover:bg-slate-50'
                    }`}
                  >
                    <FiUser className="w-4 h-4 text-slate-500" />
                    <span>User Login</span>
                  </Link>

                  <Link
                    to="/companylogin"
                    className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-xs ${
                      isActive('/companylogin')
                        ? 'bg-accent-700 text-white'
                        : 'bg-navy-900 hover:bg-navy-800 text-white'
                    }`}
                  >
                    <FiBriefcase className="w-4 h-4 text-accent-300" />
                    <span>Company Login</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Hamburger Button */}
            <div className="flex lg:hidden items-center space-x-2">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2.5 rounded-xl text-slate-700 hover:text-navy-950 hover:bg-slate-100 transition focus:outline-none focus:ring-2 focus:ring-navy-600"
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-1.5 shadow-2xl animate-fade-in">
            <Link
              to="/"
              className={`block px-3.5 py-2.5 rounded-xl text-sm font-bold ${
                isActive('/') ? 'bg-navy-50 text-navy-950' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Home
            </Link>

            <Link
              to="/showschemes"
              className={`block px-3.5 py-2.5 rounded-xl text-sm font-bold ${
                isActive('/showschemes') ? 'bg-navy-50 text-navy-950' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Govt Schemes Directory
            </Link>

            <Link
              to="/showjobs"
              className={`block px-3.5 py-2.5 rounded-xl text-sm font-bold ${
                isActive('/showjobs') ? 'bg-navy-50 text-navy-950' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Explore Inclusive Jobs
            </Link>

            <Link
              to="/apply"
              className={`block px-3.5 py-2.5 rounded-xl text-sm font-bold ${
                isActive('/apply') ? 'bg-navy-50 text-navy-950' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Apply for Opportunities
            </Link>

            <Link
              to="/hire"
              className={`block px-3.5 py-2.5 rounded-xl text-sm font-bold ${
                isActive('/hire') ? 'bg-navy-50 text-navy-950' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Hire Candidates
            </Link>

            <Link
              to="/grevience"
              className={`block px-3.5 py-2.5 rounded-xl text-sm font-bold ${
                isActive('/grevience') ? 'bg-navy-50 text-navy-950' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Grievance Redressal
            </Link>

            <div className="pt-3 border-t border-slate-200 space-y-2">
              {currentUser ? (
                <>
                  <Link
                    to={isCompany ? '/company/dashboard' : '/user/dashboard'}
                    className="block w-full text-center py-3 px-4 rounded-xl bg-navy-900 text-white font-bold text-sm shadow"
                  >
                    Go to {isCompany ? 'Company' : 'Candidate'} Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="block w-full text-center py-2.5 px-4 rounded-xl border border-red-200 text-red-600 font-bold text-sm hover:bg-red-50"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Link
                    to="/userlogin"
                    className="text-center py-2.5 px-3 rounded-xl border border-slate-300 text-slate-800 font-bold text-xs hover:bg-slate-50"
                  >
                    User Login
                  </Link>
                  <Link
                    to="/companylogin"
                    className="text-center py-2.5 px-3 rounded-xl bg-navy-900 text-white font-bold text-xs hover:bg-navy-800"
                  >
                    Company Login
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

export default NavBar;
