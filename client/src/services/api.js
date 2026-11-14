import axios from 'axios';

// Detect API base URL: check environment variable, default to local backend or fallback
export const API_BASE_URL =
  process.env.REACT_APP_API_URL ||
  (window.location.hostname === 'localhost'
    ? (window.location.port === '3000' ? 'http://localhost:5050' : window.location.origin)
    : 'https://reachout-sql-server.herokuapp.com');

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 6000,
});

// Request interceptor to attach authentication token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['token'] = token;
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Fallback sample data to ensure the platform displays verified content even if database is unseeded
export const INITIAL_SCHEMES = [
  {
    id: 1,
    scheme_name: 'ADIP Scheme (Assistance to Disabled Persons)',
    scheme_description:
      'Provides grants for purchase/fitting of sophisticated aids and assistive appliances to promote physical, social, and psychological rehabilitation.',
    authority_name: 'Ministry of Social Justice & Empowerment',
    scheme_type: 'Assistive Equipment Grant',
    eligibility: 'Persons with 40% or more disability having monthly family income up to ₹30,000.',
    deadline: 'Ongoing Scheme 2026',
    benefit_amount: 'Up to 100% Aid Subsidy',
    disability_type: 'All Disabilities',
  },
  {
    id: 2,
    scheme_name: 'National Divyangjan Fellowship (NDF)',
    scheme_description:
      'Financial support and stipends for students with disabilities to pursue advanced degrees, skill certification, and higher education.',
    authority_name: 'Department of Empowerment of Persons with Disabilities',
    scheme_type: 'Educational Fellowship',
    eligibility: 'Specially abled students pursuing M.Phil/Ph.D or professional courses in recognized institutions.',
    deadline: 'Rolling Applications',
    benefit_amount: '₹31,000 / month + Contingency',
    disability_type: 'Multiple Disabilities',
  },
  {
    id: 3,
    scheme_name: 'SIPDA - Scheme for Implementation of RPwD Act',
    scheme_description:
      'Incentives for accessible workplace adaptations, barrier-free infrastructure creation, and skill training workshops.',
    authority_name: 'Govt. of India / Social Welfare',
    scheme_type: 'Employment & Accessibility',
    eligibility: 'Public and private enterprises hiring eligible candidates with benchmark disabilities.',
    deadline: 'Annual Assessment',
    benefit_amount: 'Infrastructure Grant & Tax Rebates',
    disability_type: 'Locomotor, Visual, Hearing',
  },
  {
    id: 4,
    scheme_name: 'Divyangjan Swavalamban Yojana',
    scheme_description:
      'Concessional credit schemes to promote self-employment, entrepreneurial ventures, and micro-enterprises for persons with disabilities.',
    authority_name: 'National Handicapped Finance & Dev. Corp. (NHFDC)',
    scheme_type: 'Business Loan & Subsidy',
    eligibility: 'Indian citizens aged 18-60 with min 40% disability and viable project proposal.',
    deadline: 'Open year-round',
    benefit_amount: 'Low Interest Loans up to ₹50 Lakhs',
    disability_type: 'All Benchmark Disabilities',
  },
];

export const INITIAL_JOBS = [
  {
    id: 1,
    title: 'Accessibility Quality Analyst (A11y QA)',
    company_name: 'TechnoGlobal Solutions',
    location: 'Bangalore / Remote',
    salary: '₹7.5 LPA - ₹10.5 LPA',
    description:
      'Perform screen-reader testing (NVDA/JAWS), keyboard navigability audits, and WCAG 2.1 compliance validation on web applications.',
    sector: 'Information Technology',
    disability: 'Visual Impairment / Low Vision / Locomotor',
    qualification: 'Graduation in CS/IT or relevant accessibility testing certification',
    type: 'Full-Time Remote',
    openings: 4,
  },
  {
    id: 2,
    title: 'Customer Support Representative (Digital Chat)',
    company_name: 'Apex Infratech Pvt Ltd',
    location: 'Mumbai / Hybrid',
    salary: '₹4.2 LPA - ₹6.0 LPA',
    description:
      'Provide chat and email support for enterprise SaaS clients. Fully accessible workstations and flexible hybrid work schedules.',
    sector: 'Customer Operations',
    disability: 'Hearing Impairment / Speech Impairment / Locomotor',
    qualification: 'Higher Secondary / Diploma / Any Graduate',
    type: 'Full-Time Hybrid',
    openings: 8,
  },
  {
    id: 3,
    title: 'Junior Frontend Developer (React / UI)',
    company_name: 'Bharat Inclusive Labs',
    location: 'Hyderabad / Remote',
    salary: '₹6.0 LPA - ₹8.5 LPA',
    description:
      'Develop accessible responsive web interfaces complying with WAI-ARIA standards. Ergonomic assistive tooling provided.',
    sector: 'Software Engineering',
    disability: 'Locomotor / Low Vision / Mild Cerebral Palsy',
    qualification: 'B.Tech / BCA / Web Development Bootcamp Certification',
    type: 'Full-Time Remote',
    openings: 3,
  },
  {
    id: 4,
    title: 'Data Operations & Catalog Specialist',
    company_name: 'OmniRetail Logistics',
    location: 'Delhi NCR / On-Site with Transit Support',
    salary: '₹3.8 LPA - ₹5.2 LPA',
    description:
      'Manage inventory documentation, vendor records, and catalog data verification. Barrier-free campus with wheelchair accessible transport.',
    sector: 'Supply Chain & E-Commerce',
    disability: 'Locomotor Disability / Hearing Impairment',
    qualification: 'Any Graduate / Basic Excel proficiency',
    type: 'Full-Time On-Site',
    openings: 12,
  },
  {
    id: 5,
    title: 'Human Resources Diversity & Inclusion Coordinator',
    company_name: 'Starlight Financial Corp',
    location: 'Pune / Hybrid',
    salary: '₹8.0 LPA - ₹12.0 LPA',
    description:
      'Coordinate diversity recruitment drives, candidate accommodation requests, and sensitization workshops for corporate teams.',
    sector: 'Human Resources',
    disability: 'All Benchmark Disabilities',
    qualification: 'MBA / Post-Graduation in HR or Psychology',
    type: 'Full-Time Hybrid',
    openings: 2,
  },
];

export const INITIAL_STATS = {
  candidates: '14,800+',
  companies: '520+',
  opportunities: '1,250+',
  successfulPlacements: '8,900+',
};

export default api;
