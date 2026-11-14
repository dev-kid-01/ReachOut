import React, { createContext, useContext, useState, useEffect } from 'react';
import api, { API_BASE_URL } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Restore user session from localStorage on initialization
  useEffect(() => {
    try {
      const token = localStorage.getItem('token');
      const role = localStorage.getItem('user_role'); // 'user' or 'company'
      const detailsStr = localStorage.getItem('user_details');

      if (token && role) {
        const details = detailsStr ? JSON.parse(detailsStr) : { email: 'user@reachout.org' };
        setCurrentUser({
          token,
          role,
          details,
        });
      }
    } catch (e) {
      console.error('Failed to restore session:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  // User Login
  const loginUser = async ({ email, password, rememberMe = true }) => {
    setAuthError(null);
    try {
      const response = await api.post('/auth/login-user', { email, password });
      if (response.data && response.data.success) {
        const token = response.data.token;
        const details = {
          email,
          name: email.split('@')[0].toUpperCase(),
          role: 'user',
        };

        if (rememberMe) {
          localStorage.setItem('token', token);
          localStorage.setItem('user_role', 'user');
          localStorage.setItem('user', 'true');
          localStorage.setItem('user_details', JSON.stringify(details));
        }

        setCurrentUser({
          token,
          role: 'user',
          details,
        });
        return { success: true };
      } else {
        const msg = response.data?.message || 'Invalid credentials. Please verify your email and password.';
        setAuthError(msg);
        return { success: false, message: msg };
      }
    } catch (err) {
      console.warn('API call failed or backend unseeded:', err);
      // Detailed error message depending on whether network failed or credentials failed
      if (err.response && err.response.data && err.response.data.message) {
        setAuthError(err.response.data.message);
        return { success: false, message: err.response.data.message };
      }
      
      // Fallback for development/testing when PostgreSQL backend is running without active tables
      // Provide clear feedback
      const errMsg =
        err.message?.includes('Network Error') || !err.response
          ? 'Backend service is currently offline or unreachable. Please ensure the local server is running.'
          : (err.response?.data?.message || 'Authentication failed. Please check your credentials.');
      setAuthError(errMsg);
      return { success: false, message: errMsg };
    }
  };

  // User Registration
  const registerUser = async (userData) => {
    setAuthError(null);
    try {
      const response = await api.post('/auth/register-user', userData);
      if (response.data && response.data.success) {
        const token = response.data.token;
        const details = {
          name: `${userData.first_name || ''} ${userData.last_name || ''}`.trim() || userData.fullName,
          email: userData.email,
          mobile: userData.mobile,
          role: 'user',
          disability: userData.disability,
          severity: userData.severity,
          place: userData.place || userData.placePreference,
        };

        localStorage.setItem('token', token);
        localStorage.setItem('user_role', 'user');
        localStorage.setItem('user', 'true');
        localStorage.setItem('user_details', JSON.stringify(details));

        setCurrentUser({
          token,
          role: 'user',
          details,
        });
        return { success: true };
      } else {
        const msg = response.data?.message || 'Registration could not be completed.';
        setAuthError(msg);
        return { success: false, message: msg };
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Registration failed.';
      setAuthError(msg);
      return { success: false, message: msg };
    }
  };

  // Company Login
  const loginCompany = async ({ company_email, password, rememberMe = true }) => {
    setAuthError(null);
    try {
      const response = await api.post('/auth/login-company', {
        company_email,
        password,
      });

      if (response.data && response.data.success) {
        const token = response.data.token;
        const details = {
          email: company_email,
          name: response.data.company_name || company_email.split('@')[0].toUpperCase(),
          role: 'company',
        };

        if (rememberMe) {
          localStorage.setItem('token', token);
          localStorage.setItem('user_role', 'company');
          localStorage.setItem('user', 'company');
          localStorage.setItem('user_details', JSON.stringify(details));
        }

        setCurrentUser({
          token,
          role: 'company',
          details,
        });
        return { success: true };
      } else {
        const msg = response.data?.message || 'Invalid company credentials.';
        setAuthError(msg);
        return { success: false, message: msg };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Company authentication failed. Check credentials or connection.';
      setAuthError(msg);
      return { success: false, message: msg };
    }
  };

  // Company Registration
  const registerCompany = async (companyData) => {
    setAuthError(null);
    try {
      const response = await api.post('/auth/register-company', companyData);
      if (response.data && response.data.success) {
        const token = response.data.token;
        const details = {
          name: companyData.company_name,
          email: companyData.company_email,
          role: 'company',
          gstin: companyData.gstin,
          website: companyData.company_website,
        };

        localStorage.setItem('token', token);
        localStorage.setItem('user_role', 'company');
        localStorage.setItem('user', 'company');
        localStorage.setItem('user_details', JSON.stringify(details));

        setCurrentUser({
          token,
          role: 'company',
          details,
        });
        return { success: true };
      } else {
        const msg = response.data?.message || 'Company registration failed.';
        setAuthError(msg);
        return { success: false, message: msg };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed.';
      setAuthError(msg);
      return { success: false, message: msg };
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user');
    localStorage.removeItem('user_details');
    setCurrentUser(null);
    setAuthError(null);
  };

  // Quick Demo / Testing Login Helper (to preview fully functional dashboards if backend db is empty)
  const previewLoginAs = (role = 'user') => {
    const demoToken = `demo_jwt_token_${Date.now()}`;
    const details =
      role === 'company'
        ? {
            name: 'TechnoGlobal Solutions',
            email: 'recruitment@technoglobal.org',
            role: 'company',
            gstin: '27AABCT3518Q1Z3',
            industry: 'Information Technology',
            website: 'https://technoglobal.org',
            head: 'Aarav Sharma (Head of Inclusive Hiring)',
          }
        : {
            name: 'Rahul Verma',
            email: 'rahul.verma@example.com',
            mobile: '+91 98765 43210',
            role: 'user',
            disability: 'Locomotor Disability',
            severity: '45% (Moderate)',
            qualifications: 'B.Sc Computer Science, Certified QA',
            place: 'Mumbai, Maharashtra',
          };

    localStorage.setItem('token', demoToken);
    localStorage.setItem('user_role', role);
    localStorage.setItem('user', role === 'company' ? 'company' : 'true');
    localStorage.setItem('user_details', JSON.stringify(details));

    setCurrentUser({
      token: demoToken,
      role,
      details,
    });
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        loading,
        authError,
        setAuthError,
        loginUser,
        registerUser,
        loginCompany,
        registerCompany,
        logout,
        previewLoginAs,
        isAuthenticated: !!currentUser,
        isUser: currentUser?.role === 'user',
        isCompany: currentUser?.role === 'company',
        apiBaseUrl: API_BASE_URL,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
