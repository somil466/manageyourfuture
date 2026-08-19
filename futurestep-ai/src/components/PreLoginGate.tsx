import React, { useState } from 'react';
import { 
  Compass, 
  Sparkles, 
  User, 
  Mail, 
  ArrowRight, 
  ShieldCheck, 
  GraduationCap, 
  Flame, 
  Award,
  Lock,
  Volume2
} from 'lucide-react';
import { motion } from 'motion/react';
import { play7SecondWelcomeSong } from '../utils/welcomeAudio';

export interface UserProfile {
  name: string;
  email: string;
  joinedAt: string;
}

interface PreLoginGateProps {
  onLoginComplete: (user: UserProfile) => void;
}

export const PreLoginGate: React.FC<PreLoginGateProps> = ({ onLoginComplete }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please provide both your name and email to proceed.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    const user: UserProfile = {
      name: name.trim(),
      email: email.trim(),
      joinedAt: new Date().toISOString()
    };

    localStorage.setItem('passionpath_user_profile', JSON.stringify(user));

    // Play the 7-second Welcome Song fanfare on user enter
    try {
      play7SecondWelcomeSong();
    } catch (err) {
      console.warn('Welcome song error:', err);
    }

    setTimeout(() => {
      onLoginComplete(user);
    }, 450);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/90 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6">
      
      {/* Background Aurora Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none animate-pulse" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-lg glass-panel rounded-3xl border border-slate-700/40 p-6 sm:p-8 shadow-[0_25px_80px_rgba(0,0,0,0.8)] text-slate-100 overflow-hidden"
      >
        {/* Top Header Badge */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-cyan-500 to-teal-400 p-0.5 shadow-[0_0_20px_rgba(99,102,241,0.5)]">
              <div className="w-full h-full bg-slate-950/90 rounded-[14px] flex items-center justify-center">
                <Compass className="w-5 h-5 text-cyan-300 animate-spin-slow" />
              </div>
            </div>
            <div>
              <h1 className="text-base font-extrabold text-white tracking-tight">
                PassionPath Studio
              </h1>
              <p className="text-[11px] text-cyan-300/80 font-medium">
                AI Career Architecture & Intelligence
              </p>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 flex items-center gap-1">
            <Lock className="w-3 h-3 text-indigo-400" />
            <span>Pre-Login Access</span>
          </span>
        </div>

        {/* Welcome Message */}
        <div className="mb-6 space-y-2">
          <h2 className="text-xl sm:text-2xl font-black text-white leading-snug">
            Discover Your True Path, <br className="hidden sm:inline" />
            <span className="aurora-glow-text">Map Your Educational Future.</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Enter your name & email below to unlock your personalized career blueprint, 3D interactive roadmap, and high-reasoning AI doubt mentor.
          </p>
        </div>

        {/* Synergy Badges */}
        <div className="grid grid-cols-3 gap-2 mb-6 text-center">
          <div className="p-2.5 rounded-2xl bg-slate-900/60 border border-slate-800 text-[11px]">
            <GraduationCap className="w-4 h-4 text-indigo-400 mx-auto mb-1" />
            <span className="font-bold text-slate-200 block">Education</span>
            <span className="text-[9px] text-slate-400">Accredited Base</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-slate-900/60 border border-slate-800 text-[11px]">
            <Flame className="w-4 h-4 text-amber-400 mx-auto mb-1" />
            <span className="font-bold text-slate-200 block">Passion</span>
            <span className="text-[9px] text-slate-400">Intrinsic Purpose</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-slate-900/60 border border-slate-800 text-[11px]">
            <Award className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
            <span className="font-bold text-slate-200 block">Skills</span>
            <span className="text-[9px] text-slate-400">High-Value Mastery</span>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-indigo-400" />
              <span>Full Name *</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Somil Maurya, Sarah Chen..."
              className="w-full px-4 py-3 rounded-2xl glass-input text-xs sm:text-sm placeholder:text-slate-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>Email Address *</span>
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. yourname@example.com"
              className="w-full px-4 py-3 rounded-2xl glass-input text-xs sm:text-sm placeholder:text-slate-500 focus:outline-none"
            />
          </div>

          {error && (
            <p className="text-xs text-rose-400 bg-rose-950/40 p-2.5 rounded-xl border border-rose-500/30">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-5 rounded-2xl glass-btn-primary font-bold text-xs sm:text-sm shadow-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-all cursor-pointer mt-2"
          >
            <Sparkles className="w-4 h-4 text-white" />
            <span>{isSubmitting ? 'Entering PassionPath...' : 'Enter PassionPath (7s Welcome Song)'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-slate-800 text-center flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
          <span>Plays 7-second welcome chime as you enter. Safe local storage.</span>
        </div>

      </motion.div>
    </div>
  );
};
