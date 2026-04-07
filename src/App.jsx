import React, { useState } from 'react';
import './App.css';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrackInternshipDashboard from './components/TrackInternshipDashboard';
import ExploreSection from './components/ExploreSection';
import FeaturesSection from './components/FeaturesSection';
import AnalyticsSection from './components/AnalyticsSection';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <AuthProvider>
      <div className="app">
        <Navbar openAuthModal={openAuthModal} />
        <HeroSection />
        <TrackInternshipDashboard />
        <ExploreSection />
        <AnalyticsSection />
        <FeaturesSection />
        <Footer />
        
        <AuthModal 
          isOpen={isAuthModalOpen} 
          onClose={closeAuthModal} 
          initialMode={authMode} 
        />
      </div>
    </AuthProvider>
  );
}

export default App;
