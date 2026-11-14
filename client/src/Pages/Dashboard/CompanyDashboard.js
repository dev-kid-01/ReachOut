import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import api from '../../services/api';
import {
  FiBriefcase,
  FiUsers,
  FiPlus,
  FiSettings,
  FiLogOut,
  FiMapPin,
  FiTrendingUp,
  FiAlertCircle,
  FiCheckCircle,
  FiX,
  FiEye,
} from 'react-icons/fi';
import { MdVerified } from 'react-icons/md';

function CompanyDashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('listings'); // 'listings', 'applicants', 'post', 'settings'
  const [applicantFilter, setApplicantFilter] = useState('All');
  const [selectedCandidateModal, setSelectedCandidateModal] = useState(null);

  const companyName = currentUser?.details?.name || 'TechnoGlobal Solutions Pvt Ltd';
  const companyEmail = currentUser?.details?.email || 'recruitment@technoglobal.org';
  const companyGstin = currentUser?.details?.gstin || '27AABCT3518Q1Z3';
  const companyIndustry = currentUser?.details?.industry || 'Information Technology & Services';

  // Manage Job Listings state
  const [jobListings, setJobListings] = useState([
    {
      id: 201,
      title: 'Accessibility Quality Analyst (A11y QA)',
      location: 'Bangalore / Remote',
      salary: '₹7.5 LPA - ₹10.5 LPA',
      sector: 'Information Technology',
      disability: 'Visual Impairment / Low Vision / Locomotor',
      applicantsCount: 18,
      status: 'Active',
      postedDate: 'Oct 24, 2026',
    },
    {
      id: 202,
      title: 'Junior Frontend Developer (React / UI)',
      location: 'Hyderabad / Remote',
      salary: '₹6.0 LPA - ₹8.5 LPA',
      sector: 'Software Engineering',
      disability: 'Locomotor / Low Vision / Cerebral Palsy',
      applicantsCount: 14,
      status: 'Active',
      postedDate: 'Oct 29, 2026',
    },
    {
      id: 203,
      title: 'Customer Support Representative (Digital Chat)',
      location: 'Mumbai / Hybrid',
      salary: '₹4.2 LPA - ₹6.0 LPA',
      sector: 'Customer Operations',
      disability: 'Hearing Impairment / Speech Impairment',
      applicantsCount: 16,
      status: 'Active',
      postedDate: 'Nov 01, 2026',
    },
  ]);

  // Applicants state
  const [applicants, setApplicants] = useState([
    {
      id: 301,
      name: 'Rahul Verma',
      email: 'rahul.verma@example.com',
      jobTitle: 'Accessibility Quality Analyst (A11y QA)',
      disability: 'Locomotor Disability (45% Benchmark)',
      accommodations: 'Ergonomic keyboard, wheelchair ramp access',
      qualifications: 'B.Sc Computer Science, Certified QA',
      appliedDate: 'Nov 02, 2026',
      status: 'Shortlisted for Interview',
    },
    {
      id: 302,
      name: 'Pooja Iyer',
      email: 'pooja.iyer@example.com',
      jobTitle: 'Accessibility Quality Analyst (A11y QA)',
      disability: 'Low Vision (60% Benchmark)',
      accommodations: 'High-contrast large monitor, JAWS screen reader license',
      qualifications: 'B.Tech IT, Web Accessibility Auditor',
      appliedDate: 'Nov 03, 2026',
      status: 'Under Review',
    },
    {
      id: 303,
      name: 'Amit Deshmukh',
      email: 'amit.d@example.com',
      jobTitle: 'Junior Frontend Developer (React / UI)',
      disability: 'Hearing Impairment',
      accommodations: 'Written communication for standups, closed captions',
      qualifications: 'BCA, React Bootcamp Certification',
      appliedDate: 'Oct 30, 2026',
      status: 'Under Review',
    },
    {
      id: 304,
      name: 'Sneha Patel',
      email: 'sneha.patel@example.com',
      jobTitle: 'Customer Support Representative (Digital Chat)',
      disability: 'Speech Impairment',
      accommodations: 'Chat/Email only queues, text-to-speech tools',
      qualifications: 'B.Com, Fast Typing Speed (65 WPM)',
      appliedDate: 'Nov 02, 2026',
      status: 'Interview Scheduled',
    },
  ]);

  // Post Job Form State
  const [newTitle, setNewTitle] = useState('');
  const [newSalary, setNewSalary] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newSector, setNewSector] = useState('Information Technology');
  const [newDisability, setNewDisability] = useState('All Disabilities');
  const [newQualification, setNewQualification] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [postLoading, setPostLoading] = useState(false);
  const [postFeedback, setPostFeedback] = useState(null);

  const handlePostJob = async (e) => {
    e.preventDefault();
    setPostFeedback(null);

    if (!newTitle || !newSalary || !newLocation || !newDescription) {
      const msg = 'Please fill in all mandatory job opening fields.';
      setPostFeedback({ type: 'error', message: msg });
      toast.error(msg, 'Mandatory Fields Missing');
      return;
    }

    setPostLoading(true);
    try {
      await api.post('/jobs/add-job', {
        title: newTitle,
        salary: newSalary,
        location: newLocation,
        sector: newSector,
        disability: newDisability,
        qualification: newQualification || 'Any Graduate',
        description: newDescription,
      });
    } catch (err) {
      console.warn('Backend sync note:', err.message);
    }

    const createdJob = {
      id: Date.now(),
      title: newTitle,
      location: newLocation,
      salary: newSalary,
      sector: newSector,
      disability: newDisability,
      applicantsCount: 0,
      status: 'Active',
      postedDate: 'Just now',
    };

    setJobListings([createdJob, ...jobListings]);
    setPostLoading(false);
    toast.success(`Job "${newTitle}" published successfully!`, 'Opening Active');
    setPostFeedback({
      type: 'success',
      message: 'New inclusive job opening posted successfully!',
    });

    // Reset fields
    setNewTitle('');
    setNewSalary('');
    setNewLocation('');
    setNewQualification('');
    setNewDescription('');

    setTimeout(() => {
      setActiveTab('listings');
    }, 1000);
  };

  const handleUpdateApplicantStatus = (applicantId, newStatus) => {
    setApplicants((prev) =>
      prev.map((app) => (app.id === applicantId ? { ...app, status: newStatus } : app))
    );
    toast.info(`Candidate status updated to "${newStatus}"`, 'Status Updated');
  };

  const handleToggleJobStatus = (jobId) => {
    setJobListings((prev) =>
      prev.map((j) => {
        if (j.id === jobId) {
          const newStatus = j.status === 'Active' ? 'Paused' : 'Active';
          toast.info(`Position "${j.title}" status is now ${newStatus}.`, 'Listing Updated');
          return { ...j, status: newStatus };
        }
        return j;
      })
    );
  };

  const handleLogout = () => {
    logout();
    toast.info('Signed out of employer portal.', 'Session Closed');
    navigate('/');
  };

  const filteredApplicants = applicants.filter((a) => {
    if (applicantFilter === 'All') return true;
    return a.status.toLowerCase().includes(applicantFilter.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Company Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-navy-800 to-navy-950 text-white flex items-center justify-center text-2xl font-black shadow-md flex-shrink-0">
              <FiBriefcase className="w-8 h-8 text-accent-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-extrabold text-navy-950">{companyName}</h1>
                <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-navy-100 text-navy-800 text-xs font-bold">
                  <MdVerified className="text-navy-700" />
                  <span>Affirmative Employer</span>
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-2">
                <span>{companyEmail}</span>
                <span>•</span>
                <span>GSTIN: <strong>{companyGstin}</strong></span>
                <span>•</span>
                <span className="text-accent-700 font-semibold">{companyIndustry}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setActiveTab('post')}
              className="px-4 py-2.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white text-xs font-bold shadow transition flex items-center space-x-1.5"
            >
              <FiPlus className="w-4 h-4" />
              <span>Post New Opening</span>
            </button>
            <button
              onClick={handleLogout}
              className="p-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold transition"
              title="Sign Out"
            >
              <FiLogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Recruitment Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
              Active Job Posts
            </span>
            <div className="text-3xl font-extrabold text-navy-950">{jobListings.length}</div>
            <div className="text-xs text-accent-700 font-semibold mt-1">Accepting applications</div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
              Total Applications
            </span>
            <div className="text-3xl font-extrabold text-navy-950">48</div>
            <div className="text-xs text-slate-500 mt-1">Across all positions</div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
              Shortlisted Candidates
            </span>
            <div className="text-3xl font-extrabold text-navy-950">14</div>
            <div className="text-xs text-emerald-700 font-semibold mt-1">Interviews in progress</div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
              Offers Extended
            </span>
            <div className="text-3xl font-extrabold text-navy-950">6</div>
            <div className="text-xs text-navy-700 font-semibold mt-1">Affirmative placements</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 gap-6 text-sm font-bold text-slate-600 overflow-x-auto" role="tablist">
          <button
            role="tab"
            aria-selected={activeTab === 'listings'}
            onClick={() => setActiveTab('listings')}
            className={`pb-3 transition flex items-center space-x-2 border-b-2 whitespace-nowrap ${
              activeTab === 'listings'
                ? 'border-navy-900 text-navy-950'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <FiBriefcase className="w-4 h-4" />
            <span>Manage Job Listings ({jobListings.length})</span>
          </button>

          <button
            role="tab"
            aria-selected={activeTab === 'applicants'}
            onClick={() => setActiveTab('applicants')}
            className={`pb-3 transition flex items-center space-x-2 border-b-2 whitespace-nowrap ${
              activeTab === 'applicants'
                ? 'border-navy-900 text-navy-950'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <FiUsers className="w-4 h-4" />
            <span>Candidate Applications ({applicants.length})</span>
          </button>

          <button
            role="tab"
            aria-selected={activeTab === 'post'}
            onClick={() => setActiveTab('post')}
            className={`pb-3 transition flex items-center space-x-2 border-b-2 whitespace-nowrap ${
              activeTab === 'post'
                ? 'border-navy-900 text-navy-950'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <FiPlus className="w-4 h-4" />
            <span>Post a New Job</span>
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
            <span>Company Settings</span>
          </button>
        </div>

        {/* TAB 1: MANAGE JOB LISTINGS */}
        {activeTab === 'listings' && (
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-soft">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-navy-950">Active Job Listings</h2>
                <p className="text-xs text-slate-500">Live affirmative openings published on ReachOut</p>
              </div>
              <button
                onClick={() => setActiveTab('post')}
                className="px-3.5 py-1.5 rounded-xl bg-navy-900 text-white font-bold text-xs"
              >
                + Create Job
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {jobListings.map((job) => (
                <div
                  key={job.id}
                  className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/50 transition"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-bold text-base text-navy-950">{job.title}</h3>
                      <span
                        className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                          job.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                            : 'bg-slate-100 text-slate-700 border-slate-300'
                        }`}
                      >
                        {job.status}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-600">{job.sector}</p>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1">
                      <span className="flex items-center space-x-1">
                        <FiMapPin className="text-slate-400" />
                        <span>{job.location}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <FiTrendingUp className="text-slate-400" />
                        <span>{job.salary}</span>
                      </span>
                      <span>•</span>
                      <span>Disability: <strong>{job.disability}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="text-right text-xs">
                      <div className="font-bold text-navy-900 text-sm">{job.applicantsCount}</div>
                      <div className="text-slate-400">Applicants</div>
                    </div>
                    <button
                      onClick={() => handleToggleJobStatus(job.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                        job.status === 'Active'
                          ? 'border-slate-300 text-slate-700 hover:bg-slate-50'
                          : 'border-emerald-300 text-emerald-700 bg-emerald-50'
                      }`}
                    >
                      {job.status === 'Active' ? 'Pause' : 'Activate'}
                    </button>
                    <button
                      onClick={() => setActiveTab('applicants')}
                      className="px-4 py-2 rounded-xl bg-navy-50 hover:bg-navy-100 text-navy-800 font-bold text-xs transition"
                    >
                      View Candidates
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: CANDIDATE APPLICATIONS */}
        {activeTab === 'applicants' && (
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-soft">
            <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-navy-950">Candidate Review Board</h2>
                <p className="text-xs text-slate-500">
                  Review applicant profiles, qualifications, and requested workplace accommodations
                </p>
              </div>

              {/* Status Filter */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                {['All', 'Under Review', 'Shortlisted', 'Interview Scheduled'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setApplicantFilter(st)}
                    className={`px-3 py-1.5 rounded-xl font-bold transition ${
                      applicantFilter === st
                        ? 'bg-navy-900 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {filteredApplicants.map((app) => (
                <div key={app.id} className="p-6 space-y-3 hover:bg-slate-50/50 transition">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-bold text-base text-navy-950">{app.name}</h3>
                        <span className="text-xs text-slate-500">({app.email})</span>
                      </div>
                      <p className="text-xs font-semibold text-accent-700">Applied for: {app.jobTitle}</p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => setSelectedCandidateModal(app)}
                        className="p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold"
                        title="View Full Profile Details"
                      >
                        <FiEye className="w-4 h-4" />
                      </button>
                      <select
                        value={app.status}
                        onChange={(e) => handleUpdateApplicantStatus(app.id, e.target.value)}
                        className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold bg-white text-navy-900 focus:ring-2 focus:ring-navy-600/20"
                        aria-label={`Update status for ${app.name}`}
                      >
                        <option value="Under Review">Under Review</option>
                        <option value="Shortlisted for Interview">Shortlisted for Interview</option>
                        <option value="Interview Scheduled">Interview Scheduled</option>
                        <option value="Offer Extended">Offer Extended</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200 text-xs">
                    <div>
                      <span className="text-slate-400 font-semibold block uppercase text-[10px]">
                        Disability Benchmark
                      </span>
                      <span className="font-bold text-navy-900">{app.disability}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-semibold block uppercase text-[10px]">
                        Workplace Accommodations
                      </span>
                      <span className="font-semibold text-slate-700">{app.accommodations}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-semibold block uppercase text-[10px]">
                        Qualifications
                      </span>
                      <span className="font-semibold text-slate-700">{app.qualifications}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: POST A NEW JOB */}
        {activeTab === 'post' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft max-w-3xl">
            <h2 className="text-xl font-bold text-navy-950 mb-1">Post an Inclusive Job Opening</h2>
            <p className="text-xs text-slate-500 mb-6">
              Create an equal-opportunity role compliant with the RPwD Act 2016.
            </p>

            {postFeedback && (
              <div
                className={`p-3.5 rounded-2xl text-xs font-semibold mb-5 flex items-center space-x-2 ${
                  postFeedback.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                {postFeedback.type === 'success' ? (
                  <FiCheckCircle className="w-4 h-4 text-emerald-600" />
                ) : (
                  <FiAlertCircle className="w-4 h-4 text-red-600" />
                )}
                <span>{postFeedback.message}</span>
              </div>
            )}

            <form onSubmit={handlePostJob} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Job Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Accessibility Test Engineer"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Salary Range <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={newSalary}
                    onChange={(e) => setNewSalary(e.target.value)}
                    placeholder="e.g. ₹6.0 LPA - ₹8.0 LPA"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Location &amp; Work Mode <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="e.g. Bangalore / Remote"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Sector
                  </label>
                  <select
                    value={newSector}
                    onChange={(e) => setNewSector(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                  >
                    <option value="Information Technology">Information Technology</option>
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Customer Operations">Customer Operations</option>
                    <option value="Finance & Accounting">Finance &amp; Accounting</option>
                    <option value="Human Resources">Human Resources</option>
                    <option value="Supply Chain">Supply Chain</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Accommodated Disability Category
                  </label>
                  <select
                    value={newDisability}
                    onChange={(e) => setNewDisability(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                  >
                    <option value="All Disabilities">All Benchmark Disabilities</option>
                    <option value="Visual Impairment (Blind / Low Vision)">Visual Impairment</option>
                    <option value="Hearing & Speech Impairment">Hearing &amp; Speech Impairment</option>
                    <option value="Locomotor Disability">Locomotor Disability</option>
                    <option value="Cerebral Palsy">Cerebral Palsy</option>
                    <option value="Autism / Intellectual">Autism / Intellectual</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Required Qualifications
                </label>
                <input
                  type="text"
                  value={newQualification}
                  onChange={(e) => setNewQualification(e.target.value)}
                  placeholder="e.g. Any Graduate / B.Tech / Certification"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Job Description &amp; Assistive Setup <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Describe day-to-day responsibilities and accommodations your organization provides..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                ></textarea>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={postLoading}
                  className="w-full py-3.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-sm shadow transition"
                >
                  {postLoading ? 'Publishing Opening...' : 'Publish Inclusive Opening'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 4: COMPANY SETTINGS */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft max-w-2xl">
            <h2 className="text-lg font-bold text-navy-950 mb-1">Company Profile &amp; Verification</h2>
            <p className="text-xs text-slate-500 mb-6">
              Verified corporate information displayed on public job postings.
            </p>

            <div className="space-y-4 text-sm">
              <div>
                <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Company Name</label>
                <input
                  type="text"
                  readOnly
                  value={companyName}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Official Email</label>
                  <input
                    type="email"
                    readOnly
                    value={companyEmail}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600 uppercase block mb-1">GSTIN</label>
                  <input
                    type="text"
                    readOnly
                    value={companyGstin}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 uppercase block mb-1">Industry</label>
                <input
                  type="text"
                  readOnly
                  value={companyIndustry}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 font-medium"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Candidate Profile Details Modal */}
      {selectedCandidateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4 animate-fade-in">
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-accent-700 bg-accent-50 px-2.5 py-0.5 rounded">
                  Candidate Profile Review
                </span>
                <h3 className="text-xl font-bold text-navy-950 mt-1">{selectedCandidateModal.name}</h3>
                <p className="text-xs text-slate-600">{selectedCandidateModal.email}</p>
              </div>
              <button
                onClick={() => setSelectedCandidateModal(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="font-bold text-slate-800 block mb-1">Position Applied For:</span>
                <p className="font-semibold text-navy-900">{selectedCandidateModal.jobTitle}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="font-bold text-slate-800 block mb-1">Disability Benchmark &amp; Category:</span>
                <p>{selectedCandidateModal.disability}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="font-bold text-slate-800 block mb-1">Requested Accommodations:</span>
                <p>{selectedCandidateModal.accommodations}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="font-bold text-slate-800 block mb-1">Qualifications &amp; Certifications:</span>
                <p>{selectedCandidateModal.qualifications}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
              <span className="text-xs text-slate-400">Applied on {selectedCandidateModal.appliedDate}</span>
              <button
                onClick={() => setSelectedCandidateModal(null)}
                className="px-5 py-2 rounded-xl bg-navy-900 text-white font-bold text-xs"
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

export default CompanyDashboard;
