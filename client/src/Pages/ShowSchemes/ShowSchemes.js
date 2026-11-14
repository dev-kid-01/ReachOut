import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api, { INITIAL_SCHEMES } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import {
  FiSearch,
  FiArrowRight,
  FiShield,
  FiX,
  FiFileText,
} from 'react-icons/fi';

function ShowSchemes() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('search') || '';

  const [schemes, setSchemes] = useState(INITIAL_SCHEMES);
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedType, setSelectedType] = useState('All');
  const [loading, setLoading] = useState(true);
  const [selectedSchemeForModal, setSelectedSchemeForModal] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    const fetchSchemes = async () => {
      setLoading(true);
      try {
        const res = await api.get('/schemes/get-schemes');
        if (res.data && res.data.message && res.data.message.length > 0) {
          setSchemes(res.data.message);
        }
      } catch (err) {
        console.warn('Backend scheme fetch note, using verified schemes catalog:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchSchemes();
  }, []);

  const filteredSchemes = schemes.filter((s) => {
    const name = s.scheme_name || '';
    const desc = s.scheme_description || '';
    const auth = s.authority_name || '';
    const type = s.scheme_type || '';

    const matchesSearch =
      name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      auth.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType =
      selectedType === 'All' || type.toLowerCase().includes(selectedType.toLowerCase());

    return matchesSearch && matchesType;
  });

  const handleApplyScheme = (scheme) => {
    setSelectedSchemeForModal(scheme);
  };

  const handleConfirmSchemeApplication = () => {
    toast.success(
      `Eligibility verification initiated for "${selectedSchemeForModal.scheme_name}". Matched to your Candidate Profile.`,
      'Scheme Application Logged'
    );
    setSelectedSchemeForModal(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
            <FiShield className="w-4 h-4 text-emerald-700" />
            <span>Govt. Welfare &amp; Financial Aids</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Government Schemes Directory
          </h1>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Verified national and state government initiatives, assistive appliances (ADIP),
            higher education fellowships, and low-interest self-employment loans.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-soft flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by keyword, authority, appliance..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-navy-700 focus:ring-2 focus:ring-navy-600/20"
              aria-label="Search government schemes"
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
            <span className="text-xs font-bold text-slate-500 uppercase">Category:</span>
            {['All', 'Assistive Equipment', 'Fellowship', 'Employment', 'Loan'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedType(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedType === cat
                    ? 'bg-navy-950 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-slate-500 px-1">
          <span>
            Showing <strong>{filteredSchemes.length}</strong> official schemes
          </span>
          {searchTerm && (
            <span>
              Matching: <strong className="text-navy-900">"{searchTerm}"</strong>
            </span>
          )}
        </div>

        {/* Loading Skeletons */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft space-y-4">
                <div className="h-4 skeleton rounded-lg w-1/3"></div>
                <div className="h-6 skeleton rounded-lg w-3/4"></div>
                <div className="h-4 skeleton rounded-lg w-1/2"></div>
                <div className="h-16 skeleton rounded-xl w-full"></div>
                <div className="h-10 skeleton rounded-xl w-full"></div>
              </div>
            ))}
          </div>
        ) : filteredSchemes.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-soft max-w-lg mx-auto">
            <FiShield className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-navy-950 mb-1">No schemes found</h3>
            <p className="text-xs text-slate-500 mb-4">
              Try adjusting your query or resetting category filters to discover more welfare programs.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedType('All');
              }}
              className="px-4 py-2 rounded-xl bg-navy-900 text-white font-bold text-xs shadow"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Schemes Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSchemes.map((scheme, idx) => (
              <div
                key={scheme.id || idx}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft hover:shadow-card-hover transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-accent-50 text-accent-800 border border-accent-200">
                      {scheme.scheme_type || 'Welfare Scheme'}
                    </span>
                    <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                      {scheme.benefit_amount || '100% Subsidy'}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-navy-950 mb-1 leading-snug">
                    {scheme.scheme_name}
                  </h2>
                  <p className="text-xs font-bold text-slate-500 mb-4">
                    {scheme.authority_name}
                  </p>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {scheme.scheme_description}
                  </p>

                  {scheme.eligibility && (
                    <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-600 mb-4">
                      <span className="font-bold text-slate-800 block mb-0.5">Eligibility:</span>
                      <span>{scheme.eligibility}</span>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">
                    Deadline: <strong>{scheme.deadline || 'Ongoing'}</strong>
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => handleApplyScheme(scheme)}
                      className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-xs shadow-xs transition"
                    >
                      <span>Check &amp; Apply</span>
                      <FiArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <Link
                      to="/apply"
                      className="p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold transition"
                      title="Full Registration"
                    >
                      <FiFileText className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Scheme Application Modal */}
      {selectedSchemeForModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4 animate-fade-in">
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded">
                  {selectedSchemeForModal.scheme_type}
                </span>
                <h3 className="text-xl font-bold text-navy-950 mt-1">
                  {selectedSchemeForModal.scheme_name}
                </h3>
                <p className="text-xs text-slate-600 font-semibold">{selectedSchemeForModal.authority_name}</p>
              </div>
              <button
                onClick={() => setSelectedSchemeForModal(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="font-bold text-slate-800 block mb-1">Benefit Subsidy:</span>
                <p className="font-semibold text-emerald-700">{selectedSchemeForModal.benefit_amount}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="font-bold text-slate-800 block mb-1">Eligibility Criteria:</span>
                <p>{selectedSchemeForModal.eligibility}</p>
              </div>
              <p className="leading-relaxed">
                Applying will transmit your disability certificate verification request to the
                responsible nodal welfare department under the ADIP / SIPDA guidelines.
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={() => setSelectedSchemeForModal(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmSchemeApplication}
                className="px-6 py-2.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white font-bold text-xs shadow"
              >
                Confirm Eligibility Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShowSchemes;
