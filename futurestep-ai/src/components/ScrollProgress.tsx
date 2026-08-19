import React, { useEffect, useState } from 'react';
import { ChevronDown, Layers3, Sparkles } from 'lucide-react';

export const ScrollProgress: React.FC = () => {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [showScrollHint, setShowScrollHint] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollPercent(Math.min(100, Math.max(0, currentProgress)));
      }

      if (window.scrollY > 120) {
        setShowScrollHint(false);
      } else {
        setShowScrollHint(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollDown = () => {
    window.scrollBy({ top: 560, behavior: 'smooth' });
  };

  return (
    <>
      {/* 1. Luminous 3D Aurora Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-slate-950/60 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-amber-300 transition-all duration-100 ease-out"
          style={{
            width: `${scrollPercent}%`,
            boxShadow: '0 0 14px 2px rgba(6, 182, 212, 0.8), 0 0 24px rgba(99, 102, 241, 0.5)',
          }}
        />
      </div>

      {/* 2. Floating 3D Animated Scroll-Down Controller */}
      {showScrollHint && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-auto transition-all duration-300">
          <button
            onClick={handleScrollDown}
            className="flex items-center gap-2.5 px-4 py-2 rounded-2xl glass-panel border border-cyan-500/40 text-cyan-200 text-xs font-bold hover:border-cyan-300 hover:text-white transition-all shadow-[0_8px_32px_rgba(0,0,0,0.6)] group hover:scale-105 cursor-pointer backdrop-blur-2xl"
          >
            <div className="w-5 h-5 rounded-lg bg-indigo-500/30 flex items-center justify-center border border-indigo-400/40 group-hover:bg-cyan-500/30">
              <Layers3 className="w-3.5 h-3.5 text-cyan-300 group-hover:rotate-45 transition-transform duration-300" />
            </div>
            <span className="text-xs text-slate-200 group-hover:text-cyan-200">
              Scroll Down to Explore Career Dimensions
            </span>
            <div className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-400/40 group-hover:bg-cyan-500/40">
              <ChevronDown className="w-3.5 h-3.5 text-cyan-300 animate-bounce" />
            </div>
          </button>
        </div>
      )}
    </>
  );
};
