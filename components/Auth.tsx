import React, { useState } from 'react';
import { GlassCard } from './GlassCard';
import { UserProfile } from '../types';

interface AuthProps {
  onLogin: (user: UserProfile) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDemoLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
        onLogin({
          uid: 'demo-user-123',
          email: email || 'demo@glassflow.app',
          displayName: email.split('@')[0] || 'Demo User',
          photoURL: null
        });
        setLoading(false);
    }, 1500);
  };

  const handleGoogleMock = () => {
      setLoading(true);
      setTimeout(() => {
        onLogin({
            uid: 'google-user-456',
            email: 'google.user@gmail.com',
            displayName: 'Google User',
            photoURL: null
        });
        setLoading(false);
      }, 1000);
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-600/30 blur-[100px] animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-blue-600/30 blur-[100px] animate-pulse-slow delay-1000" />
      
      <GlassCard className="w-full max-w-md p-8 z-10 mx-4">
        <div className="text-center mb-8">
           <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30 animate-float">
               <div className="w-8 h-8 border-2 border-white rounded-lg rotate-45" />
           </div>
           <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">GlassFlow</h1>
           <p className="text-white/40">Enter the neural archive.</p>
        </div>

        <form onSubmit={handleDemoLogin} className="space-y-4">
            <div>
                <label className="block text-xs uppercase tracking-wider text-white/40 mb-2 pl-1">Identity</label>
                <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="user@glassflow.app"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/20 focus:outline-none focus:bg-white/10 focus:border-blue-400/50 transition-all"
                />
            </div>
            <div>
                <label className="block text-xs uppercase tracking-wider text-white/40 mb-2 pl-1">Passkey</label>
                <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/20 focus:outline-none focus:bg-white/10 focus:border-blue-400/50 transition-all"
                />
            </div>

            <button 
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white font-semibold shadow-lg shadow-blue-500/25 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:scale-100"
            >
                {loading ? 'Authenticating...' : (isRegister ? 'Initialize Account' : 'Access Archive')}
            </button>
        </form>

        <div className="my-6 flex items-center gap-4">
            <div className="h-px bg-white/10 flex-1" />
            <span className="text-xs text-white/30 uppercase">Or connect via</span>
            <div className="h-px bg-white/10 flex-1" />
        </div>

        <button 
            onClick={handleGoogleMock}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium transition-all flex items-center justify-center gap-2 group"
        >
            <svg className="w-5 h-5 grayscale group-hover:grayscale-0 transition-all" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Google
        </button>

        <p className="mt-6 text-center text-xs text-white/40">
            {isRegister ? "Already valid?" : "New to the system?"} 
            <button onClick={() => setIsRegister(!isRegister)} className="ml-1 text-blue-400 hover:text-blue-300 underline">
                {isRegister ? "Login" : "Register ID"}
            </button>
        </p>
      </GlassCard>
    </div>
  );
};