import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './components/ThemeProvider';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Landing } from './pages/Landing';
import { LoginPage } from './pages/LoginPage';
import { RoleSelection } from './pages/RoleSelection';
import { NgoDashboard } from './pages/NgoDashboard';
import { VolunteerDashboard } from './pages/VolunteerDashboard';
import { AboutUs } from './pages/AboutUs';
import { HowItWorks } from './pages/HowItWorks';
import { Contact } from './pages/Contact';
import { DonatePage } from './pages/DonatePage';
import { Settings } from './pages/Settings';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsOfService } from './pages/TermsOfService';
import OurMission from './pages/OurMission';
import { Chatbot } from './components/Chatbot';
import { Toaster } from 'sonner';

export default function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="impact-connect-theme">
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-background text-foreground flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/how-it-works" element={<HowItWorks />} />
                <Route path="/our-mission" element={<OurMission />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/donate" element={<DonatePage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-of-service" element={<TermsOfService />} />
                <Route 
                  path="/settings" 
                  element={
                    <ProtectedRoute allowedRoles={['pending', 'ngo', 'volunteer']}>
                      <Settings />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/role-selection" 
                  element={
                    <ProtectedRoute allowedRoles={['pending']}>
                      <RoleSelection />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/ngo-dashboard" 
                  element={
                    <ProtectedRoute allowedRoles={['ngo']}>
                      <NgoDashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/volunteer-dashboard" 
                  element={
                    <ProtectedRoute allowedRoles={['volunteer']}>
                      <VolunteerDashboard />
                    </ProtectedRoute>
                  } 
                />
              </Routes>
            </main>
            <Chatbot />
          </div>
          <Toaster position="top-center" richColors />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
