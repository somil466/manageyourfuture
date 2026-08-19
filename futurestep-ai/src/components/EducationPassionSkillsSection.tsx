import React, { useState } from 'react';
import { 
  GraduationCap, 
  Flame, 
  Award, 
  Sparkles, 
  Compass, 
  BookOpen, 
  Target, 
  TrendingUp, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  Lightbulb,
  HeartHandshake,
  Layers,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type PillarKey = 'education' | 'passions' | 'skills' | 'synergy';

export const EducationPassionSkillsSection: React.FC<{
  onExplorePassionClick?: () => void;
}> = ({ onExplorePassionClick }) => {
  const [activePillar, setActivePillar] = useState<PillarKey>('synergy');

  const pillars = [
    {
      id: 'synergy' as PillarKey,
      title: 'The Triad of Mastery',
      icon: Compass,
      color: 'from-indigo-500 via-cyan-400 to-teal-400',
      badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
      summary: 'When Education, Passion, and Skills align, an ordinary student transforms into an unstoppable, high-impact specialist.'
    },
    {
      id: 'education' as PillarKey,
      title: '1. Education (The Foundation)',
      icon: GraduationCap,
      color: 'from-indigo-600 to-blue-500',
      badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      summary: 'Formal credentials, regulatory compliance (INC, NMC, State Councils), and structured scientific rigor establish your legal authority and institutional trust.'
    },
    {
      id: 'passions' as PillarKey,
      title: '2. Passion (The Intrinsic Engine)',
      icon: Flame,
      color: 'from-amber-500 to-rose-500',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
      summary: 'Authentic passion sustains mental stamina through 12-hour hospital shifts, rigorous entrance exams, and steep technical learning curves.'
    },
    {
      id: 'skills' as PillarKey,
      title: '3. Skills (The Market Currency)',
      icon: Award,
      color: 'from-teal-500 to-emerald-400',
      badgeColor: 'bg-teal-500/20 text-teal-300 border-teal-500/30',
      summary: 'Translates knowledge into flawless clinical execution, rapid emergency triage, communication precision, and high-income leverage.'
    }
  ];

  return (
    <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-slate-700/40 shadow-[0_20px_60px_rgba(0,0,0,0.6)] space-y-8 relative overflow-hidden">
      
      {/* Subtle Aurora Ambient glow in background */}
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 flex items-center gap-1.5 shadow-[0_0_12px_rgba(99,102,241,0.3)]">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              <span>Foundational Philosophy of Career Excellence</span>
            </span>
          </div>
          <h2 className="text-xl sm:text-3xl font-black text-white tracking-tight">
            The Power of <span className="aurora-glow-text">Education, Passion & Skills</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mt-1.5 leading-relaxed">
            Success is neither purely academic nor purely accidental. It is engineered when formal knowledge, deep internal purpose, and daily deliberate practice intersect.
          </p>
        </div>

        {onExplorePassionClick && (
          <button
            onClick={onExplorePassionClick}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl glass-btn-primary text-xs font-bold shrink-0 shadow-lg cursor-pointer hover:scale-105 transition-all"
          >
            <span>Generate Your Custom Blueprint</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 4 Interactive Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          const isActive = activePillar === pillar.id;

          return (
            <button
              key={pillar.id}
              onClick={() => setActivePillar(pillar.id)}
              className={`text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                isActive
                  ? 'glass-card bg-slate-900/90 border-cyan-400/60 shadow-[0_0_25px_rgba(6,182,212,0.25)] transform -translate-y-1'
                  : 'glass-card border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${pillar.color} flex items-center justify-center text-white shadow-md`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  {isActive && (
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4] animate-ping" />
                  )}
                </div>
                <h3 className="text-sm font-bold text-white mb-1.5">
                  {pillar.title}
                </h3>
                <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-3">
                  {pillar.summary}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-bold">
                <span className={isActive ? 'text-cyan-300' : 'text-slate-400'}>
                  {isActive ? 'Active Breakdown' : 'Tap to Explore'}
                </span>
                <ArrowRight className={`w-3 h-3 transition-transform ${isActive ? 'translate-x-1 text-cyan-300' : 'text-slate-500'}`} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Deep-Dive Interactive Content Box */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-700/50 bg-slate-950/60">
        <AnimatePresence mode="wait">
          
          {/* SYNERGY BREAKDOWN */}
          {activePillar === 'synergy' && (
            <motion.div
              key="synergy-panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 space-y-2">
                  <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs">
                    <GraduationCap className="w-4 h-4 text-indigo-400" />
                    <span>Education Without Passion</span>
                  </div>
                  <h4 className="text-sm font-bold text-white">The "Academic Burnout" Trap</h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    High grades and certificates without genuine interest lead to early mid-career fatigue, apathy in critical hospital rounds, and low creative problem solving.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-amber-950/40 border border-amber-500/30 space-y-2">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-xs">
                    <Flame className="w-4 h-4 text-amber-400" />
                    <span>Passion Without Education</span>
                  </div>
                  <h4 className="text-sm font-bold text-white">The "Unlicensed Visionary" Barrier</h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Desire alone cannot bypass official licensing requirements (INC/NCLEX/UPSC). Without structured curriculum and exams, legal practice remains impossible.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-teal-950/40 border border-teal-500/30 space-y-2">
                  <div className="flex items-center gap-2 text-teal-300 font-bold text-xs">
                    <Award className="w-4 h-4 text-teal-400" />
                    <span>Passion + Education + Skills</span>
                  </div>
                  <h4 className="text-sm font-bold text-white">The "Unstoppable Specialist"</h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Backed by accredited degrees, driven by meaningful purpose, and sharpened with bedside clinical agility—commanding top salaries and global recognition.
                  </p>
                </div>
              </div>

              {/* Dynamic Synergy Formula */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-900/40 via-cyan-900/30 to-teal-900/40 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">The PassionPath Career Equation:</span>
                    <span className="text-xs text-cyan-200/80">
                      <strong>Accredited Education</strong> × <strong>Daily Skill Practice</strong> × <strong>Intrinsic Passion</strong> = <strong className="text-amber-300">Global Mastery & High ROI</strong>
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* EDUCATION DEEP DIVE */}
          {activePillar === 'education' && (
            <motion.div
              key="education-panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-wider">
                <GraduationCap className="w-4 h-4" />
                <span>Why Formal Education is Non-Negotiable in Healthcare & STEM</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                The Statutory Foundation of Trust, Accreditation & Global Licensure
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300 leading-relaxed">
                <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                  <span className="font-bold text-indigo-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                    <span>Regulatory Standing (INC / State Councils)</span>
                  </span>
                  <p>
                    A recognized 4-year B.Sc degree guarantees that your hours in Anatomy, Physiology, Pharmacology, and Ward Postings adhere strictly to national health standards.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                  <span className="font-bold text-indigo-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                    <span>International Visa & Licensure Bridge</span>
                  </span>
                  <p>
                    Global certification bodies (such as CGFNS for US NCLEX-RN and NMC UK) require verified university transcripts before approving candidate eligibility.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* PASSION DEEP DIVE */}
          {activePillar === 'passions' && (
            <motion.div
              key="passions-panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                <Flame className="w-4 h-4" />
                <span>The Unshakable Fuel for High-Pressure Vocations</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Transforming Daily Work into Deep Personal Purpose
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300 leading-relaxed">
                <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                  <span className="font-bold text-amber-300 flex items-center gap-1.5">
                    <HeartHandshake className="w-4 h-4 text-amber-400" />
                    <span>Resilience Against Compassion Fatigue</span>
                  </span>
                  <p>
                    When dealing with critical trauma patients, pediatric emergencies, or long night duties, genuine empathy and love for human service keep your emotional fortitude intact.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                  <span className="font-bold text-amber-300 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-amber-400" />
                    <span>Continuous Curiosity & Fast Growth</span>
                  </span>
                  <p>
                    Passionate students naturally read medical journals, participate in research symposiums, and master advanced pharmacology without waiting for exam mandates.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* SKILLS DEEP DIVE */}
          {activePillar === 'skills' && (
            <motion.div
              key="skills-panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-teal-400 uppercase tracking-wider">
                <Award className="w-4 h-4" />
                <span>The Bridge from Knowledge to Life-Saving Execution</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Applied Clinical, Technical & Emotional Competencies
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300 leading-relaxed">
                <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                  <span className="font-bold text-teal-300 flex items-center gap-1.5">
                    <Target className="w-4 h-4 text-teal-400" />
                    <span>Hands-On Procedural Precision</span>
                  </span>
                  <p>
                    Mastering IV cannulation, ventilator calibration, ECG artifact interpretation, and aseptic surgical dressing builds patient trust and clinical seniority.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                  <span className="font-bold text-teal-300 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-teal-400" />
                    <span>Communication & Leadership Leverage</span>
                  </span>
                  <p>
                    De-escalating tense emergency rooms, communicating clearly during doctor handovers, and managing junior staff nurses command fast-track promotions.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
};
