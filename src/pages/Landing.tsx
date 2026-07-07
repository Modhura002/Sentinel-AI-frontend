import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { TrustBar } from '../components/TrustBar';
import { HowItWorks } from '../components/HowItWorks';
import { FeatureGrid } from '../components/FeatureGrid';
import { Pricing } from '../components/Pricing';
import { FAQ } from '../components/FAQ';
import { Footer } from '../components/Footer';
import { AuthModal } from '../components/AuthModal';

export const Landing: React.FC = () => {
  const [authModal, setAuthModal] = useState<{ isOpen: boolean, view: 'login' | 'signup' }>({
    isOpen: false,
    view: 'login'
  });

  return (
    <div className="min-h-screen bg-background text-textPrimary selection:bg-brand selection:text-white overflow-x-hidden">
      <Navbar onOpenAuth={(view) => setAuthModal({ isOpen: true, view })} />
      <Hero />
      <TrustBar />
      <HowItWorks />
      <FeatureGrid />
      <Pricing />
      <FAQ />
      <Footer />
      
      <AuthModal 
        isOpen={authModal.isOpen} 
        initialView={authModal.view}
        onClose={() => setAuthModal({ ...authModal, isOpen: false })} 
      />
    </div>
  );
};
