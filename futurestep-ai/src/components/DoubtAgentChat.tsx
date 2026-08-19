import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Sparkles, 
  BrainCircuit, 
  BookOpenText, 
  Volume2, 
  VolumeX, 
  Mic, 
  MicOff, 
  Trash2, 
  BookmarkPlus, 
  Copy, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Loader2, 
  ArrowRight,
  ShieldAlert,
  Lightbulb,
  TreePine,
  Sparkle
} from 'lucide-react';
import { ChatMessage, CareerBlueprint, NotebookSource } from '../types';

interface DoubtAgentChatProps {
  messages: ChatMessage[];
  onSendMessage: (text: string, deepThinking: boolean) => Promise<void>;
  onClearChat: () => void;
  currentBlueprint: CareerBlueprint;
  notebookSources: NotebookSource[];
  onAddNoteToNotebook: (title: string, content: string, type: any) => void;
  presetQuestion?: string | null;
  onClearPresetQuestion?: () => void;
}

export const DoubtAgentChat: React.FC<DoubtAgentChatProps> = ({
  messages,
  onSendMessage,
  onClearChat,
  currentBlueprint,
  notebookSources,
  onAddNoteToNotebook,
  presetQuestion,
  onClearPresetQuestion
}) => {
  const [inputText, setInputText] = useState('');
  const [deepThinkingMode, setDeepThinkingMode] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [expandedThoughts, setExpandedThoughts] = useState<Record<string, boolean>>({});

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<any>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  // Handle Preset Question from other tabs
  useEffect(() => {
    if (presetQuestion) {
      setInputText(presetQuestion);
      if (onClearPresetQuestion) onClearPresetQuestion();
    }
  }, [presetQuestion, onClearPresetQuestion]);

  // Initialize Speech Recognition if supported
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInputText((prev) => (prev ? `${prev} ${transcript}` : transcript));
          setIsListening(false);
        };

        recognition.onerror = () => setIsListening(false);
        recognition.onend = () => setIsListening(false);
        recognitionRef.current = recognition;
      }
    }
  }, []);

  const handleToggleListening = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (e) {
        console.error('Speech recognition error:', e);
      }
    }
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || isSending) return;

    const query = inputText.trim();
    setInputText('');
    setIsSending(true);

    try {
      await onSendMessage(query, deepThinkingMode);
    } finally {
      setIsSending(false);
    }
  };

  const handleCopy = (id: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeak = (id: string, text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
    } else {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      window.speechSynthesis.speak(utterance);
      setSpeakingId(id);
    }
  };

  const toggleThought = (msgId: string) => {
    setExpandedThoughts((prev) => ({ ...prev, [msgId]: !prev[msgId] }));
  };

  const quickDoubts = [
    `What are the realistic salary numbers for ${currentBlueprint.title}?`,
    `How hard is the entrance exam compared to NEET/CET?`,
    `Can I settle abroad (US/UK/Canada) with ${currentBlueprint.title}?`,
    `What is the best 6-month daily study timetable for this?`,
    `Is math strictly required if I took PCB in 12th grade?`
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] min-h-[580px] max-w-5xl mx-auto glass-panel rounded-3xl border border-slate-700/50 shadow-[0_20px_60px_rgba(0,0,0,0.7)] overflow-hidden backdrop-blur-xl">
      
      {/* 1. Header Bar (Transparent Glass Bar) */}
      <div className="bg-slate-950/40 backdrop-blur-2xl border-b border-slate-800/80 px-6 py-4 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-cyan-500 to-teal-400 flex items-center justify-center text-white shadow-[0_0_15px_rgba(99,102,241,0.4)] border border-indigo-400/40">
            <BrainCircuit className="w-5 h-5 text-white" />
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-cyan-400 rounded-full border-2 border-slate-950" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-extrabold text-white">
                Doubt & Career Mentor Agent
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 shadow-[0_0_8px_rgba(99,102,241,0.2)]">
                GPT Deep Reasoning
              </span>
            </div>
            <p className="text-xs text-cyan-300/80">
              Grounded on <strong className="text-slate-200">{currentBlueprint.title}</strong> & {notebookSources.length} NotebookLM sources
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Deep Thinking Mode Toggle */}
          <button
            onClick={() => setDeepThinkingMode(!deepThinkingMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
              deepThinkingMode
                ? 'bg-indigo-500/20 text-indigo-200 border-indigo-400/40 shadow-[0_0_12px_rgba(99,102,241,0.3)]'
                : 'bg-slate-900/40 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
            title="Toggle GPT High-Level Reasoning Trace"
          >
            <Sparkles className={`w-3.5 h-3.5 ${deepThinkingMode ? 'text-amber-400 animate-pulse' : 'text-slate-500'}`} />
            <span className="hidden sm:inline">High-Level Reasoning</span>
            <span className="sm:hidden">Thinking</span>
          </button>

          {/* Clear Chat */}
          <button
            onClick={onClearChat}
            className="p-2 text-slate-400 hover:text-red-400 rounded-xl hover:bg-slate-900/40 transition-colors cursor-pointer"
            title="Clear Chat History"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. Messages List (Transparent Scrollable Glass Stream) */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-slate-950/20 backdrop-blur-md">
        
        {/* Welcome Card if chat empty */}
        {messages.length <= 1 && (
          <div className="glass-card rounded-2xl p-5 border border-slate-700/50 space-y-3 max-w-2xl mx-auto shadow-lg">
            <div className="flex items-center gap-2 text-cyan-300 font-bold text-xs uppercase tracking-wider">
              <Lightbulb className="w-4 h-4 text-amber-300" />
              <span>Ask Any Doubt Freely — I am Here to Guide You</span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              I can assist with cutoffs, syllabus breakdowns, study schedules, shift-work realities, NCLEX/international licensing, college rankings, or emotional reassurance for <strong className="text-white">{currentBlueprint.title}</strong>.
            </p>

            <div className="space-y-1.5 pt-2">
              <span className="text-[11px] font-bold text-slate-400 block">Popular Questions:</span>
              <div className="flex flex-wrap gap-1.5">
                {quickDoubts.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setInputText(q);
                    }}
                    className="text-left text-xs px-3 py-1.5 rounded-xl bg-slate-900/40 hover:bg-indigo-950/40 border border-slate-700/60 text-cyan-200 font-medium transition-all hover:border-cyan-400/50 cursor-pointer"
                  >
                    ✦ {q}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Message Stream */}
        {messages.map((msg) => {
          const isModel = msg.role === 'model';

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isModel ? 'items-start' : 'items-end'}`}
            >
              <div
                className={`relative max-w-[85%] sm:max-w-[78%] rounded-2xl p-4 sm:p-5 text-xs sm:text-sm leading-relaxed transition-all shadow-md ${
                  isModel
                    ? 'glass-card border border-slate-700/50 text-slate-100'
                    : 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-medium border border-indigo-400/40 shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                }`}
              >
                {/* AI Header with Role Badge */}
                {isModel && (
                  <div className="flex items-center justify-between gap-3 mb-2.5 pb-2 border-b border-slate-700/50 text-[11px]">
                    <div className="flex items-center gap-1.5 font-bold text-cyan-300">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                      <span>Career Intelligence Agent</span>
                    </div>

                    <div className="flex items-center gap-1 text-slate-400">
                      <span>{msg.timestamp}</span>
                    </div>
                  </div>
                )}

                {/* Deep Thinking Collapsible Block (High-Level Reasoning) */}
                {isModel && msg.thoughtProcess && (
                  <div className="mb-3 rounded-xl bg-slate-950/50 border border-indigo-500/25 overflow-hidden">
                    <button
                      onClick={() => toggleThought(msg.id)}
                      className="w-full px-3 py-2 text-left flex items-center justify-between text-[11px] font-bold text-indigo-300 hover:bg-slate-900/50 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5">
                        <BrainCircuit className="w-3.5 h-3.5 text-indigo-400" />
                        <span>High-Level Reasoning Chain ({msg.thoughtProcess.length} chars analyzed)</span>
                      </span>
                      {expandedThoughts[msg.id] ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>
                    
                    {expandedThoughts[msg.id] && (
                      <div className="p-3 text-[11px] text-slate-300 border-t border-slate-800 font-mono bg-slate-950/60 leading-relaxed whitespace-pre-line">
                        {msg.thoughtProcess}
                      </div>
                    )}
                  </div>
                )}

                {/* Message Text Content */}
                <div className="whitespace-pre-line leading-relaxed">
                  {msg.content}
                </div>

                {/* Grounded Source Citations if present */}
                {isModel && msg.sourceCitations && msg.sourceCitations.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-slate-700/50">
                    <span className="text-[10px] font-bold text-slate-400 block mb-1 uppercase tracking-wider">
                      Referenced Intelligence Sources:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.sourceCitations.map((src, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded-lg bg-indigo-500/20 text-indigo-200 border border-indigo-400/30">
                          📌 {src}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Bar on Model Responses */}
                {isModel && (
                  <div className="mt-3 pt-2 border-t border-slate-700/50 flex items-center justify-between text-[11px] text-slate-400">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleSpeak(msg.id, msg.content)}
                        className={`flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-slate-800/60 transition-colors cursor-pointer ${
                          speakingId === msg.id ? 'text-cyan-300 font-bold bg-cyan-950/40' : 'hover:text-slate-200'
                        }`}
                        title="Read out response aloud"
                      >
                        {speakingId === msg.id ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        <span>{speakingId === msg.id ? 'Stop Voice' : 'Read Aloud'}</span>
                      </button>

                      <button
                        onClick={() => handleCopy(msg.id, msg.content)}
                        className="flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-slate-800/60 hover:text-slate-200 transition-colors cursor-pointer"
                        title="Copy text"
                      >
                        {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    <button
                      onClick={() => onAddNoteToNotebook(
                        `Agent Note: ${currentBlueprint.title}`,
                        msg.content,
                        'qa'
                      )}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-400/30 hover:bg-amber-500/25 transition-all cursor-pointer shadow-sm"
                      title="Save answer to NotebookLM Studio"
                    >
                      <BookmarkPlus className="w-3.5 h-3.5" />
                      <span>Save to NotebookLM</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Follow-up Question Chips below Model */}
              {isModel && msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5 max-w-[85%]">
                  {msg.suggestedFollowUps.map((chip, idx) => (
                    <button
                      key={idx}
                      onClick={() => setInputText(chip)}
                      className="text-[11px] px-2.5 py-1 rounded-xl bg-slate-900/60 hover:bg-indigo-950/40 border border-slate-700/60 text-cyan-200 font-medium transition-all hover:border-cyan-400/50 flex items-center gap-1 cursor-pointer"
                    >
                      <span>{chip}</span>
                      <ArrowRight className="w-2.5 h-2.5 text-cyan-400" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Typing / Reasoning Skeleton */}
        {isSending && (
          <div className="flex items-start gap-3 glass-card max-w-[70%] rounded-2xl p-4 border border-slate-700/50 animate-pulse">
            <div className="w-7 h-7 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-400/40">
              <Loader2 className="w-4 h-4 text-cyan-300 animate-spin" />
            </div>
            <div className="space-y-1.5 flex-1">
              <span className="text-xs font-bold text-cyan-300">
                Agent is synthesizing reasoning chains & NotebookLM sources...
              </span>
              <div className="h-2 bg-slate-800 rounded-full w-4/5" />
              <div className="h-2 bg-slate-800 rounded-full w-3/5" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 3. Input Console (Transparent Glass Input Bar) */}
      <form onSubmit={handleSend} className="p-4 bg-slate-950/40 backdrop-blur-2xl border-t border-slate-800/80 flex items-center gap-2 shrink-0">
        
        {/* Voice Input Button */}
        <button
          type="button"
          onClick={handleToggleListening}
          className={`p-3 rounded-2xl border transition-all cursor-pointer ${
            isListening
              ? 'bg-rose-500/30 border-rose-400 text-rose-300 animate-pulse shadow-[0_0_15px_rgba(244,63,94,0.4)]'
              : 'bg-slate-900/50 border-slate-700 text-slate-400 hover:text-cyan-300 hover:border-cyan-400'
          }`}
          title="Voice query via microphone"
        >
          {isListening ? <MicOff className="w-4 h-4 text-rose-300" /> : <Mic className="w-4 h-4" />}
        </button>

        {/* Text Input */}
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={`Ask about ${currentBlueprint.title}, entrance cutoff, daily routine, or salary...`}
          className="flex-1 px-4 py-3 rounded-2xl glass-input text-xs sm:text-sm placeholder:text-slate-500 focus:outline-none"
        />

        {/* Send Button */}
        <button
          type="submit"
          disabled={!inputText.trim() || isSending}
          className="px-5 py-3 rounded-2xl glass-btn-primary font-bold text-xs sm:text-sm shadow-xl flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
        >
          <span>Send</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>

    </div>
  );
};
