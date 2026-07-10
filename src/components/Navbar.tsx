import React, { useState, useEffect } from 'react';
import { Shield, Menu, X } from 'lucide-react';
import { PremiumButton } from './ui/PremiumButton';

interface NavbarProps {
  onOpenAuth: (view: 'login' | 'signup') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuth }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Platform', href: '#platform' },
    { name: 'Architecture', href: '#architecture' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isScrolled ? 'py-3' : 'py-8'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] relative ${
            isScrolled
              ? 'px-6 py-3 rounded-full bg-[#050505]/60 backdrop-blur-[50px] border border-white/[0.08] shadow-[0_30px_60px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.1)] w-full max-w-5xl'
              : 'px-6 lg:px-10 py-5 rounded-[2rem] bg-transparent border border-transparent w-full max-w-[90rem]'
          }`}
        >
          {/* Logo */}
          <div className="flex items-center gap-3 text-white font-extrabold tracking-tight cursor-pointer flex-shrink-0 transition-all duration-700">
            <Shield className={`text-[#FF6B35] drop-shadow-[0_0_20px_rgba(255,107,53,0.5)] transition-all duration-700 ${isScrolled ? 'w-6 h-6' : 'w-7 h-7 lg:w-9 lg:h-9'}`} />
            <span className={`${isScrolled ? 'text-xl' : 'text-xl lg:text-2xl xl:text-3xl'}`}>Sentinel <span className="text-white/40 font-semibold">AI</span></span>
          </div>

          {/* Links (Desktop) */}
          <div className={`hidden lg:flex items-center text-white/80 font-semibold tracking-wide transition-all duration-700 ${isScrolled ? 'gap-10 text-lg' : 'gap-16 text-xl'}`}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] transition-all duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-[#FF6B35] transition-all duration-300 group-hover:w-full group-hover:shadow-[0_0_12px_rgba(255,107,53,0.8)]" />
              </a>
            ))}
          </div>

          {/* Actions (Desktop) */}
          <div className={`hidden lg:flex items-center flex-shrink-0 transition-all duration-700 ${isScrolled ? 'gap-6' : 'gap-10'}`}>
            <button
              onClick={() => onOpenAuth('login')}
              className={`font-semibold text-white/80 hover:text-white transition-colors ${isScrolled ? 'text-lg' : 'text-xl'}`}
            >
              Sign In
            </button>
            <PremiumButton onClick={() => onOpenAuth('signup')} className={isScrolled ? 'px-6 py-2 text-base' : 'px-10 py-3 text-lg'}>
              Request Access
            </PremiumButton>
          </div>

          {/* Hamburger Menu Toggle (Mobile) */}
          <button 
            className="lg:hidden text-white p-2 z-50 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`lg:hidden absolute top-[calc(100%+1rem)] left-6 right-6 bg-[#050505]/95 backdrop-blur-[50px] border border-white/[0.08] rounded-2xl shadow-2xl transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-[500px] opacity-100 py-6' : 'max-h-0 opacity-0 py-0 border-transparent'
        }`}>
          <div className="flex flex-col gap-6 px-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white/80 hover:text-white text-lg font-semibold"
              >
                {link.name}
              </a>
            ))}
            <hr className="border-white/10" />
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenAuth('login');
              }}
              className="text-left font-semibold text-white/80 hover:text-white text-lg"
            >
              Sign In
            </button>
            <PremiumButton 
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenAuth('signup');
              }} 
              className="w-full justify-center px-6 py-3 text-base"
            >
              Request Access
            </PremiumButton>
          </div>
        </div>
      </div>
    </nav>
  );
};
