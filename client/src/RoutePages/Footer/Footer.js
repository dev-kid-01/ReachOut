import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../Logos/Logo2.png';
import {
  FiMail,
  FiPhone,
  FiMapPin,
} from 'react-icons/fi';
import {
  FaTwitter,
  FaLinkedin,
  FaFacebookF,
  FaYoutube,
  FaUniversalAccess,
} from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 mt-auto border-t border-navy-800" role="contentinfo">
      {/* Top Banner inside Footer: Accessibility Commitment */}
      <div className="bg-navy-900 border-b border-navy-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-left">
            <div className="p-3 bg-accent-500/10 border border-accent-500/30 rounded-xl text-accent-400">
              <FaUniversalAccess className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-base">
                Committed to 100% Inclusive Web Accessibility
              </h4>
              <p className="text-xs text-slate-400 max-w-xl">
                ReachOut is engineered in adherence to W3C WCAG 2.1 Level AA and WAI-ARIA protocols
                to guarantee seamless navigation for screen-reader users and diverse abilities.
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3 text-xs">
            <span className="px-3 py-1.5 rounded-full bg-navy-800 border border-navy-700 text-slate-300 font-medium">
              WCAG 2.1 AA
            </span>
            <span className="px-3 py-1.5 rounded-full bg-navy-800 border border-navy-700 text-slate-300 font-medium">
              RPwD Act 2016 Compliant
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Column 1: Brand & Identity */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-3">
              <img
                src={logo}
                alt="ReachOut Official Emblem"
                className="h-12 w-auto object-contain bg-white/10 rounded-lg p-1"
              />
              <div className="flex flex-col">
                <span className="text-2xl font-black text-white tracking-tight">
                  Reach<span className="text-accent-400">Out</span>
                </span>
                <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold">
                  National Opportunities Portal
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              A dedicated digital facilitation ecosystem connecting persons with special abilities
              to affirmative government welfare schemes, specialized skill training, and inclusive corporate employment opportunities.
            </p>
            <div className="pt-2 flex items-center space-x-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-navy-900 border border-navy-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition"
                aria-label="ReachOut Twitter"
              >
                <FaTwitter className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-navy-900 border border-navy-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition"
                aria-label="ReachOut LinkedIn"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-navy-900 border border-navy-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition"
                aria-label="ReachOut Facebook"
              >
                <FaFacebookF className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-navy-900 border border-navy-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition"
                aria-label="ReachOut YouTube"
              >
                <FaYoutube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Candidate Services */}
          <div>
            <h5 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-b border-navy-800 pb-2">
              For Candidates
            </h5>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/showschemes" className="text-slate-400 hover:text-accent-400 transition flex items-center space-x-1.5">
                  <span>Govt Schemes Directory</span>
                </Link>
              </li>
              <li>
                <Link to="/showjobs" className="text-slate-400 hover:text-accent-400 transition flex items-center space-x-1.5">
                  <span>Browse Inclusive Jobs</span>
                </Link>
              </li>
              <li>
                <Link to="/apply" className="text-slate-400 hover:text-accent-400 transition">
                  Candidate Registration
                </Link>
              </li>
              <li>
                <Link to="/userlogin" className="text-slate-400 hover:text-accent-400 transition">
                  Candidate Login Portal
                </Link>
              </li>
              <li>
                <Link to="/grevience" className="text-slate-400 hover:text-accent-400 transition">
                  Disability Grievance Cell
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: For Employers & Partners */}
          <div>
            <h5 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-b border-navy-800 pb-2">
              For Employers
            </h5>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/hire" className="text-slate-400 hover:text-accent-400 transition">
                  Post Inclusive Job Openings
                </Link>
              </li>
              <li>
                <Link to="/companylogin" className="text-slate-400 hover:text-accent-400 transition">
                  Employer Login & Portal
                </Link>
              </li>
              <li>
                <Link to="/governmentlogin" className="text-slate-400 hover:text-accent-400 transition">
                  Nodal Authority Login
                </Link>
              </li>
              <li>
                <a href="#how-it-works" className="text-slate-400 hover:text-accent-400 transition">
                  Recruitment Guidelines
                </a>
              </li>
              <li>
                <a href="#about-reachout" className="text-slate-400 hover:text-accent-400 transition">
                  CSR & Affirmative Action
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Grievance */}
          <div>
            <h5 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-b border-navy-800 pb-2">
              Support & Helpdesk
            </h5>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start space-x-2.5">
                <FiMail className="w-4 h-4 text-accent-400 mt-1 flex-shrink-0" />
                <span>
                  <a href="mailto:support@reachout.org" className="hover:text-white transition">
                    support@reachout.org
                  </a>
                  <br />
                  <span className="text-xs text-slate-500">24x7 Citizen Query Response</span>
                </span>
              </li>
              <li className="flex items-start space-x-2.5">
                <FiPhone className="w-4 h-4 text-accent-400 mt-1 flex-shrink-0" />
                <span>
                  <a href="tel:1800118800" className="hover:text-white transition font-semibold">
                    1800-11-8800 (Toll-Free)
                  </a>
                  <br />
                  <span className="text-xs text-slate-500">Accessible TDD/Voice Helpline</span>
                </span>
              </li>
              <li className="flex items-start space-x-2.5">
                <FiMapPin className="w-4 h-4 text-accent-400 mt-1 flex-shrink-0" />
                <span className="text-xs">
                  National Divyangjan Bhavan, New Delhi - 110001, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-navy-800/80 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <Link to="/about" className="hover:text-white transition">About Us</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-white transition">Contact Us</Link>
            <span>•</span>
            <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-white transition">Terms & Conditions</Link>
            <span>•</span>
            <Link to="/help" className="hover:text-white transition">Help & Support</Link>
          </div>

          <div className="text-center md:text-right text-slate-400">
            <p>
              © {new Date().getFullYear()} <strong className="text-slate-200">ReachOut</strong>. Facilitation of Govt Schemes & Inclusive Careers. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
