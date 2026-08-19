import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  Bell, 
  BellRing, 
  Plus, 
  Trash2, 
  Calendar, 
  Sparkles, 
  AlertCircle, 
  Flame, 
  Compass, 
  Check, 
  X, 
  Volume2, 
  VolumeX, 
  Target
} from 'lucide-react';
import { CareerBlueprint } from '../types';

export interface MilestoneReminder {
  id: string;
  title: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  phaseTag: string;
}

interface MilestoneMeterAndRemindersProps {
  blueprint: CareerBlueprint;
  completedTasks: Record<string, boolean>;
  onToggleTask: (taskId: string) => void;
}

export const MilestoneMeterAndReminders: React.FC<MilestoneMeterAndRemindersProps> = ({
  blueprint,
  completedTasks,
  onToggleTask
}) => {
  // 1. Reminders state with localStorage persistence
  const [reminders, setReminders] = useState<MilestoneReminder[]>(() => {
    const saved = localStorage.getItem('passionpath_reminders');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse reminders', e);
      }
    }
    return [
      {
        id: 'rem-1',
        title: 'Review 11th NCERT Human Physiology & Diagrams',
        dueDate: 'Today at 7:00 PM',
        priority: 'high',
        completed: false,
        phaseTag: 'Phase 1: Foundation'
      },
      {
        id: 'rem-2',
        title: 'Attempt AIIMS / State Entrance Mock Speed Exam',
        dueDate: 'Tomorrow at 10:00 AM',
        priority: 'high',
        completed: false,
        phaseTag: 'Phase 2: Entrance'
      },
      {
        id: 'rem-3',
        title: 'Check State Nursing Council Application Window',
        dueDate: 'Friday',
        priority: 'medium',
        completed: true,
        phaseTag: 'Phase 2: Admissions'
      },
      {
        id: 'rem-4',
        title: 'Draft Clinical Skills & BLS Certification Objectives',
        dueDate: 'Next Week',
        priority: 'low',
        completed: false,
        phaseTag: 'Phase 3: Clinicals'
      }
    ];
  });

  // 2. Form state for adding a custom reminder
  const [isAddingReminder, setIsAddingReminder] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDueDate, setNewDueDate] = useState('');
  const [newPriority, setNewPriority] = useState<'high' | 'medium' | 'low'>('high');
  const [newPhaseTag, setNewPhaseTag] = useState('Phase 1: Foundation');
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('passionpath_reminders', JSON.stringify(reminders));
  }, [reminders]);

  // Audio tone helper for task and reminder checkoffs
  const playChimeSound = () => {
    if (!soundEnabled || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.15); // A5

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.35);
    } catch (e) {
      console.warn('Audio tone error', e);
    }
  };

  // Progress metrics calculation
  let totalTasks = 0;
  blueprint.milestones.forEach((m) => {
    totalTasks += m.tasks.length;
  });
  const completedCount = Object.values(completedTasks).filter(Boolean).length;
  const progressPercent = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  const handleAddReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newRem: MilestoneReminder = {
      id: `rem-${Date.now()}`,
      title: newTitle.trim(),
      dueDate: newDueDate.trim() || 'Today',
      priority: newPriority,
      completed: false,
      phaseTag: newPhaseTag
    };

    setReminders((prev) => [newRem, ...prev]);
    playChimeSound();
    setNewTitle('');
    setNewDueDate('');
    setIsAddingReminder(false);
  };

  const handleToggleReminder = (id: string) => {
    setReminders((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const nextState = !r.completed;
          if (nextState) playChimeSound();
          return { ...r, completed: nextState };
        }
        return r;
      })
    );
  };

  const handleDeleteReminder = (id: string) => {
    setReminders((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-700/50 shadow-[0_20px_60px_rgba(0,0,0,0.6)] space-y-8 backdrop-blur-xl">
      
      {/* 1. Milestone Meter Hero */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Compass className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg sm:text-xl font-extrabold text-white">
                Milestone Velocity & Readiness Meter
              </h3>
            </div>
            <p className="text-xs text-cyan-200/80">
              Real-time progression tracker across all 5 career milestones for <strong className="text-slate-200">{blueprint.title}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                {progressPercent}%
              </span>
              <span className="block text-[10px] uppercase font-bold text-cyan-300">
                {completedCount} of {totalTasks} Tasks Cleared
              </span>
            </div>
          </div>
        </div>

        {/* Multi-tier Glowing Progress Bar */}
        <div className="w-full h-4 bg-slate-950/40 rounded-full overflow-hidden p-0.5 border border-slate-800 shadow-inner">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-teal-400 shadow-[0_0_15px_rgba(6,182,212,0.6)] transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Phase-by-Phase Mini Gauge Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2">
          {blueprint.milestones.map((m, idx) => {
            const phaseTasks = m.tasks.map((_, tIdx) => `${m.id}-task-${tIdx}`);
            const phaseCompleted = phaseTasks.filter((tId) => completedTasks[tId]).length;
            const phasePct = phaseTasks.length > 0 ? Math.round((phaseCompleted / phaseTasks.length) * 100) : 0;
            const isFinished = phasePct === 100;

            return (
              <div
                key={m.id}
                className={`p-3 rounded-2xl border text-center transition-all ${
                  isFinished
                    ? 'bg-teal-950/30 border-teal-500/40 shadow-[0_0_15px_rgba(20,184,166,0.25)]'
                    : phasePct > 0
                    ? 'bg-slate-900/40 border-cyan-500/30'
                    : 'bg-slate-950/30 border-slate-800/80 opacity-70'
                }`}
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-0.5">
                  Phase {idx + 1}
                </span>
                <span className="text-xs font-bold text-white block truncate mb-1">
                  {m.timeline}
                </span>
                <div className="flex items-center justify-center gap-1 text-[11px] font-mono font-bold">
                  <span className={isFinished ? 'text-teal-300' : 'text-cyan-300'}>
                    {phaseCompleted}/{phaseTasks.length}
                  </span>
                  {isFinished && <Check className="w-3 h-3 text-teal-400" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Interactive Study & Exam Reminders Section */}
      <div className="pt-6 border-t border-slate-800 space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <BellRing className="w-5 h-5 text-amber-400" />
              <h4 className="text-base font-extrabold text-white">
                Active Study & Milestone Reminders
              </h4>
            </div>
            <p className="text-xs text-slate-300">
              Keep your daily study commitments, exam deadlines, and application windows organized.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 rounded-xl bg-slate-900/40 border border-slate-700/60 text-slate-400 hover:text-slate-200 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              title={soundEnabled ? 'Chime sound active on completion' : 'Chime muted'}
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-cyan-300" /> : <VolumeX className="w-3.5 h-3.5 text-slate-500" />}
              <span className="hidden sm:inline">{soundEnabled ? 'Chimes On' : 'Muted'}</span>
            </button>

            <button
              onClick={() => setIsAddingReminder(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl glass-btn-primary font-bold text-xs shadow-md hover:scale-105 transition-all cursor-pointer text-white"
            >
              <Plus className="w-3.5 h-3.5 text-white" />
              <span>Add Reminder</span>
            </button>
          </div>
        </div>

        {/* Add Reminder Modal / Inline Form */}
        {isAddingReminder && (
          <form
            onSubmit={handleAddReminder}
            className="p-5 rounded-2xl glass-card border border-cyan-500/40 space-y-3 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                <span>Create New Milestone Reminder</span>
              </span>
              <button
                type="button"
                onClick={() => setIsAddingReminder(false)}
                className="text-slate-400 hover:text-white text-xs cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Solve 50 Biology MCQs on Cell Division & Genetics..."
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs"
                />
              </div>

              <div>
                <input
                  type="text"
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  placeholder="Due when? (e.g. Today 8 PM, Next Sunday)"
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs"
                />
              </div>

              <div className="flex gap-2">
                <select
                  value={newPriority}
                  onChange={(e: any) => setNewPriority(e.target.value)}
                  className="w-1/2 px-2.5 py-2.5 rounded-xl bg-slate-900/60 border border-slate-700 text-xs text-slate-200"
                >
                  <option value="high">🔴 High Priority</option>
                  <option value="medium">🟡 Medium Priority</option>
                  <option value="low">🟢 Low Priority</option>
                </select>

                <select
                  value={newPhaseTag}
                  onChange={(e) => setNewPhaseTag(e.target.value)}
                  className="w-1/2 px-2.5 py-2.5 rounded-xl bg-slate-900/60 border border-slate-700 text-xs text-slate-200"
                >
                  {blueprint.milestones.map((m) => (
                    <option key={m.id} value={m.phase}>
                      {m.phase}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsAddingReminder(false)}
                className="px-3 py-1.5 rounded-xl text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-xl glass-btn-primary font-bold text-xs shadow-md text-white cursor-pointer"
              >
                Save Reminder
              </button>
            </div>
          </form>
        )}

        {/* Reminders List */}
        <div className="space-y-2.5">
          {reminders.map((rem) => {
            const priorityBadge =
              rem.priority === 'high'
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                : rem.priority === 'medium'
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';

            return (
              <div
                key={rem.id}
                className={`p-3.5 sm:p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 group ${
                  rem.completed
                    ? 'bg-slate-950/20 border-slate-800/60 opacity-60'
                    : 'glass-card border-slate-700/50 hover:border-cyan-500/40 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <button
                    onClick={() => handleToggleReminder(rem.id)}
                    className={`mt-0.5 w-5 h-5 rounded-lg flex items-center justify-center border transition-all shrink-0 cursor-pointer ${
                      rem.completed
                        ? 'bg-teal-500 border-teal-400 text-slate-950 shadow-[0_0_10px_rgba(20,184,166,0.6)]'
                        : 'border-slate-600 hover:border-cyan-400 bg-slate-900/40'
                    }`}
                  >
                    {rem.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </button>

                  <div className="min-w-0">
                    <p
                      className={`text-xs sm:text-sm font-semibold transition-all ${
                        rem.completed ? 'line-through text-slate-500' : 'text-slate-100'
                      }`}
                    >
                      {rem.title}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-[10px] text-cyan-300 flex items-center gap-1 font-mono">
                        <Clock className="w-3 h-3 text-cyan-400" />
                        <span>{rem.dueDate}</span>
                      </span>

                      <span className={`px-2 py-0.2 rounded-md text-[9px] font-bold border uppercase tracking-wider ${priorityBadge}`}>
                        {rem.priority}
                      </span>

                      <span className="px-2 py-0.2 rounded-md text-[9px] font-semibold bg-slate-900/40 text-slate-400 border border-slate-800">
                        {rem.phaseTag}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteReminder(rem.id)}
                  className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-slate-800/40 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                  title="Delete reminder"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}

          {reminders.length === 0 && (
            <div className="p-8 text-center glass-card rounded-2xl border border-slate-800 text-xs text-slate-400">
              No active study reminders. Click <strong>+ Add Reminder</strong> to schedule your first milestone goal!
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
