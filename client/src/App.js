import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import NavBar from './RoutePages/NavBar/NavBar';
import Footer from './RoutePages/Footer/Footer';
import HomePage from './Pages/HomePage/HomePage';
import LoginFormJob from './Pages/LoginForm/LoginFormJob/LoginFormJob';
import LoginFormCompany from './Pages/LoginForm/LoginFormCompany/LoginFormCompany';
import JobApplicationForm from './Pages/JobApplicationForm/JobApplicationForm';
import JobHiringForm from './Pages/JobHiringForm/JobHiringForm';
import GrevienceForm from './Pages/ContactUs/GrevienceForm';
import PopUp from './Pages/PopUp/PopUp';
import LoginFormGovernment from './Pages/LoginForm/LoginFormGovernment/LoginFormGovernment';
import GovernmentScheme from './Pages/GovernmentSchemeForm/GovernmentScheme';
import GovernmentSchemePage from './Pages/GovernmentSchemeForm/GovernmentSchemePage';
import GovernmentSchemeCard from './Pages/GovernmentSchemeForm/GovernmentSchemeCard';
import GovtHiringForm from './Pages/JobHiringForm/GovtHiring';
import ShowSchemes from './Pages/ShowSchemes/ShowSchemes';
import ShowJobs from './Pages/ShowJobs/ShowJobs';
import UserDashboard from './Pages/Dashboard/UserDashboard';
import CompanyDashboard from './Pages/Dashboard/CompanyDashboard';
import {
  ProtectedUserRoute,
  ProtectedCompanyRoute,
} from './components/ProtectedRoute';

function App() {
  return (
    <AccessibilityProvider>
      <AuthProvider>
        <ToastProvider>
          <Router>
            <div className="flex flex-col min-h-screen">
              <NavBar />
              <main className="flex-1">
                <Routes>
                  {/* Main Homepage */}
                  <Route path="/" element={<HomePage />} />

                  {/* Candidate Authentication & Application */}
                  <Route path="/userlogin" element={<LoginFormJob />} />
                  <Route path="/user/register" element={<LoginFormJob />} />
                  <Route path="/apply" element={<JobApplicationForm />} />

                  {/* Company Authentication & Hiring */}
                  <Route path="/companylogin" element={<LoginFormCompany />} />
                  <Route path="/company/register" element={<LoginFormCompany />} />
                  <Route path="/hire" element={<JobHiringForm />} />

                  {/* Dedicated Protected Dashboards */}
                  <Route
                    path="/user/dashboard"
                    element={
                      <ProtectedUserRoute>
                        <UserDashboard />
                      </ProtectedUserRoute>
                    }
                  />
                  <Route
                    path="/company/dashboard"
                    element={
                      <ProtectedCompanyRoute>
                        <CompanyDashboard />
                      </ProtectedCompanyRoute>
                    }
                  />

                  {/* Grievances & Discovery */}
                  <Route path="/grevience" element={<GrevienceForm />} />
                  <Route path="/showschemes" element={<ShowSchemes />} />
                  <Route path="/showjobs" element={<ShowJobs />} />

                  {/* Government & Authority Administration */}
                  <Route
                    path="/governmentlogin"
                    element={<LoginFormGovernment />}
                  />
                  <Route path="/govthire" element={<GovtHiringForm />} />
                  <Route
                    path="/governmentScheme"
                    element={<GovernmentScheme />}
                  />
                  <Route
                    path="/governmentSchemePage"
                    element={<GovernmentSchemePage />}
                  />
                  <Route
                    path="/governmentSchemeCard"
                    element={<GovernmentSchemeCard />}
                  />
                </Routes>
              </main>
              <PopUp />
              <Footer />
            </div>
          </Router>
        </ToastProvider>
      </AuthProvider>
    </AccessibilityProvider>
  );
}

export default App;
