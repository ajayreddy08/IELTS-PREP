import { useState } from "react";
import { FLASHCARDS } from "../utils/mockData";
import { BookOpen, Volume2, Sparkles, RefreshCw, ChevronLeft, ChevronRight } from "lucide-react";

interface FlashcardDeckProps {
  onLearnVocabWord: () => void;
}

export default function FlashcardDeck({ onLearnVocabWord }: FlashcardDeckProps) {
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = FLASHCARDS[index];

  const handleNextWord = () => {
    setIsFlipped(false);
    setIndex((prev) => (prev + 1) % FLASHCARDS.length);
    onLearnVocabWord(); // triggers parent stats update to track total learned
  };

  const handlePrevWord = () => {
    setIsFlipped(false);
    setIndex((prev) => (prev - 1 + FLASHCARDS.length) % FLASHCARDS.length);
  };

  const handleSpeakSpeech = () => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentCard.word);
      // set rate slightly slower for phonetic tracking
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div id="vocab-deck-root" className="max-w-xl mx-auto space-y-8">
      
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-black text-white tracking-tight flex items-center justify-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-400" /> Academic Flashcard Desk
        </h2>
        <p className="text-xs text-slate-400">Master the high-scoring Academic Word List (AWL) necessary for Band 9 essay bands.</p>
      </div>

      {/* Interactive Flip Card Panel */}
      <div 
        onClick={() => setIsFlipped(!isFlipped)}
        className="h-80 w-full relative perspective cursor-pointer"
      >
        <div className={`w-full h-full relative duration-500 transform-style transition-transform ${
          isFlipped ? "rotate-y-180" : ""
        }`}>
          
          {/* Card Front style (shows word and class type) */}
          <div className="absolute inset-0 bg-slate-900 border border-slate-800 rounded-2xl p-8 flex flex-col justify-between items-center shadow-2xl backface-hidden">
            <div className="w-full flex justify-between items-center text-[10px] font-mono tracking-widest text-slate-500">
              <span>Card {index + 1} of {FLASHCARDS.length}</span>
              <span className="text-indigo-400 bg-indigo-500/10 py-1 px-2.5 rounded text-[9px] uppercase font-bold">{currentCard.type}</span>
            </div>

            <div className="text-center space-y-3">
              <h3 className="text-3xl font-sans font-black text-white tracking-tight">
                {currentCard.word}
              </h3>
              <p className="text-xs text-slate-500 font-mono italic">Click card to reveal visual definition</p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSpeakSpeech();
              }}
              className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-full text-indigo-400 flex items-center gap-1 cursor-pointer"
              title="Speak phonetic pronounces"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          {/* Card Back style (shows definition, example) */}
          <div className="absolute inset-0 bg-indigo-950/40 border border-indigo-500/20 rounded-2xl p-8 flex flex-col justify-between items-left shadow-2xl rotate-y-180 backface-hidden text-left overflow-y-auto">
            <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 tracking-wider">
              <span>DEFINITIONS & USAGE</span>
              <span className="text-purple-300">Click to flip back</span>
            </div>

            <div className="space-y-4 pt-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-indigo-300 tracking-widest font-bold block">Clarification definition</span>
                <p className="text-sm text-slate-200 font-serif leading-relaxed">
                  {currentCard.definition}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-indigo-300 tracking-widest font-bold block">Academic Example</span>
                <p className="text-xs text-slate-300 italic">
                  "{currentCard.example}"
                </p>
              </div>

              {currentCard.collocations && (
                <div className="space-y-1 pt-2">
                  <span className="text-[10px] font-mono uppercase text-purple-400 tracking-widest font-bold block">Collocations</span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {currentCard.collocations.map((col, cIdx) => (
                      <span key={cIdx} className="text-[10px] font-mono bg-purple-500/15 py-0.5 px-2 rounded border border-purple-500/10 text-purple-300">
                        {col}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="text-center w-full text-[10px] text-slate-500 pt-4">
              Flip back for audio pronounces options
            </div>
          </div>

        </div>
      </div>

      {/* Manual Swippers */}
      <div className="flex justify-between items-center">
        <button
          onClick={handlePrevWord}
          className="p-3 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition flex items-center gap-1 text-xs cursor-pointer font-bold"
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>
        <button
          onClick={handleNextWord}
          className="p-3 bg-indigo-600 rounded-xl hover:bg-indigo-500 text-white transition flex items-center gap-1 text-xs cursor-pointer font-bold"
        >
          Next Word <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
