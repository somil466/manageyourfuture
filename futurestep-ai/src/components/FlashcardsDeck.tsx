import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  RotateCw, 
  Sparkles, 
  Check, 
  X, 
  Shuffle, 
  Layers,
  BookOpen
} from 'lucide-react';
import { Flashcard } from '../types';

interface FlashcardsDeckProps {
  cards: Flashcard[];
}

export const FlashcardsDeck: React.FC<FlashcardsDeckProps> = ({ cards }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [deck, setDeck] = useState<Flashcard[]>(cards);
  const [mastered, setMastered] = useState<Record<number, boolean>>({});

  if (!deck || deck.length === 0) {
    return (
      <div className="p-8 text-center glass-card rounded-3xl border border-emerald-500/25">
        <BookOpen className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
        <p className="text-sm font-semibold text-white">No flashcards generated yet.</p>
        <p className="text-xs text-emerald-300/70">Click "Generate Flashcards" above to synthesize study cards from your blueprint & notes.</p>
      </div>
    );
  }

  const currentCard = deck[currentIndex];
  const masteredCount = Object.values(mastered).filter(Boolean).length;

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % deck.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    const shuffled = [...deck].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCurrentIndex(0);
  };

  const toggleMastered = (idx: number) => {
    setMastered(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  return (
    <div className="max-w-xl mx-auto space-y-4">
      
      {/* Header bar */}
      <div className="flex items-center justify-between text-xs font-semibold text-emerald-300/80 px-2">
        <div className="flex items-center gap-2">
          <span>Card {currentIndex + 1} of {deck.length}</span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            {masteredCount} Mastered
          </span>
        </div>

        <button
          onClick={handleShuffle}
          className="flex items-center gap-1 text-slate-300 hover:text-amber-300 text-xs transition-colors"
        >
          <Shuffle className="w-3.5 h-3.5" />
          <span>Shuffle Deck</span>
        </button>
      </div>

      {/* 3D Flashcard Container (Glowing Glass) */}
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className="relative h-64 sm:h-72 w-full rounded-3xl cursor-pointer select-none transition-all duration-300 transform perspective-1000 shadow-2xl hover:scale-[1.01]"
      >
        <div className={`w-full h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between border text-center transition-all ${
          isFlipped 
            ? 'glass-card bg-gradient-to-br from-emerald-950/80 to-slate-950 text-white border-emerald-400/50 shadow-[0_0_30px_rgba(52,211,153,0.25)]' 
            : 'glass-panel text-white border-emerald-500/30 shadow-[0_0_20px_rgba(0,0,0,0.5)]'
        }`}>
          
          {/* Card Top Label */}
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
            <span className={isFlipped ? 'text-amber-300' : 'text-emerald-300'}>
              {isFlipped ? '💡 High-Yield Key Answer' : '❓ Concept & Prompt'}
            </span>
            <span className="text-emerald-400/80 flex items-center gap-1">
              <RotateCw className="w-3 h-3" />
              <span>Tap to flip</span>
            </span>
          </div>

          {/* Card Center Content */}
          <div className="my-auto px-4">
            <p className={`text-base sm:text-lg font-bold leading-relaxed ${
              isFlipped ? 'text-white font-medium' : 'text-slate-100'
            }`}>
              {isFlipped ? currentCard.back : currentCard.front}
            </p>
          </div>

          {/* Card Bottom status */}
          <div className="text-[11px] text-emerald-300/60">
            {isFlipped ? 'Verified syllabus note' : 'Test your conceptual recall'}
          </div>

        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={handlePrev}
          className="flex items-center gap-1 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-emerald-500/30 text-xs font-bold text-slate-200 transition-colors"
        >
          <ChevronLeft className="w-4 h-4 text-emerald-400" />
          <span>Previous</span>
        </button>

        <button
          onClick={() => toggleMastered(currentIndex)}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            mastered[currentIndex]
              ? 'glass-btn-primary text-slate-950 shadow-md'
              : 'glass-card border border-emerald-500/30 text-slate-200 hover:bg-emerald-950/40'
          }`}
        >
          <Check className="w-3.5 h-3.5" />
          <span>{mastered[currentIndex] ? 'Mastered!' : 'Mark as Mastered'}</span>
        </button>

        <button
          onClick={handleNext}
          className="flex items-center gap-1 px-4 py-2.5 rounded-xl bg-emerald-500/25 hover:bg-emerald-500/40 border border-emerald-400/40 text-xs font-bold text-emerald-200 shadow-md transition-colors"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4 text-emerald-400" />
        </button>
      </div>

    </div>
  );
};
