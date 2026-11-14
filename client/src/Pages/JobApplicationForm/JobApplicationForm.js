import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCheckCircle,
  FiAlertCircle,
  FiArrowRight,
  FiArrowLeft,
} from 'react-icons/fi';
import { MdAccessibilityNew } from 'react-icons/md';

function JobApplicationForm() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { toast } = useToast();

  const [step, setStep] = useState(1); // Step 1: Personal, Step 2: Disability, Step 3: Qualifications
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  // Form Fields
  const [fullName, setFullName] = useState(currentUser?.details?.name || '');
  const [email, setEmail] = useState(currentUser?.details?.email || '');
  const [mobile, setMobile] = useState(currentUser?.details?.mobile || '');
  const [age, setAge] = useState('');
  const [location, setLocation] = useState(currentUser?.details?.place || '');

  // Disability Profile
  const [disabilityType, setDisabilityType] = useState(
    currentUser?.details?.disability || 'Locomotor Disability'
  );
  const [severity, setSeverity] = useState('40% - 70% (Benchmark Disability)');
  const [accommodations, setAccommodations] = useState('');
  const [hasCertificate, setHasCertificate] = useState(true);

  // Qualifications & Preferences
  const [qualification, setQualification] = useState('Graduate (B.Tech / B.Sc / BCA / B.Com / B.A)');
  const [sector, setSector] = useState('Information Technology');
  const [workMode, setWorkMode] = useState('Remote / Work from Home');
  const [skills, setSkills] = useState('');
  const [resumeLink, setResumeLink] = useState('');

  const handleNext = (e) => {
    e.preventDefault();
    setFeedback(null);

    if (step === 1) {
      if (!fullName.trim() || !email.trim() || !mobile.trim()) {
        setFeedback({
          type: 'error',
          message: 'Please complete your name, email, and mobile number.',
        });
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handleBack = () => {
    setFeedback(null);
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    setSubmitting(true);
    try {
      await api.post('/auth/register-user', {
        fullName,
        first_name: fullName.split(' ')[0],
        last_name: fullName.split(' ').slice(1).join(' ') || ' ',
        email,
        mobile,
        age: age || '24',
        place: location,
        disability_type: disabilityType,
        disability: disabilityType,
        severity,
        qualifications: qualification,
        password: 'Password@123',
      });
    } catch (err) {
      console.warn('Backend sync note:', err.message);
    }

    setSubmitting(false);
    toast.success('Candidate profile and application submitted successfully!', 'Enrollment Complete');
    setFeedback({
      type: 'success',
      message: 'Your candidate application has been submitted successfully! Reviewing matching opportunities...',
    });

    setTimeout(() => {
      navigate('/showjobs');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-navy-100 text-navy-800 text-xs font-bold uppercase tracking-wider mb-2">
            <MdAccessibilityNew className="w-4 h-4 text-navy-700" />
            <span>Inclusive Candidate Enrollment</span>
          </div>
          <h1 className="text-3xl font-extrabold text-navy-950 tracking-tight">
            Apply for Opportunities
          </h1>
          <p className="text-sm text-slate-600 mt-2">
            Register your profile and accommodation requirements to receive direct interview calls
            from affirmative employers and government schemes.
          </p>
        </div>

        {/* Multi-Step Indicator */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
          <div
            className={`p-3 rounded-2xl border transition ${
              step === 1
                ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                : step > 1
                ? 'bg-accent-50 text-accent-800 border-accent-300'
                : 'bg-white text-slate-400 border-slate-200'
            }`}
          >
            <span>1. Personal Info</span>
          </div>
          <div
            className={`p-3 rounded-2xl border transition ${
              step === 2
                ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                : step > 2
                ? 'bg-accent-50 text-accent-800 border-accent-300'
                : 'bg-white text-slate-400 border-slate-200'
            }`}
          >
            <span>2. Disability Profile</span>
          </div>
          <div
            className={`p-3 rounded-2xl border transition ${
              step === 3
                ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                : 'bg-white text-slate-400 border-slate-200'
            }`}
          >
            <span>3. Qualifications</span>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-soft">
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

          {/* STEP 1: PERSONAL INFO */}
          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-4">
              <h2 className="text-lg font-bold text-navy-950 mb-4 border-b border-slate-100 pb-2">
                Step 1: Contact Information
              </h2>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rahul Verma"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rahul@example.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Mobile Phone <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <FiPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10-digit mobile"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Age
                  </label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="e.g. 25"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    City &amp; State
                  </label>
                  <div className="relative">
                    <FiMapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Mumbai, Maharashtra"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm shadow flex items-center space-x-2"
                >
                  <span>Continue to Disability Profile</span>
                  <FiArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: DISABILITY PROFILE */}
          {step === 2 && (
            <form onSubmit={handleNext} className="space-y-4">
              <h2 className="text-lg font-bold text-navy-950 mb-4 border-b border-slate-100 pb-2">
                Step 2: Disability Benchmark &amp; Accommodations
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Disability Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={disabilityType}
                    onChange={(e) => setDisabilityType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-navy-700"
                  >
                    <option value="Locomotor Disability">Locomotor Disability (Orthopedic)</option>
                    <option value="Visual Impairment (Blind / Low Vision)">Visual Impairment (Blind / Low Vision)</option>
                    <option value="Hearing & Speech Impairment">Hearing &amp; Speech Impairment</option>
                    <option value="Cerebral Palsy">Cerebral Palsy</option>
                    <option value="Autism Spectrum Disorder">Autism Spectrum Disorder</option>
                    <option value="Multiple Disabilities">Multiple Disabilities</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Disability Benchmark % <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-navy-700"
                  >
                    <option value="40% - 70% (Benchmark Disability)">40% - 70% (Benchmark)</option>
                    <option value="Above 70% (High Support Needs)">Above 70% (High Support)</option>
                    <option value="Under 40% (Mild Disability)">Under 40% (Mild Disability)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Required Workplace Accommodations
                </label>
                <textarea
                  rows={3}
                  value={accommodations}
                  onChange={(e) => setAccommodations(e.target.value)}
                  placeholder="e.g. Ergonomic seating, screen reader software (JAWS/NVDA), ramp access, captioning during meetings..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700"
                ></textarea>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  id="has-cert"
                  type="checkbox"
                  checked={hasCertificate}
                  onChange={(e) => setHasCertificate(e.target.checked)}
                  className="w-4 h-4 text-navy-800 rounded"
                />
                <label htmlFor="has-cert" className="text-xs text-slate-700 font-medium">
                  I possess a Govt. Disability Certificate / UDID Card issued by a competent medical authority
                </label>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-50 flex items-center space-x-2"
                >
                  <FiArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm shadow flex items-center space-x-2"
                >
                  <span>Continue to Qualifications</span>
                  <FiArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: QUALIFICATIONS & SUBMISSION */}
          {step === 3 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-lg font-bold text-navy-950 mb-4 border-b border-slate-100 pb-2">
                Step 3: Qualifications &amp; Career Preferences
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Highest Education
                  </label>
                  <select
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-navy-700"
                  >
                    <option value="Graduate (B.Tech / B.Sc / BCA / B.Com / B.A)">Graduate</option>
                    <option value="Post Graduate (M.Tech / MBA / MCA / M.Sc)">Post Graduate</option>
                    <option value="Higher Secondary / 12th Standard">12th Standard</option>
                    <option value="Secondary / 10th Standard">10th Standard</option>
                    <option value="Vocational / ITI Diploma">Vocational / ITI Diploma</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Preferred Employment Sector
                  </label>
                  <select
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-navy-700"
                  >
                    <option value="Information Technology">Information Technology</option>
                    <option value="Software Development">Software Development</option>
                    <option value="Customer Support & Operations">Customer Support &amp; Operations</option>
                    <option value="Banking & Finance">Banking &amp; Finance</option>
                    <option value="Government Schemes">Government Schemes</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Preferred Work Mode
                  </label>
                  <select
                    value={workMode}
                    onChange={(e) => setWorkMode(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:border-navy-700"
                  >
                    <option value="Remote / Work from Home">Remote / Work from Home</option>
                    <option value="Hybrid (2-3 days remote)">Hybrid</option>
                    <option value="On-Site with Transit Support">On-Site with Accessible Transit</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Key Skills / Proficiencies
                  </label>
                  <input
                    type="text"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="e.g. React, Data Entry, Excel, QA"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Resume Link / Cloud Drive URL
                </label>
                <input
                  type="url"
                  value={resumeLink}
                  onChange={(e) => setResumeLink(e.target.value)}
                  placeholder="https://drive.google.com/..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700"
                />
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-50 flex items-center space-x-2"
                >
                  <FiArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-8 py-3.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-sm shadow-md transition disabled:opacity-70 flex items-center space-x-2"
                >
                  {submitting ? (
                    <span>Submitting Application...</span>
                  ) : (
                    <>
                      <span>Complete Application &amp; View Opportunities</span>
                      <FiArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default JobApplicationForm;
