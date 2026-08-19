import React, { useState } from 'react';
import { 
  BookOpenText, 
  Plus, 
  Trash2, 
  Sparkles, 
  FileText, 
  Radio, 
  Layers, 
  HelpCircle, 
  BookOpen, 
  Tag, 
  Copy, 
  Check, 
  Search, 
  Filter, 
  Loader2, 
  BookmarkPlus, 
  ExternalLink, 
  ChevronRight, 
  ArrowRight,
  Sparkle
} from 'lucide-react';
import { NotebookSource, CareerBlueprint, Flashcard, AudioOverviewData } from '../types';
import { FlashcardsDeck } from './FlashcardsDeck';
import { AudioOverviewPlayer } from './AudioOverviewPlayer';

interface NotebookStudioProps {
  sources: NotebookSource[];
  onAddSource: (source: Omit<NotebookSource, 'id' | 'addedAt'>) => void;
  onDeleteSource: (id: string) => void;
  currentBlueprint: CareerBlueprint;
  onOpenAgentWithTopic: (topic: string) => void;
}

type StudioArtifactType = 'audio_overview' | 'flashcards' | 'briefing_doc' | 'study_guide' | 'faq_sheet';

export const NotebookStudio: React.FC<NotebookStudioProps> = ({
  sources,
  onAddSource,
  onDeleteSource,
  currentBlueprint,
  onOpenAgentWithTopic
}) => {
  // Source form state
  const [isAddingSource, setIsAddingSource] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newType, setNewType] = useState<NotebookSource['type']>('note');
  const [newTagInput, setNewTagInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Studio Synthesis state
  const [activeArtifact, setActiveArtifact] = useState<StudioArtifactType>('audio_overview');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  // Generated Artifacts cache
  const [flashcardsData, setFlashcardsData] = useState<Flashcard[]>([
    { front: "What are the core 10+2 subject requirements for B.Sc Nursing in India?", back: "Physics, Chemistry, Biology (PCB) and English with minimum 45-50% aggregate." },
    { front: "What is the primary international licensing exam for USA/Canada registered nurses?", back: "NCLEX-RN (National Council Licensure Examination for Registered Nurses)." },
    { front: "What is the key regulatory authority for nursing education standards in India?", back: "Indian Nursing Council (INC) alongside State Nursing Councils." },
    { front: "What is the typical clinical bedside training hour requirement during B.Sc Nursing?", back: "Minimum 1,200 to 1,500 clinical hours across multi-specialty wards and rotating internship." },
    { front: "What are BLS and ACLS certifications in clinical practice?", back: "Basic Life Support and Advanced Cardiovascular Life Support protocols." }
  ]);

  const [audioOverviewData, setAudioOverviewData] = useState<AudioOverviewData>({
    title: `Deep Dive Audio Overview: ${currentBlueprint.title}`,
    durationEstimate: "4-5 mins",
    hosts: ["Alex (Academic Strategist)", "Maya (Senior Career Mentor)"],
    dialogue: [
      { speaker: "Alex", text: `Welcome to today's NotebookLM deep dive. Today we are breaking down the end-to-end game plan for ${currentBlueprint.title}. Maya, why is this path receiving so much global attention right now?` },
      { speaker: "Maya", text: `Great question, Alex. What makes ${currentBlueprint.title} remarkable is the combination of intense human purpose, high worldwide job security, and international mobility. But as students discover, the transition from entrance exams to real-world clinical or professional mastery requires clear planning.` },
      { speaker: "Alex", text: `Exactly. Looking at our collected notes, Phase 1 is all about entrance clearance and foundational sciences. What is the single biggest trap candidates fall into?` },
      { speaker: "Maya", text: `Rote memorization instead of conceptual mastery. Once you step into hospital wards or skill labs, you are tested on real-time judgment under pressure. That's why building strong fundamentals early makes all the difference.` },
      { speaker: "Alex", text: `And looking ahead to career horizons—specializations like Critical Care, Nurse Practitioners, or overseas licensing via NCLEX-RN open up extraordinary career growth globally.` }
    ]
  });

  const [briefingDoc, setBriefingDoc] = useState<string>(
    `# Strategic Briefing Document: ${currentBlueprint.title}\n\n` +
    `## 1. Executive Summary & Market Demand\n` +
    `${currentBlueprint.bio.summary}\n\n` +
    `## 2. Core Prerequisite & Academic Baseline\n` +
    `- Academic Requirement: ${currentBlueprint.bio.prerequisites}\n` +
    `- Critical Timeline: ${currentBlueprint.bio.duration}\n` +
    `- Recommended Starting Foundation: Physics, Chemistry, Biology & English concept mastery.\n\n` +
    `## 3. High-Leverage Strategic Milestones\n` +
    currentBlueprint.milestones.map(m => `### ${m.phase}: ${m.keyOutcome}\n- Key Focus: ${m.description}\n- Core Tasks:\n${m.tasks.map(t => `  * ${t.title}`).join('\n')}`).join('\n\n') +
    `\n\n## 4. International Mobility & Long-term Yield\n` +
    `Specializing in Critical Care, Surgical, or ICU nursing offers accelerated overseas pathways (NCLEX-RN in USA/Canada, NMC-CBT in UK, AHPRA in Australia). Average global starting compensation ranges from $65,000 to $98,000 USD/year.`
  );

  const [studyGuide, setStudyGuide] = useState<string>(
    `# 6-Month Comprehensive Study Guide: ${currentBlueprint.title}\n\n` +
    `## Weekly Revision Framework\n` +
    `| Day | Focus Area | Recommended Resources |\n` +
    `| :--- | :--- | :--- |\n` +
    `| Mon & Tue | Biology & Anatomy Concepts | NCERT Vol 1 & 2 + Question Banks |\n` +
    `| Wed & Thu | Organic & Inorganic Chemistry | Standard Problem Sets & Mechanism Notes |\n` +
    `| Fri | Physics & Aptitude Speed Drills | High-yield Formula Sheets & Past Papers |\n` +
    `| Sat | Full-Length Timed Mock Exam | 180-minute speed exam simulation |\n` +
    `| Sun | Error Log Analysis & Rest | In-depth review of wrong attempts |\n\n` +
    `## Key Conceptual Focus Areas\n` +
    `- Human Physiology & Cell Biology (35% entrance weightage)\n` +
    `- Biomolecules, Organic Compounds & Stoichiometry\n` +
    `- Mechanics, Optics & Modern Physics\n` +
    `- English Comprehension & Medical Logical Reasoning`
  );

  const [faqSheet, setFaqSheet] = useState<{ q: string; a: string }[]>([
    { q: `What is the difference between B.Sc Nursing and GNM?`, a: `B.Sc Nursing is a comprehensive 4-year undergraduate degree program with high research and clinical leadership focus, eligible for international licensing immediately. GNM (General Nursing and Midwifery) is a 3-year diploma course with fewer overseas reciprocity options.` },
    { q: `Can male candidates pursue B.Sc Nursing?`, a: `Yes, all major central universities, state universities, and private institutions in India and abroad are open to male candidates, with growing worldwide demand.` },
    { q: `Is NEET-UG score compulsory for B.Sc Nursing admission?`, a: `In India, central institutions (such as AIIMS, BHU, JIPMER) and various state medical councils utilize NEET-UG scores or dedicated university-level entrance examinations (e.g., AIIMS B.Sc Nursing Entrance).` },
    { q: `How soon after graduation can I write the NCLEX-RN exam?`, a: `You can begin credential evaluation via CGFNS as soon as you receive your degree certificate and state nursing registration number.` }
  ]);

  // Handle Add Source
  const handleCreateSource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const tags = newTagInput
      .split(',')
      .map(t => t.trim().toLowerCase())
      .filter(t => t.length > 0);

    onAddSource({
      title: newTitle.trim(),
      content: newContent.trim(),
      type: newType,
      tags: tags.length > 0 ? tags : ['custom-note']
    });

    setNewTitle('');
    setNewContent('');
    setNewTagInput('');
    setIsAddingSource(false);
  };

  // Trigger AI Studio Generation
  const handleGenerateArtifact = async (type: StudioArtifactType) => {
    setIsGenerating(true);
    setActiveArtifact(type);

    try {
      const response = await fetch('/api/notebook-synthesize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sources,
          currentBlueprint,
          artifactType: type
        })
      });

      const data = await response.json();

      if (type === 'flashcards' && data.flashcards) {
        setFlashcardsData(data.flashcards);
      } else if (type === 'audio_overview' && data.audioOverview) {
        setAudioOverviewData(data.audioOverview);
      } else if (type === 'briefing_doc' && data.content) {
        setBriefingDoc(data.content);
      } else if (type === 'study_guide' && data.content) {
        setStudyGuide(data.content);
      } else if (type === 'faq_sheet' && data.faqList) {
        setFaqSheet(data.faqList);
      }
    } catch (err) {
      console.error('Synthesis error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Filter sources
  const filteredSources = sources.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag ? s.tags?.includes(selectedTag) : true;
    return matchesSearch && matchesTag;
  });

  // Extract all unique tags
  const allTags = Array.from(new Set(sources.flatMap(s => s.tags || [])));

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Studio Header Banner (Transparent Glass Studio) */}
      <div className="glass-panel p-6 sm:p-7 rounded-3xl border border-slate-700/50 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_15px_40px_rgba(0,0,0,0.5)]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <BookOpenText className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg sm:text-xl font-extrabold text-white">NotebookLM Research & Studio Intelligence</h2>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
              Auto-Synthesis
            </span>
          </div>
          <p className="text-xs sm:text-sm text-cyan-200/80 max-w-2xl leading-relaxed">
            Collect notes, syllabi, college facts, and agent answers. Auto-synthesize them into 2-host audio podcasts, study guides, flashcards, and briefing documents grounded in your data.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setIsAddingSource(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl glass-btn-primary text-white text-xs font-extrabold shadow-lg transition-all hover:scale-105 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-white" />
            <span>Add Research Source</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Studio Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Source Collector & Binder (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          
          <div className="glass-panel rounded-3xl border border-slate-700/50 p-5 shadow-lg space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                <span>📚 Collected Sources ({sources.length})</span>
              </span>
              <button
                onClick={() => setIsAddingSource(true)}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer"
              >
                + Add Note
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes & sources..."
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-900/40 border border-slate-700/60 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
              />
            </div>

            {/* Tags Bar */}
            {allTags.length > 0 && (
              <div className="flex flex-wrap gap-1 pt-1">
                <button
                  onClick={() => setSelectedTag(null)}
                  className={`text-[10px] px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                    selectedTag === null ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-900/40 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  All
                </button>
                {allTags.map((tag, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                    className={`text-[10px] px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                      selectedTag === tag ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-amber-500/10 text-amber-300 border border-amber-400/30 hover:bg-amber-500/20'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            )}

            {/* Source Items Scrollable List */}
            <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1 pt-1">
              {filteredSources.map((source) => (
                <div
                  key={source.id}
                  className="p-3.5 glass-card rounded-2xl border border-slate-700/40 transition-all text-xs space-y-1.5 group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-bold text-white leading-snug line-clamp-2">
                      {source.title}
                    </h4>
                    <button
                      onClick={() => onDeleteSource(source.id)}
                      className="text-slate-500 hover:text-red-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      title="Delete source"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-slate-300 line-clamp-3 leading-relaxed text-[11px]">
                    {source.content}
                  </p>

                  <div className="flex flex-wrap items-center gap-1 pt-1">
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                      {source.type}
                    </span>
                    {source.tags?.map((t, i) => (
                      <span key={i} className="text-[10px] text-slate-400">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              {filteredSources.length === 0 && (
                <div className="p-6 text-center text-slate-400 text-xs">
                  No sources match your filter.
                </div>
              )}
            </div>
          </div>

          {/* Add Source Modal / Inline Card */}
          {isAddingSource && (
            <div className="glass-panel p-5 rounded-3xl border border-cyan-500/40 shadow-2xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">Add New Source Note</span>
                <button
                  onClick={() => setIsAddingSource(false)}
                  className="text-slate-400 hover:text-white text-xs cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              <form onSubmit={handleCreateSource} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Source Title (e.g. AIIMS Cutoff 2025)"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                />

                <div className="flex gap-2">
                  <select
                    value={newType}
                    onChange={(e: any) => setNewType(e.target.value)}
                    className="px-2.5 py-2 rounded-xl bg-slate-900/60 border border-slate-700 text-xs text-slate-200"
                  >
                    <option value="note">📝 Personal Note</option>
                    <option value="syllabus">📑 Syllabus / Exam Sheet</option>
                    <option value="college_info">🏛️ College / Cutoff</option>
                    <option value="qa">❓ Q&A Grounding</option>
                    <option value="url">🔗 Web Reference</option>
                  </select>

                  <input
                    type="text"
                    placeholder="Tags (e.g. cutoff, aiims, pcb)"
                    value={newTagInput}
                    onChange={(e) => setNewTagInput(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl glass-input text-xs"
                  />
                </div>

                <textarea
                  required
                  rows={4}
                  placeholder="Paste details, syllabus topics, notes, or stats here..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-xs"
                />

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl glass-btn-primary font-bold text-xs shadow-md cursor-pointer"
                >
                  Save to Binder
                </button>
              </form>
            </div>
          )}

        </div>

        {/* Right Column: Studio Synthesis Suite (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Artifact Switcher Tabs */}
          <div className="glass-panel p-2 rounded-2xl border border-slate-700/50 flex flex-wrap items-center gap-1.5 shadow-md">
            
            <button
              onClick={() => setActiveArtifact('audio_overview')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeArtifact === 'audio_overview'
                  ? 'bg-indigo-600/40 text-white border border-indigo-400/50 shadow-[0_0_15px_rgba(99,102,241,0.4)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <Radio className="w-3.5 h-3.5 text-cyan-300" />
              <span>Audio Deep Dive</span>
            </button>

            <button
              onClick={() => setActiveArtifact('flashcards')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeArtifact === 'flashcards'
                  ? 'bg-indigo-600/40 text-white border border-indigo-400/50 shadow-[0_0_15px_rgba(99,102,241,0.4)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              <span>Flashcard Deck ({flashcardsData.length})</span>
            </button>

            <button
              onClick={() => setActiveArtifact('briefing_doc')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeArtifact === 'briefing_doc'
                  ? 'bg-indigo-600/40 text-white border border-indigo-400/50 shadow-[0_0_15px_rgba(99,102,241,0.4)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Briefing Doc</span>
            </button>

            <button
              onClick={() => setActiveArtifact('study_guide')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeArtifact === 'study_guide'
                  ? 'bg-indigo-600/40 text-white border border-indigo-400/50 shadow-[0_0_15px_rgba(99,102,241,0.4)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-teal-400" />
              <span>Study Guide</span>
            </button>

            <button
              onClick={() => setActiveArtifact('faq_sheet')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeArtifact === 'faq_sheet'
                  ? 'bg-indigo-600/40 text-white border border-indigo-400/50 shadow-[0_0_15px_rgba(99,102,241,0.4)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-amber-300" />
              <span>FAQ Sheet</span>
            </button>

            <div className="ml-auto pr-1">
              <button
                onClick={() => handleGenerateArtifact(activeArtifact)}
                disabled={isGenerating}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold hover:bg-amber-500/30 transition-all cursor-pointer shadow-sm disabled:opacity-50"
                title="Regenerate this artifact with latest source notes"
              >
                {isGenerating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">Regenerate from Sources</span>
              </button>
            </div>
          </div>

          {/* Active Artifact Workspace */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-700/50 min-h-[460px] shadow-xl">
            
            {/* 1. AUDIO OVERVIEW PODCAST PLAYER */}
            {activeArtifact === 'audio_overview' && (
              <AudioOverviewPlayer
                data={audioOverviewData}
                onAskAgentQuestion={(prompt) => onOpenAgentWithTopic(prompt)}
              />
            )}

            {/* 2. FLASHCARD DECK (3D FLIP) */}
            {activeArtifact === 'flashcards' && (
              <FlashcardsDeck
                flashcards={flashcardsData}
                careerTitle={currentBlueprint.title}
                onAskAgent={(card) => onOpenAgentWithTopic(`Can you explain the flashcard concept: "${card.front}"? Answer given is "${card.back}".`)}
              />
            )}

            {/* 3. BRIEFING DOCUMENT */}
            {activeArtifact === 'briefing_doc' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <h3 className="text-sm font-extrabold text-white">Executive Briefing Document</h3>
                    <p className="text-xs text-cyan-300/80">Synthesized from {sources.length} sources</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(briefingDoc)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900/60 border border-slate-700 text-xs text-slate-200 hover:text-white cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Doc'}</span>
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/40 border border-slate-800 text-xs leading-relaxed text-slate-200 whitespace-pre-line font-mono max-h-[500px] overflow-y-auto">
                  {briefingDoc}
                </div>
              </div>
            )}

            {/* 4. STUDY GUIDE */}
            {activeArtifact === 'study_guide' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <h3 className="text-sm font-extrabold text-white">6-Month Structured Study Timetable</h3>
                    <p className="text-xs text-cyan-300/80">Tailored to syllabus requirements</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(studyGuide)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900/60 border border-slate-700 text-xs text-slate-200 hover:text-white cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Guide'}</span>
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/40 border border-slate-800 text-xs leading-relaxed text-slate-200 whitespace-pre-line max-h-[500px] overflow-y-auto">
                  {studyGuide}
                </div>
              </div>
            )}

            {/* 5. FAQ SHEET */}
            {activeArtifact === 'faq_sheet' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <h3 className="text-sm font-extrabold text-white">Admissions & Career FAQ Matrix</h3>
                    <p className="text-xs text-cyan-300/80">Frequently asked questions cleared</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {faqSheet.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-2xl glass-card border border-slate-700/50 space-y-1.5">
                      <h4 className="font-bold text-white text-xs flex items-center gap-2">
                        <span className="text-amber-400 font-extrabold">Q:</span>
                        <span>{item.q}</span>
                      </h4>
                      <p className="text-slate-300 text-xs leading-relaxed pl-5">
                        {item.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};
