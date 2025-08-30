import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import HomePage from './pages/HomePage';
import StudentRegistration from './pages/StudentRegistration';
import CompanySignup from './pages/CompanySignup';
import CompanyLogin from './pages/CompanyLogin';
import CompanyRequirements from './pages/CompanyRequirements';
import CompanyDashboard from './pages/CompanyDashboard';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminCompanies from './pages/AdminCompanies';
import AdminStudents from './pages/AdminStudents';
import About from './pages/About';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import Header from './components/Header';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen flex flex-col bg-gray-50">
          <Header/>
          {/* Main content */}
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/student-registration" element={<StudentRegistration />} />
              <Route path="/company-signup" element={<CompanySignup />} />
              <Route path="/company-login" element={<CompanyLogin />} />
              <Route path="/company-requirements" element={<CompanyRequirements />} />
              <Route path="/company-dashboard" element={<CompanyDashboard />} />
              <Route path="/admin-login" element={<AdminLogin />} />
              <Route path="/admin-dashboard" element={<AdminDashboard />} />
              <Route path="/admin-companies" element={<AdminCompanies />} />
              <Route path="/admin-students" element={<AdminStudents />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>

          {/* Footer */}
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
