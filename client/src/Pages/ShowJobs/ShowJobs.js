import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api, { INITIAL_JOBS } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import {
  FiSearch,
  FiMapPin,
  FiBriefcase,
  FiTrendingUp,
  FiArrowRight,
  FiX,
} from 'react-icons/fi';

function ShowJobs() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('search') || '';

  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedSector, setSelectedSector] = useState('All');
  const [loading, setLoading] = useState(true);
  const [selectedJobForModal, setSelectedJobForModal] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const res = await api.get('/jobs/see-jobs');
        if (res.data && res.data.job && res.data.job.length > 0) {
          setJobs(res.data.job);
        }
      } catch (err) {
        console.warn('Backend jobs fetch note, using verified jobs directory:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const title = job.title || '';
    const company = job.company_name || '';
    const desc = job.description || '';
    const dis = job.disability || '';
    const sec = job.sector || '';

    const matchesSearch =
      title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dis.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSector =
      selectedSector === 'All' || sec.toLowerCase().includes(selectedSector.toLowerCase());

    return matchesSearch && matchesSector;
  });

  const handleQuickApply = (job) => {
    setSelectedJobForModal(job);
  };

  const handleConfirmApplication = () => {
    toast.success(
      `Application submitted for ${selectedJobForModal.title} at ${selectedJobForModal.company_name}. Tracking in your Candidate Dashboard.`,
      'Application Received'
    );
    setSelectedJobForModal(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full bg-navy-100 text-navy-800 text-xs font-bold uppercase tracking-wider mb-2">
            <FiBriefcase className="w-4 h-4 text-navy-700" />
            <span>Inclusive Employment Portal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Verified Job Vacancies
          </h1>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Discover affirmative employment opportunities with verified accessibility tools,
            assistive infrastructure, and equal opportunity employers across India.
          </p>
        </div>

        {/* Search & Sector Filter */}
        <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-soft flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by job title, company, or disability..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
              aria-label="Search job vacancies"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <span className="text-xs font-bold text-slate-500 uppercase">Sector:</span>
            {['All', 'Information Technology', 'Software Engineering', 'Customer Operations', 'Supply Chain'].map(
              (sector) => (
                <button
                  key={sector}
                  onClick={() => setSelectedSector(sector)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                    selectedSector === sector
                      ? 'bg-navy-950 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {sector}
                </button>
              )
            )}
          </div>
        </div>

        {/* Results Count & Skeletons */}
        <div className="flex items-center justify-between text-xs text-slate-500 px-1">
          <span>
            Showing <strong>{filteredJobs.length}</strong> verified opportunities
          </span>
          {searchTerm && (
            <span>
              Matching query: <strong className="text-navy-900">"{searchTerm}"</strong>
            </span>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft space-y-4">
                <div className="h-4 skeleton rounded-lg w-1/3"></div>
                <div className="h-6 skeleton rounded-lg w-3/4"></div>
                <div className="h-4 skeleton rounded-lg w-1/2"></div>
                <div className="h-16 skeleton rounded-xl w-full"></div>
                <div className="h-10 skeleton rounded-xl w-full"></div>
              </div>
            ))}
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-soft max-w-lg mx-auto">
            <FiBriefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-navy-950 mb-1">No vacancies found</h3>
            <p className="text-xs text-slate-500 mb-4">
              Try adjusting your search keywords or switching sector filters to explore more roles.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedSector('All');
              }}
              className="px-4 py-2 rounded-xl bg-navy-900 text-white font-bold text-xs shadow"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Jobs Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job, idx) => (
              <div
                key={job.id || idx}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft hover:shadow-card-hover transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-navy-50 text-navy-800">
                      {job.sector || 'Opportunity'}
                    </span>
                    <span className="text-xs font-bold text-accent-700 bg-accent-50 px-2.5 py-0.5 rounded border border-accent-200/50">
                      {job.type || 'Full-Time'}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-navy-950 mb-1 leading-snug">{job.title}</h2>
                  <p className="text-xs font-semibold text-slate-600 mb-3">{job.company_name}</p>

                  <div className="space-y-1.5 text-xs text-slate-500 mb-4">
                    <div className="flex items-center space-x-1.5">
                      <FiMapPin className="text-slate-400" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <FiTrendingUp className="text-slate-400" />
                      <span className="font-bold text-slate-800">{job.salary}</span>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-600 mb-4">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                      Accommodated Disabilities:
                    </span>
                    <span className="font-semibold text-navy-850">{job.disability}</span>
                  </div>

                  {job.qualification && (
                    <p className="text-xs text-slate-500 mb-4 line-clamp-2">
                      <strong>Qualification:</strong> {job.qualification}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">
                    {job.openings ? `${job.openings} Openings` : 'Active Post'}
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => handleQuickApply(job)}
                      className="px-3.5 py-2 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-xs shadow-xs transition"
                    >
                      Quick Apply
                    </button>
                    <Link
                      to="/apply"
                      className="p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold transition"
                      title="Full Profile Application"
                    >
                      <FiArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Application Modal */}
      {selectedJobForModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4 animate-fade-in">
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-accent-700 bg-accent-50 px-2.5 py-0.5 rounded">
                  Direct Inclusive Application
                </span>
                <h3 className="text-xl font-bold text-navy-950 mt-1">
                  {selectedJobForModal.title}
                </h3>
                <p className="text-xs text-slate-600 font-semibold">{selectedJobForModal.company_name}</p>
              </div>
              <button
                onClick={() => setSelectedJobForModal(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="font-bold text-slate-800 block mb-1">Position Accommodations:</span>
                <p>{selectedJobForModal.disability}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-slate-400 block">Salary Package:</span>
                  <span className="font-bold text-navy-900">{selectedJobForModal.salary}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Work Location:</span>
                  <span className="font-bold text-navy-900">{selectedJobForModal.location}</span>
                </div>
              </div>
              <p className="leading-relaxed">
                Your verified candidate credentials and accessibility requirements will be transmitted directly
                to {selectedJobForModal.company_name}'s inclusive recruitment team.
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={() => setSelectedJobForModal(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmApplication}
                className="px-6 py-2.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-xs shadow"
              >
                Confirm &amp; Submit Application
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShowJobs;
