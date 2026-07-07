import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Shield, LogOut } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Topbar */}
      <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-card/50 backdrop-blur-md">
        <div className="flex items-center gap-2 text-white font-bold tracking-tight">
          <Shield className="text-brand w-5 h-5" />
          <span>Sentinel <span className="text-brand">AI</span></span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-textSecondary">Welcome, {user?.name}</span>
          <button 
            onClick={handleLogout}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors text-textSecondary hover:text-white"
            title="Log Out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Investigator Dashboard</h1>
          <p className="text-textSecondary">Overview of system risk and active cases.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="glass-card p-6 h-64 border-brand/20 shadow-glow-subtle flex flex-col justify-center items-center text-center">
              <h2 className="text-xl font-semibold mb-2">Protected Route</h2>
              <p className="text-textSecondary text-sm mb-4">You have successfully authenticated via the mock auth service.</p>
              <div className="px-4 py-2 bg-brand/10 text-brand rounded-lg font-mono text-xs border border-brand/20">
                User: {user?.email}
              </div>
           </div>
           
           <div className="glass-card p-6 h-64 md:col-span-2 flex items-center justify-center border-dashed border-white/20 bg-transparent shadow-none">
              <p className="text-textSecondary">Additional dashboard widgets will appear here when connected to the FastAPI backend.</p>
           </div>
        </div>
      </main>
    </div>
  );
};
