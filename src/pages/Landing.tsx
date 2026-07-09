import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { FraudDetection } from '../components/FraudDetection';
import { Explainability } from '../components/Explainability';
import { EnterpriseIntelligence } from '../components/EnterpriseIntelligence';
import { PlatformArchitecture } from '../components/PlatformArchitecture';
import { Pricing } from '../components/Pricing';
import { FAQ } from '../components/FAQ';
import { Footer } from '../components/Footer';
import { AuthModal } from '../components/AuthModal';

export const Landing: React.FC = () => {
  const [authModal, setAuthModal] = useState<{ isOpen: boolean, view: 'login' | 'signup' }>({
    isOpen: false,
    view: 'login'
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#FF6B35] selection:text-white overflow-x-hidden font-sans relative">
      
      {/* Global Noise Texture for Cinematic Depth */}
      <div className="noise-overlay" />

      <Navbar onOpenAuth={(view) => setAuthModal({ isOpen: true, view })} />
      
      {/* 
        Single Storytelling Container 
        Typography dictates vertical rhythm via consistent padding (py-32 to py-48).
        Artwork is absolutely positioned behind the text, breaking grids naturally.
      */}
      <div className="relative z-10 flex flex-col w-full">
        <Hero />
        <FraudDetection />
        <Explainability />
        <EnterpriseIntelligence />
        <PlatformArchitecture />
        
        {/* Seamless Transition to Pricing */}
        <div className="relative z-30 bg-[#050505]">
          <Pricing />
        </div>
        <div className="bg-[#050505] relative z-30">
          <FAQ />
        </div>
        <div className="bg-[#050505] relative z-30">
          <Footer />
        </div>
      </div>

      <AuthModal
        isOpen={authModal.isOpen}
        initialView={authModal.view}
        onClose={() => setAuthModal({ ...authModal, isOpen: false })}
      />
    </div>
  );
};
