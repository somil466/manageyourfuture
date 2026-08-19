import React, { useState } from 'react';
import { 
  Sparkles, 
  X, 
  Target, 
  BookOpen, 
  Globe, 
  HelpCircle, 
  AlertCircle,
  Loader2,
  CheckCircle,
  ArrowRight,
  Sparkle,
  Leaf
} from 'lucide-react';
import { CareerBlueprint } from '../types';

interface BlueprintGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBlueprintGenerated: (blueprint: CareerBlueprint) => void;
}

const PRESET_CAREERS = [
  { name: 'B.Sc Nursing', bg: '12th Science with Biology (PCB)', region: 'India & Global (USA/UK NCLEX)' },
  { name: 'Artificial Intelligence & Robotics Engineer', bg: 'Math & Computer Science', region: 'Global / US / Europe' },
  { name: 'Commercial Airline Pilot', bg: '10+2 Physics & Mathematics', region: 'India & International ICAO' },
  { name: 'Chartered Financial Analyst (CFA / CA)', bg: 'Commerce & Finance / Economics', region: 'Global Financial Hubs' },
  { name: 'Biomedical Geneticist & Cancer Researcher', bg: 'Biotechnology & Biochemistry', region: 'Research Universities' },
  { name: 'Corporate Cyber Law & Privacy Specialist', bg: 'Law (LLB / LLM) & Tech', region: 'Global Tech Sector' }
];

