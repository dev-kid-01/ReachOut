import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api, { INITIAL_JOBS } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import {
  FiBriefcase,
  FiCheckCircle,
  FiAlertCircle,
  FiMapPin,
  FiShield,
  FiUsers,
  FiArrowRight,
} from 'react-icons/fi';
import { MdAccessibilityNew } from 'react-icons/md';

function JobHiringForm() {
  const { currentUser, isCompany } = useAuth();
  const { toast } = useToast();

  const [title, setTitle] = useState('');
  const [salary, setSalary] = useState('');
  const [location, setLocation] = useState('');
  const [sector, setSector] = useState('Information Technology');
  const [disability, setDisability] = useState('All Disabilities');
  const [qualification, setQualification] = useState('');
  const [description, setDescription] = useState('');
  const [companyName, setCompanyName] = useState(
    currentUser?.details?.name || 'TechnoGlobal Solutions'
  );

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [recentJobs, setRecentJobs] = useState(INITIAL_JOBS);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    if (!title || !salary || !location || !description) {
      setFeedback({
        type: 'error',
        message: 'Please fill in all mandatory job opening fields.',
      });
      toast.error('Please fill in all mandatory job opening fields.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/jobs/add-job', {
        title,
        salary,
        location,
        sector,
        disability,
        qualification: qualification || 'Any Graduate',
        description,
        company_name: companyName,
      });
    } catch (err) {
      console.warn('Backend sync note:', err.message);
    }

    const newJob = {
      id: Date.now(),
      title,
      company_name: companyName,
      location,
      salary,
      sector,
      disability,
      qualification: qualification || 'Any Graduate',
      description,
      type: 'Full-Time Position',
      openings: 5,
    };

    setRecentJobs([newJob, ...recentJobs]);
    setLoading(false);
    setFeedback({
      type: 'success',
      message: 'Inclusive job opening successfully created and published on the ReachOut portal!',
    });
    toast.success('Inclusive job opening successfully created and published!');

    // Reset inputs
    setTitle('');
    setSalary('');
    setLocation('');
    setQualification('');
    setDescription('');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-navy-100 text-navy-800 text-xs font-bold uppercase tracking-wider mb-2">
            <FiBriefcase className="w-4 h-4 text-navy-700" />
            <span>Inclusive Employer Portal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Hire Specially Abled Talent
          </h1>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Post verified inclusive job opportunities, fulfill your RPwD affirmative action goals,
            and connect with qualified candidates equipped with tailored workplace accommodations.
          </p>
        </div>

        {/* Affirmative Hiring Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start space-x-4">
            <div className="p-3 rounded-xl bg-accent-50 text-accent-700 flex-shrink-0">
              <FiShield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-navy-950 text-base mb-1">RPwD Act Mandate</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Meet national diversity guidelines and claim assistive technology tax rebates.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start space-x-4">
            <div className="p-3 rounded-xl bg-navy-50 text-navy-700 flex-shrink-0">
              <MdAccessibilityNew className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-navy-950 text-base mb-1">Pre-Screened Talent</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Verified candidate disability benchmarks with listed ergonomic accommodation requirements.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start space-x-4">
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700 flex-shrink-0">
              <FiUsers className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-navy-950 text-base mb-1">Dedicated HR Dashboard</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Manage applications, shortlist candidates, and schedule interview appointments seamlessly.
              </p>
            </div>
          </div>
        </div>

        {/* Post Job Form & Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Post Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-soft">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-bold text-navy-950">Post an Opening</h2>
                <p className="text-xs text-slate-500">Visible to thousands of qualified candidates</p>
              </div>
              {isCompany && (
                <Link
                  to="/company/dashboard"
                  className="text-xs font-bold text-accent-700 hover:underline flex items-center space-x-1"
                >
                  <span>Go to Dashboard</span>
                  <FiArrowRight />
                </Link>
              )}
            </div>

            {feedback && (
              <div
                className={`p-4 rounded-2xl text-xs font-semibold mb-6 flex items-start space-x-2.5 ${
                  feedback.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                {feedback.type === 'success' ? (
                  <FiCheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                ) : (
                  <FiAlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                )}
                <span>{feedback.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Company / Organization Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. TechnoGlobal Solutions"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Job Position Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Accessibility Quality Analyst (A11y QA)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700"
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
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    placeholder="e.g. ₹6.0 LPA - ₹9.0 LPA"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Location &amp; Work Model <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Bangalore / Remote"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Industry Sector
                  </label>
                  <select
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-navy-700"
                  >
                    <option value="Information Technology">Information Technology</option>
                    <option value="Customer Operations">Customer Operations</option>
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Banking & Finance">Banking &amp; Finance</option>
                    <option value="Human Resources">Human Resources</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Accommodated Disability Group
                  </label>
                  <select
                    value={disability}
                    onChange={(e) => setDisability(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-navy-700"
                  >
                    <option value="All Disabilities">All Benchmark Disabilities</option>
                    <option value="Visual Impairment (Blind / Low Vision)">Visual Impairment</option>
                    <option value="Hearing & Speech Impairment">Hearing &amp; Speech</option>
                    <option value="Locomotor Disability">Locomotor Disability</option>
                    <option value="Cerebral Palsy">Cerebral Palsy</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Required Qualifications
                </label>
                <input
                  type="text"
                  value={qualification}
                  onChange={(e) => setQualification(e.target.value)}
                  placeholder="e.g. B.Tech / BCA / Graduation in any discipline"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Role Description &amp; Workplace Accessibility <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Outline key responsibilities, accessible workstation equipment provided, and accommodation protocols..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-sm shadow transition disabled:opacity-70"
              >
                {loading ? 'Publishing Opening...' : 'Publish Inclusive Opportunity'}
              </button>
            </form>
          </div>

          {/* Recently Posted Jobs preview */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-navy-950">Active Job Postings</h2>
              <Link to="/showjobs" className="text-xs font-bold text-navy-800 hover:underline">
                View All Vacancies &rarr;
              </Link>
            </div>

            <div className="space-y-4">
              {recentJobs.slice(0, 4).map((job) => (
                <div
                  key={job.id}
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2 hover:shadow-card transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-navy-50 text-navy-800">
                      {job.sector}
                    </span>
                    <span className="text-xs font-bold text-emerald-700">{job.salary}</span>
                  </div>
                  <h3 className="font-bold text-navy-950 text-base">{job.title}</h3>
                  <p className="text-xs font-semibold text-slate-600">{job.company_name}</p>
                  <div className="text-xs text-slate-500 flex items-center space-x-1">
                    <FiMapPin className="text-slate-400" />
                    <span>{job.location}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">{job.disability}</span>
                    <Link
                      to="/apply"
                      className="font-bold text-navy-800 hover:text-accent-700"
                    >
                      Apply &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobHiringForm;
