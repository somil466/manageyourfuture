import React, { useState } from 'react';
import { 
  Compass, 
  CheckCircle, 
  Circle, 
  Award, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  BookOpen, 
  GraduationCap, 
  FileText, 
  Sparkles, 
  ShieldCheck, 
  AlertTriangle, 
  HelpCircle, 
  Share2, 
  Copy, 
  Printer, 
  Check, 
  ArrowRight,
  ChevronDown,
  ChevronUp,
  BookmarkPlus,
  Flame,
  Zap,
  Target
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CareerBlueprint } from '../types';
import { EducationPassionSkillsSection } from './EducationPassionSkillsSection';

interface BlueprintViewProps {
  blueprint: CareerBlueprint;
  completedTasks: Record<string, boolean>;
  onToggleTask: (taskId: string) => void;
  onOpenAgentWithTopic: (topic: string) => void;
  onAddNoteToNotebook: (title: string, content: string, type: any) => void;
}

export const BlueprintView: React.FC<BlueprintViewProps> = ({
  blueprint,
  completedTasks,
  onToggleTask,
  onOpenAgentWithTopic,
  onAddNoteToNotebook
}) => {
  const [copied, setCopied] = useState(false);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(0);
  const [noteSaved, setNoteSaved] = useState<string | null>(null);

  // Calculate task completion
  const allTasks: { id: string; text: string; phaseId: string }[] = [];
  blueprint.milestones.forEach((m) => {
    m.tasks.forEach((t, idx) => {
      allTasks.push({ id: `${m.id}-task-${idx}`, text: t, phaseId: m.id });
    });
  });

  const completedCount = allTasks.filter(t => completedTasks[t.id]).length;
  const progressPercent = allTasks.length > 0 ? Math.round((completedCount / allTasks.length) * 100) : 0;

  const handleTaskClick = (taskId: string) => {
    const willBeCompleted = !completedTasks[taskId];
    onToggleTask(taskId);

    if (willBeCompleted) {
      const taskObj = allTasks.find(t => t.id === taskId);
      if (taskObj) {
        const siblingTasks = allTasks.filter(t => t.phaseId === taskObj.phaseId);
        const willAllBeDone = siblingTasks.every(t => t.id === taskId ? true : completedTasks[t.id]);
        if (willAllBeDone) {
          confetti({
            particleCount: 65,
            spread: 70,
            origin: { y: 0.7 },
            colors: ['#6366f1', '#06b6d4', '#10b981', '#f59e0b']
          });
        }
      }
    }
  };

  const handleCopyMarkdown = () => {
    const md = `# ${blueprint.title}
*${blueprint.tagline}*

## Executive Bio
- **Archetype**: ${blueprint.bio.archetype}
- **Mission**: ${blueprint.bio.missionStatement}
- **Summary**: ${blueprint.bio.summary}

## Key Metrics
- **Duration**: ${blueprint.summaryCards.duration}
- **Difficulty**: ${blueprint.summaryCards.difficulty}
- **Estimated Cost**: ${blueprint.summaryCards.estimatedCost}
- **Starting Salary**: ${blueprint.summaryCards.startingSalary}
- **Global Demand**: ${blueprint.summaryCards.globalDemand}

## Eligibility
- **Academic Requirements**: ${blueprint.eligibility.academicRequirements}
- **Percentage Cutoff**: ${blueprint.eligibility.percentageCutoff}
- **Age**: ${blueprint.eligibility.minimumAge}

## Milestones & Roadmap
${blueprint.milestones.map((m) => `### ${m.phase} (${m.timeline})\n${m.description}\n${m.tasks.map(t => `- [ ] ${t}`).join('\n')}\n*Outcome: ${m.keyOutcome}*`).join('\n\n')}

## Top Colleges
${blueprint.topCollegesAndPathways.map(c => `- **${c.name}** (${c.location}) - ${c.features}`).join('\n')}
`;
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveToNotebook = (title: string, content: string, type: any = 'note') => {
    onAddNoteToNotebook(title, content, type);
    setNoteSaved(title);
    setTimeout(() => setNoteSaved(null), 2500);
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* 1. Main Frontend Highlight: Importance of Education, Passions & Skills */}
      <EducationPassionSkillsSection />

      {/* 2. Hero Dossier Header (Clear Glowing Glassmorphism - Aurora Edition) */}
      <section className="relative overflow-hidden rounded-3xl glass-panel p-6 sm:p-8 md:p-10 border border-slate-700/50 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
        
        {/* Aurora Atmospheric Lights */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-4">
          
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wider uppercase bg-amber-400/15 text-amber-300 border border-amber-400/30 shadow-[0_0_12px_rgba(245,158,11,0.25)] flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-300" />
              <span>{blueprint.bio.archetype}</span>
            </span>

            {blueprint.targetRegion && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-900/80 text-cyan-200 border border-cyan-500/30">
                🌍 {blueprint.targetRegion}
              </span>
            )}

            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-200 border border-indigo-400/40 shadow-[0_0_12px_rgba(99,102,241,0.3)]">
              Accredited Career Intelligence
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
            {blueprint.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed max-w-3xl">
            {blueprint.tagline}
          </p>

          {/* Bio Narrative Frosted Glass Box */}
          <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-700/60 space-y-3 shadow-inner bg-slate-950/50">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Career Vision & Profile</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {blueprint.bio.summary}
            </p>
            <div className="pt-3 border-t border-slate-800 flex items-start gap-2">
              <span className="text-amber-400 font-bold text-xs shrink-0 flex items-center gap-1">
                <Target className="w-3.5 h-3.5" />
                <span>Mission:</span>
              </span>
              <p className="text-xs italic text-cyan-200/90">
                "{blueprint.bio.missionStatement}"
              </p>
            </div>
          </div>

          {/* Core Strengths Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-slate-400 font-semibold mr-1">Core Competencies:</span>
            {blueprint.bio.coreStrengths.map((str, i) => (
              <span 
                key={i} 
                className="text-xs px-3 py-1 rounded-xl bg-slate-900/80 border border-indigo-500/25 text-indigo-200 font-medium shadow-sm hover:border-cyan-400/50 transition-all"
              >
                ✦ {str}
              </span>
            ))}
          </div>

          {/* Action Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <button
              onClick={() => onOpenAgentWithTopic(blueprint.title)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass-btn-primary text-white text-xs font-bold shadow-lg transition-all hover:scale-105 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>Ask Doubt Agent About This Blueprint</span>
            </button>

            <button
              onClick={handleCopyMarkdown}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-700 transition-all hover:border-cyan-400 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Markdown!' : 'Copy Dossier'}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-700 transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={() => handleSaveToNotebook(
                `Executive Dossier: ${blueprint.title}`,
                `${blueprint.bio.summary}\n\nMission: ${blueprint.bio.missionStatement}`,
                'note'
              )}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 text-xs font-semibold border border-amber-400/30 transition-all shadow-[0_0_12px_rgba(245,158,11,0.15)] cursor-pointer"
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              <span>{noteSaved?.includes('Dossier') ? 'Saved to Notebook!' : 'Pin to Notebook'}</span>
            </button>
          </div>

        </div>
      </section>

      {/* 3. Key Metrics Snapshot Cards (Glowing Glass Pillars) */}
      <section className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
        
        <div className="glass-card p-4 rounded-2xl border border-slate-700/60 shadow-md">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-1">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span>Duration</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-white leading-snug">
            {blueprint.summaryCards.duration}
          </p>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-700/60 shadow-md">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-1">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>Intensity</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-white leading-snug">
            {blueprint.summaryCards.difficulty}
          </p>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-700/60 shadow-md">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-1">
            <DollarSign className="w-3.5 h-3.5 text-cyan-400" />
            <span>Est. Cost</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-cyan-300 leading-snug">
            {blueprint.summaryCards.estimatedCost}
          </p>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-700/60 shadow-md">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-1">
            <TrendingUp className="w-3.5 h-3.5 text-teal-400" />
            <span>Starting Pay</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-teal-300 leading-snug">
            {blueprint.summaryCards.startingSalary}
          </p>
        </div>

        <div className="col-span-2 md:col-span-1 glass-card p-4 rounded-2xl border border-slate-700/60 shadow-md">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-1">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
            <span>Global Need</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-amber-300 leading-snug">
            {blueprint.summaryCards.globalDemand}
          </p>
        </div>

      </section>

      {/* 4. Eligibility & Prerequisites Checkpoint */}
      <section className="glass-panel rounded-3xl p-6 sm:p-7 border border-slate-700/60 shadow-lg">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white flex items-center justify-center font-bold text-sm shadow-[0_0_12px_rgba(99,102,241,0.4)]">
              1
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Mandatory Eligibility & Prerequisites</h2>
              <p className="text-xs text-cyan-300/80">Official academic, age & council statutory criteria</p>
            </div>
          </div>
          <button
            onClick={() => onOpenAgentWithTopic("Eligibility & Prerequisites criteria")}
            className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>Verify with Agent</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 glass-card rounded-2xl border border-slate-800">
            <span className="block text-xs font-bold text-indigo-300 uppercase tracking-wider mb-1.5">
              📚 Academic Stream & Subject Combination
            </span>
            <p className="text-xs text-slate-200 leading-relaxed">
              {blueprint.eligibility.academicRequirements}
            </p>
          </div>

          <div className="p-4 glass-card rounded-2xl border border-slate-800">
            <span className="block text-xs font-bold text-indigo-300 uppercase tracking-wider mb-1.5">
              📊 Percentage & Cutoff Thresholds
            </span>
            <p className="text-xs text-slate-200 leading-relaxed">
              {blueprint.eligibility.percentageCutoff}
            </p>
          </div>

          <div className="p-4 glass-card rounded-2xl border border-slate-800">
            <span className="block text-xs font-bold text-indigo-300 uppercase tracking-wider mb-1.5">
              🎂 Age Limits & Timeline Constraints
            </span>
            <p className="text-xs text-slate-200 leading-relaxed">
              {blueprint.eligibility.minimumAge}
            </p>
          </div>

          <div className="p-4 glass-card rounded-2xl border border-slate-800">
            <span className="block text-xs font-bold text-indigo-300 uppercase tracking-wider mb-1.5">
              🩺 Medical & Physical Stamina Checks
            </span>
            <p className="text-xs text-slate-200 leading-relaxed">
              {blueprint.eligibility.medicalFitness}
            </p>
          </div>
        </div>
      </section>

      {/* 5. Entrance & Licensure Exams Guide */}
      <section className="glass-panel rounded-3xl p-6 sm:p-7 border border-slate-700/60 shadow-lg">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white flex items-center justify-center font-bold text-sm shadow-[0_0_12px_rgba(99,102,241,0.4)]">
              2
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Key Entrance & Licensure Examinations</h2>
              <p className="text-xs text-cyan-300/80">Testing structures, cycles & strategic prep timelines</p>
            </div>
          </div>
          <button
            onClick={() => handleSaveToNotebook(
              `Entrance Exams Guide: ${blueprint.title}`,
              blueprint.entranceExams.map(e => `${e.name} (${e.level})\nFrequency: ${e.frequency}\nPattern: ${e.pattern}\nTimeline: ${e.preparationTimeline}`).join('\n\n'),
              'exam_prep'
            )}
            className="text-xs text-slate-400 hover:text-cyan-300 font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <BookmarkPlus className="w-3.5 h-3.5" />
            <span>Save to Notes</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {blueprint.entranceExams.map((exam, idx) => (
            <div key={idx} className="p-4 glass-card rounded-2xl border border-slate-800 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                    {exam.level}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    {exam.frequency}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-white mb-2">{exam.name}</h3>
                <div className="space-y-1.5 text-xs text-slate-300 mb-3 leading-relaxed">
                  <p><strong className="text-cyan-300">Pattern:</strong> {exam.pattern}</p>
                  <p><strong className="text-cyan-300">Prep Sprint:</strong> {exam.preparationTimeline}</p>
                </div>
              </div>
              <button
                onClick={() => onOpenAgentWithTopic(`How to crack ${exam.name} entrance exam?`)}
                className="w-full mt-2 py-2 px-3 rounded-xl bg-slate-900/90 border border-indigo-500/30 text-xs font-bold text-indigo-300 hover:bg-slate-800 hover:border-cyan-400 transition-all text-center cursor-pointer"
              >
                Get Exam Strategy & Syllabus
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Chronological Milestones Roadmap & Task Tracker */}
      <section className="glass-panel rounded-3xl p-6 sm:p-7 border border-slate-700/60 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white flex items-center justify-center font-bold text-sm shadow-[0_0_12px_rgba(99,102,241,0.4)]">
              3
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Step-by-Step Action Roadmap & Milestones</h2>
              <p className="text-xs text-cyan-300/80">Interactive progression from high school preparation to global practice</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/80 border border-slate-800 px-4 py-2 rounded-2xl backdrop-blur-md">
            <div className="text-right">
              <span className="text-[11px] text-slate-400 block">Overall Progress</span>
              <span className="text-xs font-bold text-white">{completedCount} of {allTasks.length} tasks</span>
            </div>
            <div className="w-20 h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-300 rounded-full shadow-[0_0_8px_#06b6d4]" 
                style={{ width: `${progressPercent}%` }} 
              />
            </div>
            <span className="text-xs font-extrabold text-cyan-300">{progressPercent}%</span>
          </div>
        </div>

        {/* Milestone Cards Timeline */}
        <div className="space-y-5">
          {blueprint.milestones.map((milestone, idx) => {
            const mTasks = milestone.tasks.map((t, tIdx) => ({
              id: `${milestone.id}-task-${tIdx}`,
              text: t
            }));
            const mCompleted = mTasks.filter(t => completedTasks[t.id]).length;
            const isPhaseDone = mCompleted === mTasks.length && mTasks.length > 0;

            return (
              <div 
                key={milestone.id || idx}
                className={`relative rounded-2xl border transition-all ${
                  isPhaseDone 
                    ? 'bg-teal-950/30 border-teal-500/40 shadow-[0_0_20px_rgba(20,184,166,0.15)]' 
                    : 'glass-card border-slate-800'
                }`}
              >
                {/* Phase Header */}
                <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-start sm:items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                      isPhaseDone 
                        ? 'bg-teal-400 text-slate-950 shadow-[0_0_10px_#14b8a6]' 
                        : 'bg-slate-900 text-cyan-300 border border-slate-700'
                    }`}>
                      {isPhaseDone ? <Check className="w-4 h-4" /> : idx + 1}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{milestone.phase}</h3>
                      <p className="text-xs text-cyan-300/80 font-medium">{milestone.timeline}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-medium">
                      {mCompleted} / {mTasks.length} done
                    </span>
                    <button
                      onClick={() => onOpenAgentWithTopic(`Advice for ${milestone.phase} (${milestone.timeline})`)}
                      className="text-xs px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-200 font-semibold transition-all cursor-pointer"
                    >
                      Deep Dive
                    </button>
                  </div>
                </div>

                {/* Phase Body */}
                <div className="p-4 sm:p-5 space-y-4">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {milestone.description}
                  </p>

                  {/* Task Checklist */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Key Action Checklist:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {mTasks.map((task) => {
                        const done = Boolean(completedTasks[task.id]);
                        return (
                          <div
                            key={task.id}
                            onClick={() => handleTaskClick(task.id)}
                            className={`p-3 rounded-xl border text-xs cursor-pointer flex items-start gap-2.5 transition-all select-none ${
                              done 
                                ? 'bg-teal-950/40 border-teal-500/40 text-teal-200 line-through opacity-80 shadow-sm' 
                                : 'bg-slate-950/60 border-slate-800 text-slate-200 hover:bg-slate-900 hover:border-cyan-500/40'
                            }`}
                          >
                            <div className="mt-0.5 shrink-0">
                              {done ? (
                                <CheckCircle className="w-4 h-4 text-teal-400" />
                              ) : (
                                <Circle className="w-4 h-4 text-slate-500 hover:text-cyan-300" />
                              )}
                            </div>
                            <span className="leading-snug">{task.text}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Milestone Outcome */}
                  <div className="pt-3 border-t border-slate-800 flex items-center gap-2 text-xs">
                    <span className="font-bold text-cyan-400 shrink-0">🎯 Target Outcome:</span>
                    <span className="text-slate-300">{milestone.keyOutcome}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Skills Matrix & Competencies */}
      <section className="glass-panel rounded-3xl p-6 sm:p-7 border border-slate-700/60 shadow-lg">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white flex items-center justify-center font-bold text-sm shadow-[0_0_12px_rgba(99,102,241,0.4)]">
            4
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Skills & Practical Competencies Arsenal</h2>
            <p className="text-xs text-cyan-300/80">Core technical, cognitive & professional proficiencies</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {blueprint.skillsMatrix.map((cat, idx) => (
            <div key={idx} className="p-4 glass-card rounded-2xl border border-slate-800">
              <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-3">
                {cat.category}
              </h3>
              <ul className="space-y-2">
                {cat.items.map((item, i) => (
                  <li key={i} className="text-xs text-slate-200 flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Recommended Colleges & Target Pathways */}
      <section className="glass-panel rounded-3xl p-6 sm:p-7 border border-slate-700/60 shadow-lg">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white flex items-center justify-center font-bold text-sm shadow-[0_0_12px_rgba(99,102,241,0.4)]">
            5
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Top Accredited Institutes & Target Pathways</h2>
            <p className="text-xs text-cyan-300/80">Institutions recognized for curriculum prestige and high placement</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {blueprint.topCollegesAndPathways.map((col, idx) => (
            <div key={idx} className="p-4 glass-card rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-bold text-white">{col.name}</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 shrink-0">
                  {col.type}
                </span>
              </div>
              <p className="text-xs text-cyan-400/90">📍 {col.location}</p>
              <p className="text-xs text-slate-300 leading-relaxed">{col.features}</p>
              <button
                onClick={() => onOpenAgentWithTopic(`Admission process and cutoff for ${col.name}`)}
                className="pt-1 text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>Ask Agent About Admissions</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Career Trajectories & Salary ROI Table */}
      <section className="glass-panel rounded-3xl p-6 sm:p-7 border border-slate-700/60 shadow-lg">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white flex items-center justify-center font-bold text-sm shadow-[0_0_12px_rgba(99,102,241,0.4)]">
            6
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Career Trajectories, ROI & Compensation</h2>
            <p className="text-xs text-cyan-300/80">Real-world financial returns and seniority progression</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                <th className="pb-3 pr-4">Specialization / Role</th>
                <th className="pb-3 px-4">Starting Compensation</th>
                <th className="pb-3 px-4">Mid-Career Potential</th>
                <th className="pb-3 pl-4">Market Velocity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {blueprint.careerPathsAndROI.map((path, idx) => (
                <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
                  <td className="py-3.5 pr-4 font-bold text-white">{path.role}</td>
                  <td className="py-3.5 px-4 text-cyan-300">{path.startingPay}</td>
                  <td className="py-3.5 px-4 text-teal-300 font-bold">{path.midCareerPay}</td>
                  <td className="py-3.5 pl-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/15 text-amber-300 border border-amber-400/30">
                      {path.growth}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 10. Honest Realities & Hard Truths */}
      <section className="glass-panel rounded-3xl p-6 sm:p-7 border border-slate-700/60 shadow-lg">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-rose-600 text-white flex items-center justify-center font-bold text-sm shadow-[0_0_12px_rgba(245,158,11,0.4)]">
            7
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Honest Realities & Overcoming Hurdles</h2>
            <p className="text-xs text-amber-300/80">Unfiltered challenges, shift fatigue & proven coping mechanisms</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {blueprint.challengesAndTruths.map((item, idx) => (
            <div key={idx} className="p-4 glass-card rounded-2xl border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                <span>{item.challenge}</span>
              </span>
              <p className="text-xs text-slate-300"><strong className="text-slate-200">Reality:</strong> {item.reality}</p>
              <p className="text-xs text-cyan-200/90 pt-1 border-t border-slate-800"><strong className="text-cyan-300">Strategy:</strong> {item.strategy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Interactive FAQ Accordion */}
      <section className="glass-panel rounded-3xl p-6 sm:p-7 border border-slate-700/60 shadow-lg">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white flex items-center justify-center font-bold text-sm shadow-[0_0_12px_rgba(99,102,241,0.4)]">
              8
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Frequently Asked Questions</h2>
              <p className="text-xs text-cyan-300/80">Common queries regarding entrance, workload, and overseas licensing</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {blueprint.faqs.map((faq, idx) => {
            const isOpen = activeFaqIndex === idx;
            return (
              <div 
                key={idx}
                className="glass-card rounded-2xl border border-slate-800 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setActiveFaqIndex(isOpen ? null : idx)}
                  className="w-full p-4 text-left flex items-center justify-between gap-3 text-xs font-bold text-white hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60">
                    <p>{faq.answer}</p>
                    <button
                      onClick={() => onOpenAgentWithTopic(faq.question)}
                      className="mt-3 text-xs text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <span>Ask AI Doubt Mentor to Elaborate</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