export const BlueprintGeneratorModal: React.FC<BlueprintGeneratorModalProps> = ({
  isOpen,
  onClose,
  onBlueprintGenerated
}) => {
  const [passion, setPassion] = useState('');
  const [background, setBackground] = useState('');
  const [targetRegion, setTargetRegion] = useState('');
  const [educationLevel, setEducationLevel] = useState('High School (10+2 / 12th Grade)');
  const [currentStatus, setCurrentStatus] = useState('Preparing for Entrance Exams');
  const [goals, setGoals] = useState('');
  const [concerns, setConcerns] = useState('');
  const [timeline, setTimeline] = useState('Next 3 - 5 Years');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleApplyPreset = (preset: { name: string; bg: string; region: string }) => {
    setPassion(preset.name);
    setBackground(preset.bg);
    setTargetRegion(preset.region);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passion.trim()) {
      setError('Please provide your passion or target program name (e.g. B.Sc Nursing, Aerospace Engineer, etc.)');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate-blueprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passion,
          background,
          targetCountryOrRegion: targetRegion,
          educationLevel,
          currentStatus,
          goals,
          concerns,
          timeline
        })
      });

      if (!response.ok) {
        throw new Error(`Failed to generate blueprint: ${response.statusText}`);
      }

      const data = await response.json();
      if (data.blueprint) {
        const bp: CareerBlueprint = {
          ...data.blueprint,
          id: `bp-${Date.now()}`,
          passionInput: passion,
          backgroundInput: background,
          targetRegion: targetRegion,
          createdAt: new Date().toISOString()
        };
        onBlueprintGenerated(bp);
        onClose();
      } else {
        throw new Error('No blueprint data received from server');
      }
    } catch (err: any) {
      console.error('Error generating career blueprint:', err);
      setError(err.message || 'An error occurred while generating the blueprint. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-2xl glass-panel rounded-3xl border border-emerald-500/30 overflow-hidden my-8 shadow-[0_25px_70px_rgba(0,0,0,0.8)]">
        
        {/* Header */}
        <div className="bg-slate-950/90 text-white px-6 py-5 flex items-center justify-between border-b border-emerald-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-800 flex items-center justify-center text-white shadow-[0_0_15px_rgba(52,211,153,0.35)] border border-emerald-400/30">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-white">Generate Career & Passion Blueprint</h2>
              <p className="text-xs text-emerald-300/70">
                AI creates your end-to-end bio, eligibility, entrance roadmap & salary trajectory
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="text-slate-400 hover:text-white p-1 rounded-xl hover:bg-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleGenerate} className="p-6 space-y-5">
          
          {/* Quick Presets */}
          <div>
            <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-2">
              Popular Quick Starters
            </label>
            <div className="flex flex-wrap gap-2">
              {PRESET_CAREERS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className={`text-xs px-3 py-1.5 rounded-xl border transition-all ${
                    passion === preset.name
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold shadow-[0_0_10px_rgba(52,211,153,0.3)]'
                      : 'bg-slate-950/60 border-emerald-500/20 text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          {/* Primary Passion Input */}
          <div>
            <label className="block text-xs sm:text-sm font-bold text-white mb-1 flex items-center gap-1.5">
              <Target className="w-4 h-4 text-emerald-400" />
              <span>Your Dream Passion / Target Degree or Career *</span>
            </label>
            <input
              type="text"
              required
              value={passion}
              onChange={(e) => setPassion(e.target.value)}
              placeholder="e.g. B.Sc Nursing, Commercial Pilot, AI Research Scientist, Neurosurgeon..."
              className="w-full px-4 py-3 rounded-2xl bg-slate-950/80 border border-emerald-500/30 text-xs sm:text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
            />
          </div>

          {/* Background and Region */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-emerald-300 mb-1 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                <span>Your Current Academic Background</span>
              </label>
              <input
                type="text"
                value={background}
                onChange={(e) => setBackground(e.target.value)}
                placeholder="e.g. 12th Science (PCB), High school, Diploma, Arts..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-emerald-500/30 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-emerald-300 mb-1 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-emerald-400" />
                <span>Target Country / Region</span>
              </label>
              <input
                type="text"
                value={targetRegion}
                onChange={(e) => setTargetRegion(e.target.value)}
                placeholder="e.g. India, USA, UK, Canada, Australia, Global"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-emerald-500/30 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
              />
            </div>
          </div>

          {/* Education Level & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-emerald-300 mb-1">
                Current Education Level
              </label>
              <select
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-emerald-500/30 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
              >
                <option value="10th Grade / Middle School" className="bg-slate-900">10th Grade / Middle School</option>
                <option value="11th Grade (Science/Commerce/Arts)" className="bg-slate-900">11th Grade</option>
                <option value="High School (10+2 / 12th Grade)" className="bg-slate-900">High School (10+2 / 12th Grade)</option>
                <option value="Diploma / Polytechnic Holder" className="bg-slate-900">Diploma / Polytechnic Holder</option>
                <option value="Undergraduate Student (Pursuing B.Sc/B.Tech/etc.)" className="bg-slate-900">Undergraduate Student</option>
                <option value="Graduate / Working Professional" className="bg-slate-900">Graduate / Working Professional</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-emerald-300 mb-1">
                Preparation Stage
              </label>
              <select
                value={currentStatus}
                onChange={(e) => setCurrentStatus(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-emerald-500/30 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
              >
                <option value="Exploring & Deciding Career Paths" className="bg-slate-900">Exploring & Deciding Options</option>
                <option value="Preparing for Entrance Exams" className="bg-slate-900">Preparing for Entrance Exams (NEET/CET/SAT)</option>
                <option value="Awaiting Admission & Counseling" className="bg-slate-900">Awaiting Admission & Counseling</option>
                <option value="Enrolled & Starting College" className="bg-slate-900">Enrolled & Starting College</option>
                <option value="Planning Post-Graduation / Overseas Licensing" className="bg-slate-900">Planning Overseas / Licensure</option>
              </select>
            </div>
          </div>

          {/* Goals and Key Concerns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-emerald-300 mb-1 flex items-center gap-1">
                <span>Personal Goals & Aspirations</span>
              </label>
              <textarea
                rows={2}
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                placeholder="e.g. Work in top hospital ICU, settle in Canada/UK, high starting package..."
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950/80 border border-emerald-500/30 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-emerald-300 mb-1 flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
                <span>Biggest Questions / Worries</span>
              </label>
              <textarea
                rows={2}
                value={concerns}
                onChange={(e) => setConcerns(e.target.value)}
                placeholder="e.g. Tough entrance exam competition, cost of tuition, clinical workload..."
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950/80 border border-emerald-500/30 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
              />
            </div>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="p-3.5 bg-red-950/60 border border-red-500/40 rounded-2xl flex items-start gap-2.5 text-xs text-red-200">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Actions */}
          <div className="pt-2 flex items-center justify-end gap-3 border-t border-emerald-500/20">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white rounded-xl hover:bg-slate-900 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading || !passion.trim()}
              className="flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold text-slate-950 glass-btn-primary disabled:opacity-40 disabled:cursor-not-allowed rounded-2xl shadow-lg transition-all hover:scale-105"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Synthesizing Bio & Milestones...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-slate-950" />
                  <span>Generate Complete Blueprint</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
