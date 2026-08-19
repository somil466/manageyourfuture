import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  TrendingUp, 
  Award, 
  HelpCircle, 
  ArrowRight, 
  RotateCcw,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { CareerBlueprint } from '../types';

interface ReadinessCalculatorProps {
  currentBlueprint: CareerBlueprint;
  onOpenAgentWithTopic: (topic: string) => void;
}

export const ReadinessCalculator: React.FC<ReadinessCalculatorProps> = ({
  currentBlueprint,
  onOpenAgentWithTopic
}) => {
  const [academicScore, setAcademicScore] = useState<number>(3); // 1-5
  const [studyHoursPerDay, setStudyHoursPerDay] = useState<number>(3); // 1-5
  const [practicalStamina, setPracticalStamina] = useState<number>(4); // 1-5
  const [examConfidence, setExamConfidence] = useState<number>(3); // 1-5
  const [englishLanguageComfort, setEnglishLanguageComfort] = useState<number>(4); // 1-5

  // Calculate composite percentage
  const total = academicScore + studyHoursPerDay + practicalStamina + examConfidence + englishLanguageComfort;
  const maxPossible = 25;
  const readinessPercent = Math.round((total / maxPossible) * 100);

  const getDiagnosticVerdict = (score: number) => {
    if (score >= 85) {
      return {
        level: "Elite Readiness",
        color: "text-cyan-300",
        bg: "bg-cyan-500/20 border-cyan-400/40",
        message: "You possess high foundational aptitude, strong discipline, and clear alignment with the rigorous demands of this path."
      };
    } else if (score >= 65) {
      return {
        level: "Strong Foundation",
        color: "text-indigo-300",
        bg: "bg-indigo-500/20 border-indigo-400/40",
        message: "You have a solid base. Focusing on consistent mock exam cycles and clinical stamina will elevate you into top-tier cutoff rankings."
      };
    } else {
      return {
        level: "Growth & Preparation Needed",
        color: "text-amber-300",
        bg: "bg-amber-400/20 border-amber-400/40",
        message: "Key prerequisites require reinforcement. Start with core concept fundamentals in Phase 1 before attempting full-length competitive mocks."
      };
    }
  };

  const verdict = getDiagnosticVerdict(readinessPercent);

  const handleReset = () => {
    setAcademicScore(3);
    setStudyHoursPerDay(3);
    setPracticalStamina(3);
    setExamConfidence(3);
    setEnglishLanguageComfort(3);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      
      {/* Header */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-700/50 shadow-[0_15px_40px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-2.5 mb-2">
          <CheckCircle2 className="w-6 h-6 text-cyan-400" />
          <h2 className="text-lg sm:text-2xl font-extrabold text-white">
            Aptitude & Readiness Scorecard for {currentBlueprint.title}
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-cyan-200/80 leading-relaxed">
          Evaluate your current academic standing, study discipline, practical stamina, and exam confidence to receive a real-time readiness diagnostic.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Assessment Sliders (7 cols) */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-3xl border border-slate-700/50 shadow-lg space-y-5">
          
          {/* 1. Academic / Prerequisite Standing */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-white">
                1. 10+2 / High School Science Baseline (PCB/PCM)
              </label>
              <span className="text-xs font-extrabold text-cyan-300">
                {academicScore === 5 ? '90%+ / Distinction' : academicScore === 4 ? '75% - 89%' : academicScore === 3 ? '60% - 74%' : academicScore === 2 ? '50% - 59%' : '< 50%'}
              </span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="5" 
              value={academicScore} 
              onChange={(e) => setAcademicScore(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <p className="text-[11px] text-slate-400 mt-1">Foundation in Physics, Chemistry, Biology & English</p>
          </div>

          {/* 2. Daily Study Discipline */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-white">
                2. Daily Dedicated Self-Study Commitment
              </label>
              <span className="text-xs font-extrabold text-cyan-300">
                {studyHoursPerDay === 5 ? '6+ Hours / Day' : studyHoursPerDay === 4 ? '4-6 Hours / Day' : studyHoursPerDay === 3 ? '2-4 Hours / Day' : studyHoursPerDay === 2 ? '1-2 Hours / Day' : '< 1 Hour'}
              </span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="5" 
              value={studyHoursPerDay} 
              onChange={(e) => setStudyHoursPerDay(Number(e.target.value))}
              className="w-full accent-indigo-400 cursor-pointer"
            />
            <p className="text-[11px] text-slate-400 mt-1">Consistency in solving MCQ question banks & revision notes</p>
          </div>

          {/* 3. Practical / Hospital Shift Stamina */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-white">
                3. Physical & Practical Clinical Stamina
              </label>
              <span className="text-xs font-extrabold text-cyan-300">
                {practicalStamina === 5 ? 'Exceptional (Can stand 8-10h)' : practicalStamina === 4 ? 'High (6-8h active standing)' : practicalStamina === 3 ? 'Moderate (4-6h active)' : practicalStamina === 2 ? 'Low stamina' : 'Need physical conditioning'}
              </span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="5" 
              value={practicalStamina} 
              onChange={(e) => setPracticalStamina(Number(e.target.value))}
              className="w-full accent-teal-400 cursor-pointer"
            />
            <p className="text-[11px] text-slate-400 mt-1">Capacity to handle ward rotations, patient mobility, and shift hours</p>
          </div>

          {/* 4. Competitive Exam Confidence */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-white">
                4. Entrance & Licensure Exam Preparedness
              </label>
              <span className="text-xs font-extrabold text-cyan-300">
                {examConfidence === 5 ? 'Ready for NEET/AIIMS/NCLEX' : examConfidence === 4 ? 'Confident in Core Topics' : examConfidence === 3 ? 'Midway in Syllabus' : examConfidence === 2 ? 'Just Starting Syllabus' : 'Uncertain of Pattern'}
              </span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="5" 
              value={examConfidence} 
              onChange={(e) => setExamConfidence(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <p className="text-[11px] text-slate-400 mt-1">Comfort with negative marking schemes and speed tests</p>
          </div>

          {/* 5. English & Communication Fluency */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-white">
                5. Medical Terminology & English Language Comfort
              </label>
              <span className="text-xs font-extrabold text-cyan-300">
                {englishLanguageComfort === 5 ? 'Fluent / IELTS Ready' : englishLanguageComfort === 4 ? 'Comfortable with textbooks' : englishLanguageComfort === 3 ? 'Moderate' : englishLanguageComfort === 2 ? 'Need vocabulary support' : 'Beginner'}
              </span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="5" 
              value={englishLanguageComfort} 
              onChange={(e) => setEnglishLanguageComfort(Number(e.target.value))}
              className="w-full accent-indigo-400 cursor-pointer"
            />
            <p className="text-[11px] text-slate-400 mt-1">Crucial for international hospital charters and pharmacology notes</p>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleReset}
              className="text-xs text-slate-400 hover:text-cyan-300 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Assessment</span>
            </button>
          </div>

        </div>

        {/* Right Side: Score Card & Diagnostic (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="glass-panel p-6 rounded-3xl border border-slate-700/50 shadow-xl space-y-4 text-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              Overall Readiness Index
            </span>

            {/* Glowing Circular Metric */}
            <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-slate-900"
                  fill="transparent"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  stroke="url(#readinessGrad)"
                  strokeWidth="8"
                  strokeDasharray={301.6}
                  strokeDashoffset={301.6 - (301.6 * readinessPercent) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-500 ease-out"
                  fill="transparent"
                />
                <defs>
                  <linearGradient id="readinessGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="50%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-white">{readinessPercent}%</span>
                <span className="text-[10px] text-cyan-300 font-bold uppercase">Readiness</span>
              </div>
            </div>

            {/* Verdict Badge */}
            <div className={`p-3.5 rounded-2xl border ${verdict.bg}`}>
              <span className={`text-xs font-extrabold uppercase tracking-wider ${verdict.color}`}>
                {verdict.level}
              </span>
              <p className="text-xs text-slate-200 mt-1 leading-relaxed">
                {verdict.message}
              </p>
            </div>

            {/* Strategy Button */}
            <button
              onClick={() => onOpenAgentWithTopic(`My current readiness score for ${currentBlueprint.title} is ${readinessPercent}%. What specific study sprint and timetable should I follow?`)}
              className="w-full py-3 px-4 rounded-xl glass-btn-primary font-bold text-xs shadow-lg flex items-center justify-center gap-1.5 hover:scale-105 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Get Custom Study Roadmap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Quick Guidance Box */}
          <div className="glass-card p-4 rounded-2xl border border-slate-700/50 space-y-2 text-xs">
            <div className="flex items-center gap-1.5 text-amber-300 font-bold">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Pro Tip from Faculty Mentors</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              High readiness scores correlate most with starting NCLEX-RN and state entrance mock test series at least 6 months before the final notification.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
