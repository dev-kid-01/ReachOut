import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiSearch,
  FiBriefcase,
  FiCheckCircle,
  FiUsers,
  FiArrowRight,
  FiShield,
  FiMapPin,
  FiTrendingUp,
} from 'react-icons/fi';
import { MdAccessibilityNew, MdVerified, MdOutlineGavel } from 'react-icons/md';
import { INITIAL_JOBS, INITIAL_SCHEMES, INITIAL_STATS } from '../../services/api';
import heroImage from '../../Logos/HomePageImg.jpeg';

function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/showjobs?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate('/showjobs');
    }
  };

  // Filter jobs based on category and search
  const filteredJobs = INITIAL_JOBS.filter((job) => {
    const matchesCategory =
      activeCategory === 'All' || job.sector.toLowerCase().includes(activeCategory.toLowerCase());
    const matchesSearch =
      searchTerm === '' ||
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.disability.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main id="main-content" className="flex-1 bg-slate-50 transition-colors">
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 text-white overflow-hidden py-16 lg:py-24 border-b border-navy-800">
        {/* Subtle decorative grid pattern background */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#38bdf8 1px, transparent 1px), radial-gradient(#10b981 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            backgroundPosition: '0 0, 20px 20px',
          }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content (Headline, Description, CTAs) */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Official Seal / WCAG badge */}
              <div className="inline-flex items-center space-x-2 bg-navy-850/80 border border-accent-500/30 rounded-full px-4 py-1.5 shadow-inner">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-400 animate-pulse"></span>
                <span className="text-xs sm:text-sm font-semibold text-accent-300 tracking-wide">
                  An Accessible Opportunities Initiative for Specially Abled Citizens
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Empowering Specially Abled Individuals with{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-300 to-emerald-400">
                  Government Schemes
                </span>{' '}
                &amp; Meaningful Careers
              </h1>

              {/* Short Description */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                <strong>ReachOut</strong> is a premier national facilitation platform connecting
                persons with disabilities to affirmative government welfare programs, specialized
                assistive resources, and equal-opportunity employment partners across India.
              </p>

              {/* Two Prominent Call-to-Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/showjobs"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-7 py-3.5 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-base shadow-lg shadow-accent-600/30 hover:shadow-accent-500/40 transition-all transform hover:-translate-y-0.5 focus:ring-4 focus:ring-accent-400/50"
                  aria-label="Find Opportunities for candidates"
                >
                  <FiSearch className="w-5 h-5" />
                  <span>Find Opportunities</span>
                </Link>

                <Link
                  to="/hire"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-7 py-3.5 rounded-xl bg-navy-800 hover:bg-navy-700 text-white font-bold text-base border border-slate-700 shadow-md hover:border-slate-500 transition-all transform hover:-translate-y-0.5 focus:ring-4 focus:ring-navy-600/50"
                  aria-label="Hire Candidates for companies"
                >
                  <FiBriefcase className="w-5 h-5 text-accent-300" />
                  <span>Hire Candidates</span>
                </Link>
              </div>

              {/* Quick Search Bar directly in Hero */}
              <div className="pt-4 max-w-xl mx-auto lg:mx-0">
                <form
                  onSubmit={handleSearchSubmit}
                  className="relative flex items-center bg-white/10 backdrop-blur-md rounded-xl p-1.5 border border-white/20 shadow-xl"
                  role="search"
                >
                  <FiSearch className="w-5 h-5 text-slate-400 ml-3 flex-shrink-0" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by disability, skills (e.g. Visual, React, QA)..."
                    className="w-full bg-transparent px-3 py-2 text-sm text-white placeholder-slate-400 focus:outline-none"
                    aria-label="Search opportunities directly from hero"
                  />
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm('')}
                      className="text-xs text-slate-300 hover:text-white px-2 py-1 mr-1"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-accent-600 hover:bg-accent-500 text-white text-xs font-bold flex-shrink-0 transition shadow"
                  >
                    Search
                  </button>
                </form>
              </div>

              {/* Accessibility & Standard Compliance Highlights */}
              <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-400">
                <span className="flex items-center space-x-1.5">
                  <MdVerified className="text-accent-400 text-base" />
                  <span>W3C WCAG 2.1 AA Compliant</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <MdAccessibilityNew className="text-accent-400 text-base" />
                  <span>Screen-Reader &amp; Voice Nav Enabled</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <FiShield className="text-accent-400 text-base" />
                  <span>Verified Govt Initiatives</span>
                </span>
              </div>
            </div>

            {/* Right Media Display (Hero Image & Trust Badges) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-md lg:max-w-none">
                {/* Glow ring */}
                <div className="absolute -inset-1.5 bg-gradient-to-r from-accent-500 to-navy-600 rounded-3xl blur-xl opacity-30 animate-pulse"></div>

                <div className="relative bg-navy-850 rounded-2xl overflow-hidden border border-navy-700 shadow-2xl">
                  <img
                    src={heroImage}
                    alt="ReachOut platform beneficiaries and inclusive workforce"
                    className="w-full h-72 sm:h-80 object-cover object-center"
                  />
                  <div className="p-5 bg-gradient-to-t from-navy-950 via-navy-900 to-transparent">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-accent-400">
                          Empowerment &amp; Dignity
                        </p>
                        <h4 className="text-white font-bold text-base">
                          Inclusive Employment For Every Ability
                        </h4>
                      </div>
                      <span className="px-2.5 py-1 rounded bg-accent-500/20 text-accent-300 text-xs font-bold border border-accent-500/30">
                        RPwD Act 2016
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Metric Badge */}
                <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white text-navy-900 rounded-xl p-3.5 shadow-xl border border-slate-200 flex items-center space-x-3 animate-fade-in hidden sm:flex">
                  <div className="p-2.5 bg-accent-100 text-accent-700 rounded-lg">
                    <FiUsers className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-lg font-black tracking-tight text-navy-900">
                      14,800+
                    </div>
                    <div className="text-xs font-semibold text-slate-500">
                      Specially Abled Candidates
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PLATFORM STATISTICS (SECTION C) */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center hover:shadow-card transition transform hover:-translate-y-1">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-navy-100 text-navy-800 flex items-center justify-center text-xl font-bold">
                <FiUsers className="w-6 h-6 text-navy-700" />
              </div>
              <div className="text-3xl font-extrabold text-navy-950 tracking-tight">
                {INITIAL_STATS.candidates}
              </div>
              <div className="text-sm font-semibold text-slate-600 mt-1">
                Registered Candidates
              </div>
              <div className="text-xs text-slate-400 mt-0.5">Verified disability profiles</div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center hover:shadow-card transition transform hover:-translate-y-1">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-accent-100 text-accent-800 flex items-center justify-center text-xl font-bold">
                <FiBriefcase className="w-6 h-6 text-accent-700" />
              </div>
              <div className="text-3xl font-extrabold text-navy-950 tracking-tight">
                {INITIAL_STATS.companies}
              </div>
              <div className="text-sm font-semibold text-slate-600 mt-1">
                Partner Companies
              </div>
              <div className="text-xs text-slate-400 mt-0.5">Inclusive affirmative recruiters</div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center hover:shadow-card transition transform hover:-translate-y-1">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center text-xl font-bold">
                <MdOutlineGavel className="w-6 h-6 text-amber-700" />
              </div>
              <div className="text-3xl font-extrabold text-navy-950 tracking-tight">
                {INITIAL_STATS.opportunities}
              </div>
              <div className="text-sm font-semibold text-slate-600 mt-1">
                Active Schemes &amp; Jobs
              </div>
              <div className="text-xs text-slate-400 mt-0.5">Central &amp; State Welfare</div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center hover:shadow-card transition transform hover:-translate-y-1">
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-xl font-bold">
                <FiTrendingUp className="w-6 h-6 text-emerald-700" />
              </div>
              <div className="text-3xl font-extrabold text-navy-950 tracking-tight">
                {INITIAL_STATS.successfulPlacements}
              </div>
              <div className="text-sm font-semibold text-slate-600 mt-1">
                Successful Placements
              </div>
              <div className="text-xs text-slate-400 mt-0.5">Meaningful livelihoods enabled</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT REACHOUT (SECTION A) */}
      <section id="about-reachout" className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-700 bg-accent-100 px-3 py-1 rounded-full">
              About The Mission
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 mt-3 tracking-tight">
              Bridging the Divide for Persons with Special Abilities
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              ReachOut was created to address a critical national gap: ensuring government welfare schemes,
              assistive technology aids, and private sector employment opportunities are fully accessible,
              transparent, and discoverable in one unified portal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-soft hover:shadow-card-hover transition-all">
              <div className="w-12 h-12 rounded-xl bg-navy-50 text-navy-700 flex items-center justify-center mb-5">
                <MdAccessibilityNew className="w-7 h-7 text-navy-700" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">100% WCAG &amp; WAI-ARIA</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                From screen-reader compatibility and voice input navigation to dynamic text sizing
                and high-contrast themes, every interaction is accessible by design.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-soft hover:shadow-card-hover transition-all">
              <div className="w-12 h-12 rounded-xl bg-accent-50 text-accent-700 flex items-center justify-center mb-5">
                <FiBriefcase className="w-6 h-6 text-accent-700" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">Affirmative Recruitment</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Companies can easily register inclusive positions, review candidate accommodations,
                and connect directly with skilled talent across all 21 benchmark disabilities.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-soft hover:shadow-card-hover transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-5">
                <FiShield className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">Verified Scheme Delivery</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Direct access to Ministry of Social Justice welfare grants, ADIP assistive devices,
                and educational fellowships without bureaucratic middle-layers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS (SECTION B) */}
      <section id="how-it-works" className="py-16 lg:py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-navy-700 bg-navy-100 px-3 py-1 rounded-full">
              Simple 4-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-950 mt-3 tracking-tight">
              How ReachOut Works
            </h2>
            <p className="text-base text-slate-600 mt-3">
              A frictionless pathway designed specifically for candidates and employers alike.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Step 1 */}
            <div className="relative bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-navy-900 text-white font-extrabold text-lg flex items-center justify-center mb-4 shadow">
                1
              </div>
              <h3 className="font-bold text-lg text-navy-900 mb-2">Register an Account</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Sign up as an individual applicant or an inclusive enterprise with role-based authentication.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-navy-800 text-white font-extrabold text-lg flex items-center justify-center mb-4 shadow">
                2
              </div>
              <h3 className="font-bold text-lg text-navy-900 mb-2">Complete Profile</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Specify your skills, qualifications, disability category, and preferred workplace accommodations.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-accent-600 text-white font-extrabold text-lg flex items-center justify-center mb-4 shadow">
                3
              </div>
              <h3 className="font-bold text-lg text-navy-900 mb-2">Find Opportunities</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Discover matching government welfare schemes and certified disability-friendly job vacancies.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white font-extrabold text-lg flex items-center justify-center mb-4 shadow">
                4
              </div>
              <h3 className="font-bold text-lg text-navy-900 mb-2">Connect &amp; Apply</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Submit single-click applications, track review statuses, and receive interview appointments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED OPPORTUNITIES (SECTION D) */}
      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-accent-700 bg-accent-100 px-3 py-1 rounded-full">
                Verified Vacancies
              </span>
              <h2 className="text-3xl font-extrabold text-navy-950 mt-2 tracking-tight">
                Featured Employment Opportunities
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Roles configured with accessible work tools and accommodations for diverse abilities.
              </p>
            </div>

            <Link
              to="/showjobs"
              className="inline-flex items-center space-x-1.5 text-sm font-bold text-navy-800 hover:text-navy-950 group"
            >
              <span>View All Vacancies</span>
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {['All', 'Information Technology', 'Customer Operations', 'Software Engineering', 'Supply Chain'].map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                    activeCategory === cat
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          {/* Job Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.slice(0, 6).map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-soft hover:shadow-card-hover transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-lg bg-navy-50 text-navy-800 text-[11px] font-bold">
                      {job.sector}
                    </span>
                    <span className="text-xs font-bold text-accent-700 bg-accent-50 px-2 py-0.5 rounded">
                      {job.type}
                    </span>
                  </div>

                  <h3 className="font-bold text-lg text-navy-950 mb-1 leading-snug">
                    {job.title}
                  </h3>
                  <p className="text-sm font-semibold text-slate-700 mb-3">{job.company_name}</p>

                  <div className="space-y-2 text-xs text-slate-500 mb-4">
                    <div className="flex items-center space-x-1.5">
                      <FiMapPin className="text-slate-400" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <FiTrendingUp className="text-slate-400" />
                      <span className="font-bold text-slate-800">{job.salary}</span>
                    </div>
                  </div>

                  {/* Disability accommodation tag */}
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 mb-4">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                      Eligible / Accommodated:
                    </span>
                    <span className="text-xs font-semibold text-navy-800">
                      {job.disability}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">
                    {job.openings} opening{job.openings > 1 ? 's' : ''}
                  </span>
                  <Link
                    to="/apply"
                    className="inline-flex items-center space-x-1 px-4 py-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold transition shadow-sm"
                  >
                    <span>Apply Now</span>
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. KEY GOVERNMENT SCHEMES SHOWCASE */}
      <section className="py-16 lg:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                Public Welfare &amp; Grants
              </span>
              <h2 className="text-3xl font-extrabold text-navy-950 mt-2 tracking-tight">
                Featured Government Welfare Schemes
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Subsidies, assistive appliances, fellowships, and enterprise support from Govt. of India.
              </p>
            </div>

            <Link
              to="/showschemes"
              className="inline-flex items-center space-x-1.5 text-sm font-bold text-navy-800 hover:text-navy-950 group"
            >
              <span>Explore All Schemes</span>
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INITIAL_SCHEMES.map((scheme) => (
              <div
                key={scheme.id}
                className="p-6 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-card transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold px-2.5 py-1 rounded bg-navy-100 text-navy-800">
                    {scheme.scheme_type}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                    {scheme.benefit_amount}
                  </span>
                </div>
                <h3 className="font-bold text-lg text-navy-950 mb-2">{scheme.scheme_name}</h3>
                <p className="text-xs text-slate-500 font-semibold mb-2">
                  Authority: {scheme.authority_name}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {scheme.scheme_description}
                </p>
                <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">
                    Deadline: <strong>{scheme.deadline}</strong>
                  </span>
                  <Link
                    to="/apply"
                    className="font-bold text-navy-800 hover:text-accent-700 transition flex items-center space-x-1"
                  >
                    <span>Check Eligibility</span>
                    <FiArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. COMPANY RECRUITMENT SECTION (SECTION E) */}
      <section className="py-16 lg:py-20 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-300 bg-accent-900/60 border border-accent-600/30 px-3.5 py-1 rounded-full">
                For Employers &amp; HR Leaders
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Build a Truly Diverse, Skilled &amp; Resilient Workforce
              </h2>
              <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                Partner with ReachOut to fulfill affirmative hiring mandates under the RPwD Act,
                achieve corporate social responsibility milestones, and onboard highly motivated,
                skilled candidates with customized workplace accommodations.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start space-x-3 text-sm text-slate-300">
                  <FiCheckCircle className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" />
                  <span>Access pre-screened talent pools across specialized sectors.</span>
                </div>
                <div className="flex items-start space-x-3 text-sm text-slate-300">
                  <FiCheckCircle className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" />
                  <span>Receive government advisory on assistive tax incentives.</span>
                </div>
                <div className="flex items-start space-x-3 text-sm text-slate-300">
                  <FiCheckCircle className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" />
                  <span>Hire certified accessibility testers for digital products.</span>
                </div>
                <div className="flex items-start space-x-3 text-sm text-slate-300">
                  <FiCheckCircle className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" />
                  <span>Dedicated corporate employer dashboard &amp; candidate tracking.</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4">
              <Link
                to="/companylogin"
                className="w-full text-center px-8 py-4 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-extrabold text-base shadow-xl transition transform hover:-translate-y-0.5"
              >
                Hire Talent
              </Link>
              <Link
                to="/hire"
                className="w-full text-center px-8 py-4 rounded-xl bg-navy-800 hover:bg-navy-700 text-slate-200 border border-slate-700 font-bold text-base transition"
              >
                Post an Opening
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. GRIEVANCE SUPPORT (SECTION F) */}
      <section className="py-16 lg:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-soft">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-red-700 bg-red-100 px-3 py-1 rounded-full">
                  Citizen Redressal &amp; Rights
                </span>
                <h2 className="text-3xl font-extrabold text-navy-950 tracking-tight">
                  Transparent Disability Grievance Cell
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Experiencing delays with welfare scheme disbursals, workplace accessibility barriers,
                  or recruitment discrimination? Submit your grievance directly to our monitoring cell
                  for time-bound escalation and resolution.
                </p>
                <div className="flex items-center space-x-4 text-xs text-slate-500 pt-1">
                  <span>• 48-Hour Acknowledgment SLA</span>
                  <span>• Direct Nodal Officer Review</span>
                  <span>• End-to-End Tracking</span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link
                  to="/grevience"
                  className="w-full text-center px-6 py-3.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm shadow transition"
                >
                  Submit Grievance
                </Link>
                <Link
                  to="/grevience"
                  className="w-full text-center px-6 py-3.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-sm transition"
                >
                  Track Grievance Status
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
