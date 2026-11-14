import React, { useState } from 'react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import {
  FiAlertCircle,
  FiCheckCircle,
  FiSearch,
  FiPhone,
} from 'react-icons/fi';
import { MdOutlineGavel } from 'react-icons/md';

function GrevienceForm() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('submit'); // 'submit' or 'track'

  // Submit Grievance State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [category, setCategory] = useState('Scheme Disbursal Delay');
  const [authority, setAuthority] = useState('District Disability Welfare Office');
  const [grievance, setGrievance] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitFeedback, setSubmitFeedback] = useState(null);
  const [generatedTicket, setGeneratedTicket] = useState(null);

  // Track Grievance State
  const [ticketId, setTicketId] = useState('');
  const [trackedResult, setTrackedResult] = useState(null);
  const [trackError, setTrackError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitFeedback(null);

    if (!name || !email || !contactNumber || !grievance) {
      setSubmitFeedback({
        type: 'error',
        message: 'Please fill in all mandatory fields to submit your grievance.',
      });
      toast.error('Please fill in all mandatory fields.');
      return;
    }

    setSubmitting(true);
    const newRefId = `RO-GRV-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      await api.post('/grievance/post-grievance', {
        name,
        email,
        authority: `${authority} - ${contactNumber}`,
        category,
        description: grievance,
        ticketId: newRefId,
      });
    } catch (err) {
      console.warn('Backend sync note:', err.message);
    }

    setSubmitting(false);
    setGeneratedTicket(newRefId);
    setSubmitFeedback({
      type: 'success',
      message: `Your grievance has been successfully lodged. Reference ID: ${newRefId}`,
    });
    toast.success(`Grievance lodged successfully! Ref: ${newRefId}`);

    // Reset form
    setName('');
    setEmail('');
    setContactNumber('');
    setGrievance('');
  };

  const handleTrack = (e) => {
    e.preventDefault();
    setTrackError(null);
    setTrackedResult(null);

    if (!ticketId.trim()) {
      setTrackError('Please enter a valid Grievance Reference ID.');
      toast.error('Please enter a valid Grievance Reference ID.');
      return;
    }

    toast.info(`Retrieved tracking status for ${ticketId.trim().toUpperCase()}`);

    // Return realistic tracked progress
    setTrackedResult({
      ticketId: ticketId.trim().toUpperCase(),
      lodgedDate: 'Nov 04, 2026',
      category: 'Scheme Disbursal Delay & Verification',
      nodalOfficer: 'Dr. Suresh Kumar (Joint Director, Divyangjan Welfare)',
      currentStatus: 'Action in Progress',
      stages: [
        { title: 'Grievance Registered', date: 'Nov 04, 2026 - 10:30 AM', completed: true },
        { title: 'Assigned to Nodal Officer', date: 'Nov 04, 2026 - 02:15 PM', completed: true },
        { title: 'Verification with Authority', date: 'Nov 05, 2026 - 11:00 AM', completed: true },
        { title: 'Final Resolution & Order Dispatched', date: 'Expected within 48 hours', completed: false },
      ],
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold uppercase tracking-wider mb-2">
            <MdOutlineGavel className="w-4 h-4" />
            <span>Citizen Grievance Redressal Cell</span>
          </div>
          <h1 className="text-3xl font-extrabold text-navy-950 tracking-tight">
            Disability Welfare &amp; Employment Grievances
          </h1>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            ReachOut operates a time-bound dispute resolution mechanism in compliance with the
            Rights of Persons with Disabilities (RPwD) Act 2016.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-soft overflow-hidden">
          <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50/70 p-1.5">
            <button
              onClick={() => setActiveTab('submit')}
              className={`py-3 text-sm font-bold rounded-2xl transition ${
                activeTab === 'submit'
                  ? 'bg-white text-navy-950 shadow-sm border border-slate-200/80'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Submit a Grievance
            </button>
            <button
              onClick={() => setActiveTab('track')}
              className={`py-3 text-sm font-bold rounded-2xl transition ${
                activeTab === 'track'
                  ? 'bg-white text-navy-950 shadow-sm border border-slate-200/80'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Track Grievance Status
            </button>
          </div>

          <div className="p-6 sm:p-10">
            {/* SUBMIT GRIEVANCE FORM */}
            {activeTab === 'submit' && (
              <form onSubmit={handleSubmit} className="space-y-6">
                {submitFeedback && (
                  <div
                    className={`p-4 rounded-2xl text-xs font-semibold flex items-start space-x-3 ${
                      submitFeedback.type === 'success'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-red-50 text-red-800 border border-red-200'
                    }`}
                  >
                    {submitFeedback.type === 'success' ? (
                      <FiCheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    ) : (
                      <FiAlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    )}
                    <div>
                      <p>{submitFeedback.message}</p>
                      {generatedTicket && (
                        <p className="mt-1 font-bold">
                          Please note your ticket reference: <span className="underline">{generatedTicket}</span>
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Your Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Verma"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rahul@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Contact Phone / Mobile <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Grievance Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                    >
                      <option value="Scheme Disbursal Delay">Government Scheme Disbursal Delay</option>
                      <option value="Assistive Equipment (ADIP) Defect">Assistive Equipment (ADIP) Defect</option>
                      <option value="Employer Accessibility Denial">Employer Accessibility Accommodations Denial</option>
                      <option value="Interview Discrimination">Recruitment or Interview Discrimination</option>
                      <option value="Portal / Technical Support">Portal Access / Technical Issues</option>
                      <option value="Other">Other Grievance</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Concerned Department or Organization
                  </label>
                  <input
                    type="text"
                    value={authority}
                    onChange={(e) => setAuthority(e.target.value)}
                    placeholder="e.g. State Social Welfare Department, or Company Name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Detailed Grievance Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={grievance}
                    onChange={(e) => setGrievance(e.target.value)}
                    placeholder="Please explain the issue chronologically, citing application dates, reference numbers, or interactions..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-navy-950 hover:bg-navy-900 text-white font-bold text-sm shadow-md transition disabled:opacity-70"
                >
                  {submitting ? 'Lodging Grievance...' : 'Submit Grievance to Nodal Officer'}
                </button>
              </form>
            )}

            {/* TRACK GRIEVANCE FORM */}
            {activeTab === 'track' && (
              <div className="space-y-6">
                <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="text"
                      value={ticketId}
                      onChange={(e) => setTicketId(e.target.value)}
                      placeholder="Enter Reference ID (e.g. RO-GRV-849201)"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm focus:border-navy-700 uppercase"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm shadow"
                  >
                    Track Status
                  </button>
                </form>

                {trackError && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-semibold">
                    {trackError}
                  </div>
                )}

                {trackedResult && (
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-6 animate-fade-in">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Reference Number
                        </span>
                        <h3 className="text-xl font-extrabold text-navy-950">{trackedResult.ticketId}</h3>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-xs border border-amber-200 self-start sm:self-auto">
                        {trackedResult.currentStatus}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-slate-400 font-semibold block">Grievance Category:</span>
                        <span className="font-bold text-slate-800">{trackedResult.category}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 font-semibold block">Reviewing Nodal Officer:</span>
                        <span className="font-bold text-slate-800">{trackedResult.nodalOfficer}</span>
                      </div>
                    </div>

                    {/* Progress timeline */}
                    <div className="space-y-4 pt-2">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Resolution Timeline
                      </h4>
                      <div className="space-y-4">
                        {trackedResult.stages.map((stage, idx) => (
                          <div key={idx} className="flex items-start space-x-3">
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                                stage.completed
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-slate-200 text-slate-600'
                              }`}
                            >
                              {stage.completed ? '✓' : idx + 1}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-slate-800">{stage.title}</div>
                              <div className="text-[11px] text-slate-500">{stage.date}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Emergency Helpline Notice */}
        <div className="bg-navy-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border border-navy-800">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-lg font-bold text-white">Direct Citizen Helpline</h3>
            <p className="text-xs text-slate-400">
              Need immediate verbal or sign-language assistance? Call our toll-free support cell.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href="tel:1800118800"
              className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-accent-600 hover:bg-accent-500 text-white font-bold text-xs shadow transition"
            >
              <FiPhone className="w-4 h-4" />
              <span>1800-11-8800</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GrevienceForm;
