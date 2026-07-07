import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2 } from 'lucide-react';
import { authService } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialView?: 'login' | 'signup' | 'forgot_password';
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialView = 'login' }) => {
  const [view, setView] = useState<'login' | 'signup' | 'forgot_password'>(initialView);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (isOpen) {
      setView(initialView);
      setError('');
      setSuccess('');
      setEmail('');
      setPassword('');
      setName('');
    }
  }, [isOpen, initialView]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (view === 'login') {
        const res: any = await authService.login(email, password);
        login(res.token, res.user);
        onClose();
        navigate('/dashboard');
      } else if (view === 'signup') {
        const res: any = await authService.register(email, password, name);
        login(res.token, res.user);
        onClose();
        navigate('/dashboard');
      } else if (view === 'forgot_password') {
        const res: any = await authService.requestPasswordReset(email);
        setSuccess(res.message);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-[101] p-4"
          >
            <div className="glass-card p-8 border-brand/20 shadow-glow-strong bg-[#0d0d0d] relative overflow-hidden">
               {/* Decorative background glow */}
              <div className="absolute top-[-50px] left-1/2 -translate-x-1/2 w-[200px] h-[100px] bg-brand/30 blur-[60px] pointer-events-none" />
              
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-textSecondary hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-2xl font-bold mb-2">
                {view === 'login' && 'Welcome Back'}
                {view === 'signup' && 'Create Account'}
                {view === 'forgot_password' && 'Reset Password'}
              </h2>
              <p className="text-textSecondary text-sm mb-6">
                {view === 'login' && 'Sign in to access your dashboard.'}
                {view === 'signup' && 'Start protecting your business today.'}
                {view === 'forgot_password' && 'Enter your email to receive a reset link.'}
              </p>

              {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  {error}
                </div>
              )}
              {success && (
                <div className="mb-4 p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {view === 'signup' && (
                  <div>
                    <label className="block text-sm font-medium text-textSecondary mb-1.5">Full Name</label>
                    <input 
                      type="text" 
                      required 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand transition-colors"
                      placeholder="Jane Doe"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-textSecondary mb-1.5">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand transition-colors"
                    placeholder="you@company.com"
                  />
                </div>
                {view !== 'forgot_password' && (
                  <div>
                    <label className="block text-sm font-medium text-textSecondary mb-1.5">Password</label>
                    <input 
                      type="password" 
                      required 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand transition-colors"
                      placeholder="••••••••"
                    />
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full btn-primary py-3 mt-4 flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  {view === 'login' && 'Sign In'}
                  {view === 'signup' && 'Create Account'}
                  {view === 'forgot_password' && 'Send Reset Link'}
                </button>
              </form>

              <div className="mt-6 text-center text-sm text-textSecondary">
                {view === 'login' && (
                  <>
                    Don't have an account?{' '}
                    <button onClick={() => setView('signup')} className="text-white hover:text-brand transition-colors font-medium">Sign up</button>
                    <br />
                    <button onClick={() => setView('forgot_password')} className="mt-2 text-white/50 hover:text-white transition-colors">Forgot password?</button>
                  </>
                )}
                {view === 'signup' && (
                  <>
                    Already have an account?{' '}
                    <button onClick={() => setView('login')} className="text-white hover:text-brand transition-colors font-medium">Sign in</button>
                  </>
                )}
                {view === 'forgot_password' && (
                  <button onClick={() => setView('login')} className="text-white hover:text-brand transition-colors font-medium">Back to Sign in</button>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
