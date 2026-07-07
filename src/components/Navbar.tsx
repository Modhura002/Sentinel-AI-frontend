import React, { useState, useEffect } from 'react';
import { Shield } from 'lucide-react';


interface NavbarProps {
  onOpenAuth: (view: 'login' | 'signup') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuth }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? 'w-[95%] md:w-[1050px] shadow-card-hover'
          : 'w-full md:w-[1100px]'
      }`}
    >
      <div 
        className={`flex items-center justify-between px-8 py-4 rounded-full transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/5 backdrop-blur-md border border-white/10' 
            : 'bg-transparent border border-transparent'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 text-white font-extrabold text-3xl tracking-tight cursor-pointer flex-shrink-0">
          <Shield className="text-brand w-8 h-8 flex-shrink-0" />
          <span className="whitespace-nowrap">Sentinel <span className="text-brand">AI</span></span>
        </div>

        {/* Links (Desktop) */}
        <div className="hidden md:flex items-center gap-10 text-gray-200 text-lg font-semibold">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="relative group hover:text-white transition-colors duration-300 whitespace-nowrap"
            >
              {link.name}
              {/* Hover Underline */}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-brand/80 transition-all duration-300 group-hover:w-full group-hover:shadow-glow-subtle rounded-full" />
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <button 
            onClick={() => onOpenAuth('login')}
            className="px-5 py-2 text-lg font-medium text-gray-300 border border-white/10 rounded-full hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-300"
          >
            Sign In
          </button>
          <button 
            onClick={() => onOpenAuth('signup')}
            className="btn-primary text-lg px-6 py-2 shadow-[0_0_20px_rgba(255,87,34,0.3)] hover:shadow-[0_0_30px_rgba(255,87,34,0.6)]"
          >
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};
