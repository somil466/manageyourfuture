import React, { useState } from 'react';
import { 
  Compass, 
  BrainCircuit, 
  BookOpenText, 
  Sparkles, 
  CheckCircle2,
  BellRing,
  Award,
  LogOut,
  ChevronDown,
  Volume2,
  Music2
} from 'lucide-react';
import { ActiveTab, CareerBlueprint, UserProfile } from '../types';
import { play7SecondWelcomeSong } from '../utils/welcomeAudio';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  currentBlueprint: CareerBlueprint;
  savedBlueprints: CareerBlueprint[];
  onSelectBlueprint: (bp: CareerBlueprint) => void;
  onOpenNewBlueprintModal: () => void;
  completedTasksCount: number;
  totalTasksCount: number;
  userProfile: UserProfile | null;
  onSwitchUser: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  currentBlueprint,
  savedBlueprints,
  onSelectBlueprint,
  onOpenNewBlueprintModal,
  completedTasksCount,
  totalTasksCount,
  userProfile,
  onSwitchUser,
}) => {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [welcomeSecondsLeft, setWelcomeSecondsLeft] = useState<number | null>(null);

  const percentComplete = totalTasksCount > 0 
    ? Math.round((completedTasksCount / totalTasksCount) * 100) 
    : 0;

  const handlePlayWelcomeSong = () => {
    play7SecondWelcomeSong((secondsLeft) => {
      if (secondsLeft > 0) {
        setWelcomeSecondsLeft(secondsLeft);
      } else {
        setWelcomeSecondsLeft(null);
      }
    });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#070b12]/85 backdrop-blur-2xl border-b border-slate-800/80 shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          
          {/* Logo & Target Career Identity */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-cyan-500 to-teal-400 p-0.5 shadow-[0_0_20px_rgba(99,102,241,0.4)] shrink-0">
              <div className="w-full h-full bg-slate-950/90 rounded-[14px] flex items-center justify-center">
                <Compass className="w-5 h-5 text-cyan-300" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500 border-2 border-[#070b12]"></span>
              </span>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-white text-base tracking-tight truncate flex items-center gap-1.5">
                  <span className="aurora-glow-text">PassionPath</span>
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                  3D Career Dimensions
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate max-w-[180px] sm:max-w-xs md:max-w-sm">
                Target: <strong className="text-slate-200 font-semibold">{currentBlueprint.title}</strong>
              </p>
            </div>
          </div>

          {/* Center Navigation Tabs (Frosted Glowing Aurora Glass) */}
          <nav className="hidden lg:flex items-center p-1 bg-slate-950/80 rounded-2xl border border-slate-800/80 backdrop-blur-xl shadow-inner gap-0.5">
            
            <button
              id="nav-tab-blueprint"
              onClick={() => setActiveTab('blueprint')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeTab === 'blueprint'
                  ? 'bg-indigo-600/30 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)] border border-indigo-400/50'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <Compass className={`w-3.5 h-3.5 ${activeTab === 'blueprint' ? 'text-cyan-300' : 'text-slate-400'}`} />
              <span>Blueprint</span>
            </button>

            <button
              id="nav-tab-milestones"
              onClick={() => setActiveTab('milestones')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeTab === 'milestones'
                  ? 'bg-indigo-600/30 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)] border border-indigo-400/50'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <BellRing className={`w-3.5 h-3.5 ${activeTab === 'milestones' ? 'text-amber-400' : 'text-slate-400'}`} />
              <span>Milestone Meter</span>
              <span className="px-1.5 py-0.2 rounded text-[9px] bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                {percentComplete}%
              </span>
            </button>

            <button
              id="nav-tab-philosophy"
              onClick={() => setActiveTab('philosophy')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeTab === 'philosophy'
                  ? 'bg-indigo-600/30 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)] border border-indigo-400/50'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <Award className={`w-3.5 h-3.5 ${activeTab === 'philosophy' ? 'text-teal-300' : 'text-slate-400'}`} />
              <span>Education & Skills</span>
            </button>

            <button
              id="nav-tab-agent"
              onClick={() => setActiveTab('agent')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeTab === 'agent'
                  ? 'bg-indigo-600/30 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)] border border-indigo-400/50'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <BrainCircuit className={`w-3.5 h-3.5 ${activeTab === 'agent' ? 'text-cyan-300' : 'text-slate-400'}`} />
              <span>AI Doubt Mentor</span>
            </button>

            <button
              id="nav-tab-notebook"
              onClick={() => setActiveTab('notebook')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeTab === 'notebook'
                  ? 'bg-indigo-600/30 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)] border border-indigo-400/50'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <BookOpenText className={`w-3.5 h-3.5 ${activeTab === 'notebook' ? 'text-indigo-400' : 'text-slate-400'}`} />
              <span>NotebookLM Studio</span>
            </button>

            <button
              id="nav-tab-readiness"
              onClick={() => setActiveTab('readiness')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                activeTab === 'readiness'
                  ? 'bg-indigo-600/30 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)] border border-indigo-400/50'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <CheckCircle2 className={`w-3.5 h-3.5 ${activeTab === 'readiness' ? 'text-teal-400' : 'text-slate-400'}`} />
              <span>Readiness</span>
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            
            {/* 7-Second Welcome Song Fanfare Trigger */}
            <button
              onClick={handlePlayWelcomeSong}
              title="Play 7-Second Welcome Song Fanfare"
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                welcomeSecondsLeft !== null 
                  ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200 shadow-[0_0_14px_rgba(6,182,212,0.5)] animate-pulse'
                  : 'bg-slate-900/80 border-slate-700/60 text-slate-300 hover:border-cyan-500/50 hover:text-white'
              }`}
            >
              <Volume2 className={`w-3.5 h-3.5 ${welcomeSecondsLeft !== null ? 'text-cyan-300 animate-bounce' : 'text-slate-400'}`} />
              <span className="hidden sm:inline">
                {welcomeSecondsLeft !== null ? `Welcome Song (${welcomeSecondsLeft}s)` : 'Welcome Song'}
              </span>
            </button>

            {/* User Profile Badge & Switch Account */}
            {userProfile && (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-700/60 text-xs font-semibold text-slate-200 hover:border-cyan-500/50 cursor-pointer transition-all shadow-sm"
                >
                  <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-[10px] text-white font-black">
                    {userProfile.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:inline max-w-[90px] truncate">{userProfile.name}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>

                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl glass-panel border border-slate-700 p-2 shadow-2xl z-50 animate-in fade-in zoom-in-95">
                    <div className="p-2 border-b border-slate-800">
                      <p className="text-xs font-bold text-white truncate">{userProfile.name}</p>
                      <p className="text-[11px] text-slate-400 truncate">{userProfile.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        onSwitchUser();
                      }}
                      className="w-full mt-1 flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs text-rose-300 hover:bg-rose-950/40 cursor-pointer transition-colors text-left"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Switch / Change Profile</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Saved Blueprints Selector */}
            {savedBlueprints.length > 1 && (
              <div className="hidden sm:block">
                <select
                  id="saved-blueprints-dropdown"
                  value={currentBlueprint.title}
                  onChange={(e) => {
                    const match = savedBlueprints.find(b => b.title === e.target.value);
                    if (match) onSelectBlueprint(match);
                  }}
                  className="text-xs font-semibold bg-slate-950/80 border border-slate-700 rounded-xl px-2.5 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 cursor-pointer shadow-sm"
                >
                  {savedBlueprints.map((b, i) => (
                    <option key={i} value={b.title} className="bg-slate-900 text-slate-200">
                      📂 {b.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Generate New Passion Blueprint Button */}
            <button
              id="btn-new-blueprint-modal"
              onClick={onOpenNewBlueprintModal}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white glass-btn-primary shadow-[0_0_18px_rgba(99,102,241,0.4)] transition-all cursor-pointer hover:scale-[1.02]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Blueprint</span>
              <span className="sm:hidden">New</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Tabs */}
        <div className="flex lg:hidden items-center justify-start py-2 border-t border-slate-800/80 overflow-x-auto gap-1.5 no-scrollbar">
          <button
            onClick={() => setActiveTab('blueprint')}
            className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'blueprint' ? 'bg-indigo-500/30 text-white border border-indigo-400/50' : 'text-slate-400'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Blueprint</span>
          </button>

          <button
            onClick={() => setActiveTab('milestones')}
            className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'milestones' ? 'bg-indigo-500/30 text-white border border-indigo-400/50' : 'text-slate-400'
            }`}
          >
            <BellRing className="w-3.5 h-3.5 text-amber-400" />
            <span>Milestones</span>
          </button>

          <button
            onClick={() => setActiveTab('philosophy')}
            className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'philosophy' ? 'bg-indigo-500/30 text-white border border-indigo-400/50' : 'text-slate-400'
            }`}
          >
            <Award className="w-3.5 h-3.5 text-teal-300" />
            <span>Philosophy</span>
          </button>

          <button
            onClick={() => setActiveTab('agent')}
            className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'agent' ? 'bg-indigo-500/30 text-white border border-indigo-400/50' : 'text-slate-400'
            }`}
          >
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>AI Mentor</span>
          </button>

          <button
            onClick={() => setActiveTab('notebook')}
            className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'notebook' ? 'bg-indigo-500/30 text-white border border-indigo-400/50' : 'text-slate-400'
            }`}
          >
            <BookOpenText className="w-3.5 h-3.5" />
            <span>Notebook</span>
          </button>

          <button
            onClick={() => setActiveTab('readiness')}
            className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'readiness' ? 'bg-indigo-500/30 text-white border border-indigo-400/50' : 'text-slate-400'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Readiness</span>
          </button>
        </div>
      </div>
    </header>
  );
};
