import React from 'react';
import { Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-xl tracking-tight mb-6">
              <Shield className="text-brand w-6 h-6" />
              <span>Sentinel <span className="text-brand">AI</span></span>
            </div>
            <p className="text-textSecondary text-sm max-w-sm">
              Join our newsletter. Ready to Experience the endless blockhain treasury?
            </p>
            <div className="mt-6 flex items-center gap-2">
              <input 
                type="email" 
                placeholder="Enter email address" 
                className="bg-card border border-white/10 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-brand/50 text-white w-64"
              />
              <button className="btn-primary py-2.5 px-6">Subscribe</button>
            </div>
          </div>
          
          <div className="flex gap-16 md:justify-end">
            <div>
              <h4 className="font-semibold mb-6">Product</h4>
              <ul className="space-y-3 text-sm text-textSecondary">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-6">Company</h4>
              <ul className="space-y-3 text-sm text-textSecondary">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 text-xs text-textSecondary">
          <p>© {new Date().getFullYear()} Sentinel AI. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
