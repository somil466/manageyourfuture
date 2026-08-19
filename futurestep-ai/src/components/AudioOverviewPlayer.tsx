import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  Radio, 
  Sparkles, 
  User, 
  Headphones,
  FastForward,
  Leaf
} from 'lucide-react';
import { AudioOverviewData } from '../types';

interface AudioOverviewPlayerProps {
  data: AudioOverviewData;
}

export const AudioOverviewPlayer: React.FC<AudioOverviewPlayerProps> = ({ data }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTurnIndex, setCurrentTurnIndex] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const dialogue = data.dialogue || [];

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const speakTurn = (index: number) => {
    if (!synthRef.current || index >= dialogue.length) {
      setIsPlaying(false);
      return;
    }

    synthRef.current.cancel();
    const turn = dialogue[index];
    const utterance = new SpeechSynthesisUtterance(turn.text);
    
    // Voice tuning for Alex vs Maya
    const isAlex = turn.speaker.toLowerCase().includes('alex');
    utterance.pitch = isAlex ? 0.95 : 1.15;
    utterance.rate = playbackRate;

    // Pick appropriate voices if available
    const voices = synthRef.current.getVoices();
    if (voices.length > 0) {
      if (isAlex) {
        const maleVoice = voices.find(v => v.name.toLowerCase().includes('david') || v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('alex') || v.lang.startsWith('en'));
        if (maleVoice) utterance.voice = maleVoice;
      } else {
        const femaleVoice = voices.find(v => v.name.toLowerCase().includes('zira') || v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('samantha') || v.name.toLowerCase().includes('victoria'));
        if (femaleVoice) utterance.voice = femaleVoice;
      }
    }

    utterance.onend = () => {
      if (index + 1 < dialogue.length) {
        setCurrentTurnIndex(index + 1);
        speakTurn(index + 1);
      } else {
        setIsPlaying(false);
        setCurrentTurnIndex(0);
      }
    };

    utterance.onerror = () => {
      setIsPlaying(false);
    };

    utteranceRef.current = utterance;
    synthRef.current.speak(utterance);
  };

  const handlePlayToggle = () => {
    if (!synthRef.current) {
      alert('Speech synthesis is not supported in this browser.');
      return;
    }

    if (isPlaying) {
      synthRef.current.cancel();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      speakTurn(currentTurnIndex);
    }
  };

  const handleReset = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    setIsPlaying(false);
    setCurrentTurnIndex(0);
  };

  const handleSelectTurn = (idx: number) => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    setCurrentTurnIndex(idx);
    setIsPlaying(true);
    speakTurn(idx);
  };

  const cycleSpeed = () => {
    const speeds = [1.0, 1.25, 1.5];
    const nextIdx = (speeds.indexOf(playbackRate) + 1) % speeds.length;
    const nextRate = speeds[nextIdx];
    setPlaybackRate(nextRate);
    if (isPlaying) {
      speakTurn(currentTurnIndex);
    }
  };

  return (
    <div className="max-w-3xl mx-auto glass-panel text-white rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.6)] border border-emerald-500/30">
      
      {/* Player Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-emerald-500/20">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30 flex items-center gap-1 shadow-[0_0_10px_rgba(251,191,36,0.2)]">
              <Radio className="w-3 h-3 animate-pulse text-amber-400" />
              <span>NotebookLM 2-Host Deep Dive</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">
              ~{data.durationEstimate || '4 mins'}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-white">
            {data.title || 'Career Masterclass & Blueprint Overview'}
          </h3>
          <p className="text-xs text-emerald-200/80 mt-1">
            Featuring <strong className="text-amber-300 font-semibold">Alex</strong> (Academic Strategist) & <strong className="text-emerald-300 font-semibold">Maya</strong> (Senior Career Mentor)
          </p>
        </div>

        {/* Playback Controls Box */}
        <div className="flex items-center gap-3 glass-card px-4 py-2 rounded-2xl border border-emerald-500/30 shrink-0 shadow-lg">
          <button
            onClick={handleReset}
            className="p-2 text-slate-400 hover:text-white rounded-xl transition-colors"
            title="Restart from beginning"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={handlePlayToggle}
            className="w-12 h-12 rounded-2xl glass-btn-primary text-slate-950 flex items-center justify-center font-bold shadow-[0_0_20px_rgba(52,211,153,0.4)] transition-all transform hover:scale-105"
            title={isPlaying ? 'Pause' : 'Play Audio Overview'}
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
          </button>

          <button
            onClick={cycleSpeed}
            className="px-2.5 py-1 text-xs font-bold text-emerald-200 hover:text-white bg-slate-900/60 hover:bg-slate-900 border border-emerald-500/30 rounded-xl transition-colors"
            title="Playback Speed"
          >
            {playbackRate}x
          </button>
        </div>
      </div>

      {/* Animated Waveform Visualizer (Bioluminescent Glow) */}
      <div className="my-5 flex items-center justify-center gap-1.5 h-10 px-4 bg-slate-950/60 rounded-2xl border border-emerald-500/20">
        {[40, 65, 30, 85, 55, 95, 45, 70, 35, 90, 60, 40, 80, 50, 75, 30, 85, 65, 45, 90, 60, 30].map((h, i) => (
          <div
            key={i}
            className={`w-1.5 rounded-full transition-all duration-300 ${
              isPlaying ? 'bg-gradient-to-t from-emerald-500 to-amber-300 shadow-[0_0_8px_#34d399]' : 'bg-slate-700'
            }`}
            style={{
              height: isPlaying ? `${Math.max(20, (h * Math.sin(Date.now() / 200 + i)) % 100)}%` : '20%'
            }}
          />
        ))}
      </div>

      {/* Synced Dialogue Transcript Box */}
      <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
        <span className="text-[11px] font-bold text-emerald-300/80 uppercase tracking-wider block mb-1">
          Interactive Audio Script (Click any turn to play):
        </span>

        {dialogue.map((turn, idx) => {
          const isActive = currentTurnIndex === idx && isPlaying;
          const isAlex = turn.speaker.toLowerCase().includes('alex');

          return (
            <div
              key={idx}
              onClick={() => handleSelectTurn(idx)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                isActive
                  ? 'glass-card bg-emerald-950/60 border-amber-400/80 shadow-[0_0_20px_rgba(251,191,36,0.2)] transform translate-x-1'
                  : 'glass-card border-emerald-500/15 hover:border-emerald-400/40'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className={`text-xs font-bold ${
                  isAlex ? 'text-amber-300' : 'text-emerald-300'
                }`}>
                  🎙️ {turn.speaker}
                </span>
                {isActive && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 animate-pulse shadow-[0_0_8px_#fbbf24]">
                    Speaking Now
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {turn.text}
              </p>
            </div>
          );
        })}
      </div>

    </div>
  );
};
