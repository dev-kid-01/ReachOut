import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { INITIAL_JOBS, INITIAL_SCHEMES } from '../../services/api';
import {
  FiClock,
  FiBookmark,
  FiSettings,
  FiFileText,
  FiLogOut,
  FiSearch,
  FiMapPin,
  FiTrendingUp,
  FiBell,
  FiX,
  FiCheck,
} from 'react-icons/fi';
import { MdAccessibilityNew, MdVerified } from 'react-icons/md';

function UserDashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('applications'); // 'applications', 'saved', 'schemes', 'notifications', 'settings'
  const [applicationFilter, setApplicationFilter] = useState('All');
  const [selectedAppModal, setSelectedAppModal] = useState(null);

  // Candidate applications
  const [applications] = useState([
    {
      id: 101,
      jobTitle: 'Accessibility Quality Analyst (A11y QA)',
      company: 'TechnoGlobal Solutions',
      appliedDate: 'Nov 02, 2026',
      status: 'Shortlisted for Interview',
      statusColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      location: 'Bangalore / Remote',
      salary: '₹7.5 LPA - ₹10.5 LPA',
      notes: 'Interview scheduled via video link with closed-captioning support.',
    },
    {
      id: 102,
      jobTitle: 'Junior Frontend Developer (React / UI)',
      company: 'Bharat Inclusive Labs',
      appliedDate: 'Oct 28, 2026',
      status: 'Under Review',
      statusColor: 'bg-amber-100 text-amber-800 border-amber-300',
      location: 'Hyderabad / Remote',
      salary: '₹6.0 LPA - ₹8.5 LPA',
      notes: 'Resume and portfolio verified by affirmative talent panel.',
    },
    {
      id: 103,
      jobTitle: 'Customer Support Representative (Digital Chat)',
      company: 'Apex Infratech Pvt Ltd',
      appliedDate: 'Oct 20, 2026',
      status: 'Application Submitted',
      statusColor: 'bg-blue-100 text-blue-800 border-blue-300',
      location: 'Mumbai / Hybrid',
      salary: '₹4.2 LPA - ₹6.0 LPA',
      notes: 'Application received and awaiting initial review.',
    },
  ]);

  // Saved opportunities
  const [savedJobs, setSavedJobs] = useState(INITIAL_JOBS.slice(3, 5));

  // Notifications
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Interview Shortlist Confirmed',
      message: 'TechnoGlobal Solutions has shortlisted your profile for Accessibility QA.',
      time: '2 hours ago',
      read: false,
    },
    {
      id: 2,
      title: 'ADIP Scheme Cycle Open',
      message: 'The 2026 cycle for assistive device grants is accepting candidate applications.',
      time: '1 day ago',
      read: true,
    },
    {
      id: 3,
      title: 'Profile Verification Completed',
      message: 'Your benchmark disability certificate has been verified by the portal.',
      time: '3 days ago',
      read: true,
    },
  ]);

  const handleLogout = () => {
    logout();
    toast.info('Signed out successfully.', 'Session Closed');
    navigate('/');
  };

  const candidateName = currentUser?.details?.name || 'Rahul Verma';
  const candidateEmail = currentUser?.details?.email || 'candidate@reachout.org';
  const candidateDisability = currentUser?.details?.disability || 'Locomotor Disability (45% Benchmark)';
  const candidateLocation = currentUser?.details?.place || 'Mumbai, Maharashtra';

  const filteredApplications = applications.filter((app) => {
    if (applicationFilter === 'All') return true;
    return app.status.toLowerCase().includes(applicationFilter.toLowerCase());
  });

  const handleRemoveSavedJob = (id) => {
    setSavedJobs((prev) => prev.filter((j) => j.id !== id));
    toast.info('Opportunity removed from saved list.', 'Saved List Updated');
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success('All notifications marked as read.', 'Inbox');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Candidate Welcome Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-600 to-navy-900 text-white flex items-center justify-center text-2xl font-black shadow-md flex-shrink-0">
              {candidateName.charAt(0)}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-extrabold text-navy-950">{candidateName}</h1>
                <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-accent-100 text-accent-800 text-xs font-bold">
                  <MdVerified className="text-accent-600" />
                  <span>Verified Beneficiary</span>
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-2">
                <span>{candidateEmail}</span>
                <span>•</span>
                <span>{candidateLocation}</span>
                <span>•</span>
                <span className="text-navy-700 font-semibold">{candidateDisability}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              to="/showjobs"
              className="px-4 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold shadow transition flex items-center space-x-1.5"
            >
              <FiSearch className="w-4 h-4" />
              <span>Browse Opportunities</span>
            </Link>
            <button
              onClick={handleLogout}
              className="p-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold transition"
              title="Sign Out"
            >
              <FiLogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Profile Completion & Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Profile Completion Bar */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Profile Completion
                </span>
                <span className="text-xs font-extrabold text-accent-700 bg-accent-50 px-2 py-0.5 rounded">
                  85% Completed
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden mb-3">
                <div className="bg-accent-500 h-full rounded-full transition-all duration-500" style={{ width: '85%' }}></div>
              </div>
              <p className="text-xs text-slate-500">
                Add your verified UDID (Unique Disability ID) card to reach 100% and unlock priority employer reviews.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 mt-3 flex justify-between items-center text-xs">
              <span className="text-slate-600 font-semibold flex items-center space-x-1">
                <FiCheck className="text-emerald-600 w-3.5 h-3.5" />
                <span>Resume: Attached</span>
              </span>
              <button
                onClick={() => setActiveTab('settings')}
                className="font-bold text-navy-800 hover:underline"
              >
                Edit Profile
              </button>
            </div>
          </div>

          {/* Applications Tracker */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Applications Tracker
            </span>
            <div className="flex items-baseline space-x-3">
              <span className="text-3xl font-extrabold text-navy-950">{applications.length}</span>
              <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                1 Interview Scheduled
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Employers typically respond to inclusive applications within 4 business days.
            </p>
            <div className="pt-3 border-t border-slate-100 mt-3 text-xs text-slate-600 flex justify-between">
              <span>Shortlisted: <strong>1</strong></span>
              <span>In Review: <strong>2</strong></span>
            </div>
          </div>

          {/* Matched Welfare Schemes */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Matched Govt Schemes
            </span>
            <div className="flex items-baseline space-x-3">
              <span className="text-3xl font-extrabold text-navy-950">4 Eligible</span>
              <span className="text-xs text-accent-700 font-bold bg-accent-50 px-2 py-0.5 rounded">
                ADIP &amp; NDF
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Based on your benchmark disability and qualifications, 4 national schemes are open.
            </p>
            <div className="pt-3 border-t border-slate-100 mt-3">
              <button
                onClick={() => setActiveTab('schemes')}
                className="text-xs font-bold text-navy-800 hover:underline"
              >
                View Eligible Schemes &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex border-b border-slate-200 gap-6 text-sm font-bold text-slate-600 overflow-x-auto" role="tablist">
          <button
            role="tab"
            aria-selected={activeTab === 'applications'}
            onClick={() => setActiveTab('applications')}
            className={`pb-3 transition flex items-center space-x-2 border-b-2 whitespace-nowrap ${
              activeTab === 'applications'
                ? 'border-navy-900 text-navy-950'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <FiFileText className="w-4 h-4" />
            <span>Applied Opportunities ({applications.length})</span>
          </button>

          <button
            role="tab"
            aria-selected={activeTab === 'saved'}
            onClick={() => setActiveTab('saved')}
            className={`pb-3 transition flex items-center space-x-2 border-b-2 whitespace-nowrap ${
              activeTab === 'saved'
                ? 'border-navy-900 text-navy-950'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <FiBookmark className="w-4 h-4" />
            <span>Saved Vacancies ({savedJobs.length})</span>
          </button>

          <button
            role="tab"
            aria-selected={activeTab === 'schemes'}
            onClick={() => setActiveTab('schemes')}
            className={`pb-3 transition flex items-center space-x-2 border-b-2 whitespace-nowrap ${
              activeTab === 'schemes'
                ? 'border-navy-900 text-navy-950'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <MdAccessibilityNew className="w-4 h-4 text-accent-600" />
            <span>Matched Govt Welfare</span>
          </button>

          <button
            role="tab"
            aria-selected={activeTab === 'notifications'}
            onClick={() => setActiveTab('notifications')}
            className={`pb-3 transition flex items-center space-x-2 border-b-2 whitespace-nowrap ${
              activeTab === 'notifications'
                ? 'border-navy-900 text-navy-950'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <FiBell className="w-4 h-4" />
            <span>Notifications ({notifications.filter((n) => !n.read).length})</span>
          </button>

          <button
            role="tab"
            aria-selected={activeTab === 'settings'}
            onClick={() => setActiveTab('settings')}
            className={`pb-3 transition flex items-center space-x-2 border-b-2 whitespace-nowrap ${
              activeTab === 'settings'
                ? 'border-navy-900 text-navy-950'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <FiSettings className="w-4 h-4" />
            <span>Account &amp; Accessibility</span>
          </button>
        </div>

        {/* Tab 1: Applied Opportunities */}
        {activeTab === 'applications' && (
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-soft">
            <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-navy-950">Active Applications</h2>
                <p className="text-xs text-slate-500">Real-time status updates from inclusive hiring teams</p>
              </div>

              {/* Status Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                {['All', 'Shortlisted', 'Under Review', 'Submitted'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setApplicationFilter(filter)}
                    className={`px-3 py-1.5 rounded-xl font-bold transition ${
                      applicationFilter === filter
                        ? 'bg-navy-900 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {filteredApplications.map((app) => (
                <div
                  key={app.id}
                  className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/60 transition"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-bold text-base text-navy-950">{app.jobTitle}</h3>
                      <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${app.statusColor}`}>
                        {app.status}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-700">{app.company}</p>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1">
                      <span className="flex items-center space-x-1">
                        <FiMapPin className="text-slate-400" />
                        <span>{app.location}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <FiTrendingUp className="text-slate-400" />
                        <span>{app.salary}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <FiClock className="text-slate-400" />
                        <span>Applied on {app.appliedDate}</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => setSelectedAppModal(app)}
                      className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold transition"
                    >
                      View Details
                    </button>
                    <Link
                      to="/grevience"
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition"
                    >
                      Support
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Saved Opportunities */}
        {activeTab === 'saved' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {savedJobs.length === 0 ? (
              <div className="col-span-2 bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-soft">
                <FiBookmark className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-navy-950">No saved opportunities yet</h3>
                <p className="text-xs text-slate-500 mb-4">
                  Explore inclusive openings and save roles to review later.
                </p>
                <Link to="/showjobs" className="px-4 py-2 rounded-xl bg-navy-900 text-white font-bold text-xs">
                  Browse Jobs
                </Link>
              </div>
            ) : (
              savedJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-navy-50 text-navy-800">
                        {job.sector}
                      </span>
                      <span className="text-xs font-bold text-accent-700">{job.salary}</span>
                    </div>
                    <h3 className="font-bold text-base text-navy-950 mb-1">{job.title}</h3>
                    <p className="text-xs font-semibold text-slate-600 mb-2">{job.company_name}</p>
                    <p className="text-xs text-slate-500 mb-3">{job.description}</p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => handleRemoveSavedJob(job.id)}
                      className="text-xs text-red-500 font-semibold hover:underline"
                    >
                      Remove
                    </button>
                    <Link
                      to="/apply"
                      className="px-4 py-2 rounded-xl bg-navy-900 text-white font-bold text-xs hover:bg-navy-800 shadow"
                    >
                      Apply Now
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Matched Govt Schemes */}
        {activeTab === 'schemes' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INITIAL_SCHEMES.map((scheme) => (
              <div
                key={scheme.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded bg-accent-50 text-accent-800">
                      {scheme.scheme_type}
                    </span>
                    <span className="text-xs font-bold text-emerald-700">{scheme.benefit_amount}</span>
                  </div>
                  <h3 className="font-bold text-base text-navy-950 mb-1">{scheme.scheme_name}</h3>
                  <p className="text-xs text-slate-500 font-semibold mb-2">{scheme.authority_name}</p>
                  <p className="text-xs text-slate-600 mb-3 leading-relaxed">{scheme.scheme_description}</p>
                  <div className="p-2.5 bg-slate-50 rounded-2xl text-xs text-slate-600">
                    <strong>Eligibility:</strong> {scheme.eligibility}
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-100 mt-4 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">{scheme.deadline}</span>
                  <Link
                    to="/apply"
                    className="px-4 py-2 rounded-xl bg-accent-600 text-white font-bold text-xs hover:bg-accent-700 transition shadow"
                  >
                    Apply for Scheme
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Notifications */}
        {activeTab === 'notifications' && (
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-soft p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-lg font-bold text-navy-950">Candidate Notifications</h2>
              <button
                type="button"
                onClick={handleMarkAllNotificationsRead}
                className="text-xs font-bold text-navy-800 hover:underline"
              >
                Mark all as read
              </button>
            </div>

            <div className="space-y-3">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border transition ${
                    item.read
                      ? 'bg-slate-50/70 border-slate-200 text-slate-700'
                      : 'bg-accent-50/40 border-accent-200 text-slate-900 font-medium'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold text-navy-950">{item.title}</h4>
                    <span className="text-[11px] text-slate-400">{item.time}</span>
                  </div>
                  <p className="text-xs text-slate-600">{item.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Account & Accessibility Settings */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft max-w-2xl">
            <h2 className="text-lg font-bold text-navy-950 mb-1">Candidate Profile Details</h2>
            <p className="text-xs text-slate-500 mb-6">
              Your information is securely maintained and shared only with verified inclusive recruiters under the RPwD Act.
            </p>

            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Full Name</label>
                  <input
                    type="text"
                    readOnly
                    value={candidateName}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Email</label>
                  <input
                    type="email"
                    readOnly
                    value={candidateEmail}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Disability Category</label>
                <input
                  type="text"
                  readOnly
                  value={candidateDisability}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Location / Address</label>
                <input
                  type="text"
                  readOnly
                  value={candidateLocation}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">Need to update your certificate or UDID?</span>
                <Link
                  to="/apply"
                  className="px-4 py-2 rounded-xl bg-navy-900 text-white font-bold text-xs"
                >
                  Update Information
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Application Details Modal */}
      {selectedAppModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 space-y-4 animate-fade-in">
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${selectedAppModal.statusColor}`}>
                  {selectedAppModal.status}
                </span>
                <h3 className="text-xl font-bold text-navy-950 mt-1">{selectedAppModal.jobTitle}</h3>
                <p className="text-xs font-semibold text-slate-600">{selectedAppModal.company}</p>
              </div>
              <button
                onClick={() => setSelectedAppModal(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="font-bold text-slate-800 block mb-1">Employer Review Notes:</span>
                <p>{selectedAppModal.notes}</p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-400 block">Package:</span>
                  <span className="font-bold text-navy-900">{selectedAppModal.salary}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Applied On:</span>
                  <span className="font-bold text-navy-900">{selectedAppModal.appliedDate}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedAppModal(null)}
                className="px-4 py-2 rounded-xl bg-navy-900 text-white font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserDashboard;
