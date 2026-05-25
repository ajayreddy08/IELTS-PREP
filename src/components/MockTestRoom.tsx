import { useState, useEffect } from "react";
import { Clock, Lock, Sparkles, Award, ArrowRight, ShieldAlert, CheckCircle2 } from "lucide-react";
import ListeningModule from "./ListeningModule";
import ReadingModule from "./ReadingModule";
import WritingModule from "./WritingModule";

interface MockTestRoomProps {
  onRecordMockSession: (overallBand: number) => void;
  onUnlockBadge: (badgeId: string) => void;
}

export default function MockTestRoom({ onRecordMockSession, onUnlockBadge }: MockTestRoomProps) {
  const [examStarted, setExamStarted] = useState(false);
  const [activeSegment, setActiveSegment] = useState<"Listening" | "Reading" | "Writing" | "Completed">("Listening");
  
  // Accumulated overall score
  const [moduleBands, setModuleBands] = useState<Record<string, number>>({
    Listening: 0,
    Reading: 0,
    Writing: 0,
    Speaking: 8.0 // default speaking simulation estimate
  });

  const handleStartExam = () => {
    setExamStarted(true);
    setActiveSegment("Listening");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCompleteListeningSegment = (score: number, band: number) => {
    setModuleBands((prev) => ({ ...prev, Listening: band }));
    setActiveSegment("Reading");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCompleteReadingSegment = (score: number, band: number) => {
    setModuleBands((prev) => ({ ...prev, Reading: band }));
    setActiveSegment("Writing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCompleteWritingSegment = (overallBand: number) => {
    const finalBands = { ...moduleBands, Writing: overallBand };
    setModuleBands(finalBands);
    
    // Calculate aggregate overall estimated mock test score
    const avg = (finalBands.Listening + finalBands.Reading + finalBands.Writing + finalBands.Speaking) / 4;
    // Round to nearest half-band
    const rounded = Math.round(avg * 2) / 2;
    
    setActiveSegment("Completed");
    onRecordMockSession(rounded);
    onUnlockBadge("mockExpert");
  };

  const getAggregatePredictedBand = () => {
    const avg = (moduleBands.Listening + moduleBands.Reading + moduleBands.Writing + moduleBands.Speaking) / 4;
    return Math.round(avg * 2) / 2;
  };

  return (
    <div id="mock-test-root" className="space-y-8">
      
      {!examStarted ? (
        <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-red-500 via-amber-500 to-indigo-600 animate-pulse" />
          
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 py-1 px-3.5 rounded-full inline-block">
              Continuous Exam Mode
            </span>
            <h2 className="text-3xl font-sans font-black text-white tracking-tight">Full IELTS Mock Exam Simulator</h2>
            <p className="text-sm text-slate-400 max-w-xl mx-auto">
              Test your stamina in real conditions. Navigation is semi-locked once initialized, running you through Listening, Reading, and Writing modules consecutively.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 text-xs font-mono text-slate-400 pt-4">
            <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl space-y-1">
              <span className="block text-indigo-400 font-bold uppercase">30 Mins</span>
              <span>1. Listening</span>
            </div>
            <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl space-y-1">
              <span className="block text-indigo-400 font-bold uppercase">60 Mins</span>
              <span>2. Reading</span>
            </div>
            <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl space-y-1">
              <span className="block text-indigo-400 font-bold uppercase">60 Mins</span>
              <span>3. Writing</span>
            </div>
          </div>

          <div className="bg-indigo-950/20 p-4 rounded-xl border border-indigo-500/10 text-xs text-left text-slate-300 max-w-xl mx-auto flex gap-3">
            <ShieldAlert className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div className="space-y-1 leading-relaxed">
              <strong>Rules of Attendance:</strong>
              <p>Closing tabs will break progress metrics. Do not refresh. Complete answers meticulously to receive your certified AI performance sheet.</p>
            </div>
          </div>

          <button
            onClick={handleStartExam}
            className="px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/20 transition flex items-center gap-2 mx-auto cursor-pointer"
          >
            Enter Exam Room & Lock Doors <Lock className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Locked exam-mode active visual header */}
          <div className="bg-slate-900/60 p-4 border border-red-500/20 rounded-xl flex justify-between items-center text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
              <span className="text-red-400 font-bold uppercase">🔒 SECURE EXAM RUNNING</span>
            </div>
            <div className="flex items-center gap-4 text-slate-400">
              <span className={`${activeSegment === "Listening" ? "text-indigo-400 font-bold underline" : ""}`}>Listening</span>
              <ArrowRight className="w-3 h-3 text-slate-600" />
              <span className={`${activeSegment === "Reading" ? "text-indigo-400 font-bold underline" : ""}`}>Reading</span>
              <ArrowRight className="w-3 h-3 text-slate-600" />
              <span className={`${activeSegment === "Writing" ? "text-indigo-400 font-bold underline" : ""}`}>Writing</span>
            </div>
          </div>

          <div className="space-y-8">
            {activeSegment === "Listening" && (
              <ListeningModule onCompleteListening={handleCompleteListeningSegment} />
            )}
            {activeSegment === "Reading" && (
              <ReadingModule onCompleteReading={handleCompleteReadingSegment} />
            )}
            {activeSegment === "Writing" && (
              <WritingModule onCompleteWriting={handleCompleteWritingSegment} />
            )}
            
            {activeSegment === "Completed" && (
              <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-6">
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-indigo-500/10 border border-indigo-500/20 rounded-full flex items-center justify-center">
                    <Award className="w-8 h-8 text-indigo-400" />
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl font-sans font-extrabold text-white">Full Mock Test Finished!</h3>
                  <p className="text-xs text-slate-400">Your mock sheet metrics have synchronized in the global database trends.</p>
                </div>

                {/* Score breakdown rows */}
                <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 divide-y divide-slate-900 font-mono text-xs">
                  <div className="flex justify-between py-2 text-slate-400">
                    <span>Listening Section Band:</span>
                    <strong className="text-white">Band {moduleBands.Listening}</strong>
                  </div>
                  <div className="flex justify-between py-2 text-slate-400">
                    <span>Reading Section Band:</span>
                    <strong className="text-white">Band {moduleBands.Reading}</strong>
                  </div>
                  <div className="flex justify-between py-2 text-slate-400">
                    <span>Writing Section Band:</span>
                    <strong className="text-white">Band {moduleBands.Writing}</strong>
                  </div>
                  <div className="flex justify-between py-2 text-slate-400">
                    <span>Speaking simulated Band:</span>
                    <strong className="text-white">Band {moduleBands.Speaking}</strong>
                  </div>
                  <div className="flex justify-between pt-3 text-sm border-t border-slate-800 font-sans font-bold text-indigo-300">
                    <span>Probable Cumulative Real IELTS Score:</span>
                    <span className="text-md text-white font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                      Band {getAggregatePredictedBand()} (Excellent!)
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setExamStarted(false)}
                  className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl text-xs transition cursor-pointer"
                >
                  Return to Mock lobby
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
