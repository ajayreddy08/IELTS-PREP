import { useState, useEffect } from "react";
import { CURATED_LISTENING_EXAMS } from "../utils/mockData";
import { Volume2, Play, Pause, Square, Info, CheckCircle2, Award, Clock, HelpCircle, AlertTriangle } from "lucide-react";

interface ListeningModuleProps {
  onCompleteListening: (score: number, band: number) => void;
}

export default function ListeningModule({ onCompleteListening }: ListeningModuleProps) {
  const [selectedExamId, setSelectedExamId] = useState("listening-library");
  const [exam, setExam] = useState(CURATED_LISTENING_EXAMS[0]);

  const [gapAnswers, setGapAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(1800); // 30 mins
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Audio simulation states
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [synth, setSynth] = useState<SpeechSynthesis | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [audioProgress, setAudioProgress] = useState(0);

  // Feedback states
  const [submitted, setSubmitted] = useState(false);
  const [scoreResult, setScoreResult] = useState<{ score: number; band: number } | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      setSynth(window.speechSynthesis);
      const loadVoices = () => {
        setVoices(window.speechSynthesis.getVoices());
      };
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  useEffect(() => {
    const found = CURATED_LISTENING_EXAMS.find((e) => e.id === selectedExamId);
    if (found) {
      setExam(found);
    }
    setGapAnswers({});
    setSubmitted(false);
    setScoreResult(null);
    setAudioError(null);
    setTimeLeft(1800);
    setIsTimerRunning(false);
    handleStopAudio();
  }, [selectedExamId]);

  // Audio play/pause synthesis orchestration
  const handlePlayAudio = () => {
    if (!synth) {
      setAudioError("Text to speech audio synthesis is not supported on this browser context.");
      return;
    }
    
    if (isPlayingAudio) {
      synth.pause();
      setIsPlayingAudio(false);
      setIsTimerRunning(false);
    } else {
      if (synth.paused) {
        synth.resume();
      } else {
        synth.cancel();
        
        // Split transcript into speakable pieces
        const lines = exam.transcript.split("\n");
        let activeLineIndex = 0;

        const speakNextLine = () => {
          if (activeLineIndex >= lines.length) {
            setIsPlayingAudio(false);
            setAudioProgress(100);
            return;
          }

          const currentLine = lines[activeLineIndex].replace(/Student:|Librarian:|Speaker:/g, "").trim();
          if (!currentLine) {
            activeLineIndex++;
            speakNextLine();
            return;
          }

          const utterance = new SpeechSynthesisUtterance(currentLine);
          
          // Attempt to assign appropriate accent voice
          const targetAccent = exam.accent.toLowerCase();
          let chosenVoice = null;

          if (targetAccent.includes("australian")) {
            chosenVoice = voices.find(v => v.lang.includes("AU") || v.voiceURI.includes("Australia")) || null;
          } else if (targetAccent.includes("british")) {
            chosenVoice = voices.find(v => v.lang.includes("GB") || v.voiceURI.includes("United Kingdom") || v.voiceURI.includes("UK")) || null;
          }

          if (chosenVoice) {
            utterance.voice = chosenVoice;
          }
          
          utterance.rate = 0.9; // Normal slightly slower speaking rate for clarity in testing
          utterance.pitch = 1.0;

          utterance.onend = () => {
            activeLineIndex++;
            setAudioProgress(Math.floor((activeLineIndex / lines.length) * 100));
            speakNextLine();
          };

          utterance.onerror = () => {
            setIsPlayingAudio(false);
          };

          synth.speak(utterance);
        };

        speakNextLine();
      }
      setIsPlayingAudio(true);
      setIsTimerRunning(true);
    }
  };

  const handleStopAudio = () => {
    if (synth) {
      synth.cancel();
    }
    setIsPlayingAudio(false);
    setAudioProgress(0);
    setIsTimerRunning(false);
  };

  // Timer tick down
  useEffect(() => {
    if (!isTimerRunning || timeLeft <= 0 || submitted) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft, submitted]);

  const evaluateListeningAnswers = () => {
    handleStopAudio();
    setIsTimerRunning(false);
    
    let correct = 0;
    exam.questions.forEach((q) => {
      const userAns = (gapAnswers[q.id] || "").trim().toLowerCase();
      const actualAns = q.correctAnswer.toLowerCase();
      if (userAns === actualAns) {
        correct += 1;
      }
    });

    // Approximate IELTS band based on correct answers (Mini exam scale: out of 5/4)
    const pct = correct / exam.questions.length;
    let band = 6.0;
    if (pct >= 0.9) band = 9.0;
    else if (pct >= 0.8) band = 8.5;
    else if (pct >= 0.7) band = 8.0;
    else if (pct >= 0.5) band = 7.0;
    else band = 6.0;

    setScoreResult({ score: correct, band });
    setSubmitted(true);
    onCompleteListening(correct, band);
  };

  return (
    <div id="listening-root" className="space-y-8">
      
      {/* Listening menu selection header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/60 p-5 rounded-xl border border-slate-800">
        <div className="space-y-1">
          <h2 className="text-xl font-bold font-sans text-white flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-indigo-400" /> Listening Section Practice
          </h2>
          <p className="text-xs text-slate-400">Adapt to foreign vocal tones (UK, Australia) during target gap fill testing.</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-400">Exam Node:</span>
          <select
            className="bg-slate-950 border border-slate-800 text-slate-200 text-xs py-1.5 px-3 rounded-lg outline-none max-w-xs cursor-pointer"
            value={selectedExamId}
            onChange={(e) => setSelectedExamId(e.target.value)}
          >
            <option value="listening-library">Section 1: Library Registration (UK Male)</option>
            <option value="listening-travel">Section 2: Coast Tourism Outline (AU Female)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left pane: Audio player panel & Strategic advice (Cols 5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <h3 className="text-md font-sans font-bold text-white tracking-tight">
              Test Audio Controller
            </h3>

            {/* Simulated CD Spinner */}
            <div className="flex flex-col items-center justify-center p-6 bg-slate-950 border border-slate-900 rounded-2xl space-y-4">
              <div className={`w-28 h-28 rounded-full border-4 border-slate-800/80 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-indigo-500/20 flex items-center justify-center relative overflow-hidden ${
                isPlayingAudio ? "animate-spin" : ""
              }`}>
                <div className="w-8 h-8 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center" />
                <Volume2 className="w-6 h-6 text-indigo-400 absolute opacity-50" />
              </div>

              <div className="text-center">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400 block pb-1">
                  Accent: {exam.accent}
                </span>
                <p className="text-xs text-slate-400">Speed optimized for accurate spelling checks.</p>
              </div>

              {/* Progress track */}
              <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 transition-all duration-300"
                  style={{ width: `${audioProgress}%` }}
                />
              </div>

              {audioError && (
                <div className="bg-rose-950/20 border border-rose-500/20 text-rose-300 text-[11px] p-2.5 rounded-lg flex justify-between items-center font-mono w-full">
                  <div className="flex items-center gap-1 text-left">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                    <span>{audioError}</span>
                  </div>
                  <button 
                    onClick={() => setAudioError(null)} 
                    className="text-rose-400 hover:text-rose-300 ml-1.5 font-bold cursor-pointer"
                    type="button"
                  >
                    ×
                  </button>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handlePlayAudio}
                  className="py-1.5 px-4 bg-indigo-600 hover:bg-indigo-500 rounded text-xs font-mono font-bold text-white flex items-center gap-1 cursor-pointer"
                >
                  {isPlayingAudio ? (
                    <>
                      <Pause className="w-3.5 h-3.5" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" /> Start Test Audio
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleStopAudio}
                  className="py-1.5 px-3 bg-slate-900 border border-slate-800 text-slate-400 hover:bg-slate-800 text-xs rounded transition font-mono cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5" /> Reset
                </button>
              </div>
            </div>

            {/* Study Note Taking checklist */}
            <div className="border border-slate-800/80 p-4 rounded-xl space-y-2 bg-slate-950/40 text-xs">
              <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-300 flex items-center gap-1 font-bold">
                <Info className="w-3.5 h-3.5" /> Note Taking strategies
              </span>
              <ul className="list-disc list-inside space-y-1 text-slate-400 text-[11px] leading-relaxed">
                <li>Watch out for double letters when names/words are spelled out.</li>
                <li>Check singular and plural parameters. Writing "50 pen" instead of "50 pence" fails on spelling accuracy.</li>
                <li>Write answers in real-time as the prompt audio sequences do not pause.</li>
              </ul>
            </div>
          </div>

          {/* Test Timer */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex justify-between items-center shadow-md">
            <span className="text-xs font-mono uppercase text-slate-400 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-orange-400" /> Remaining Timers
            </span>
            <span className="text-md font-mono font-bold text-white">
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60) < 10 ? "0" : ""}{timeLeft % 60}
            </span>
          </div>
        </div>

        {/* Right pane: Gap Fill Question Sheets (Cols 7) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase font-bold block">Section Questions</span>
              <h3 className="text-lg font-sans font-bold text-white">Gap Fill Questionnaire</h3>
              <p className="text-xs text-slate-400">Complete the sentences below matching exactly what was dictated.</p>
            </div>

            <div className="space-y-5">
              {exam.questions.map((q, idx) => {
                const isCorrect = (gapAnswers[q.id] || "").trim().toLowerCase() === q.correctAnswer.toLowerCase();
                return (
                  <div key={q.id} className="bg-slate-950 p-4 border border-slate-900/80 rounded-xl space-y-2.5">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Question {idx + 1}</span>
                      {submitted && (
                        <span className={`text-[10px] font-mono font-bold uppercase ${isCorrect ? "text-emerald-400" : "text-rose-400"}`}>
                          {isCorrect ? "✓ Matches" : "❌ Disparate"}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <p className="text-xs text-slate-200 font-medium">
                        {q.questionText.replace("[gap]", "______")}
                      </p>
                      <input
                        type="text"
                        disabled={submitted}
                        value={gapAnswers[q.id] || ""}
                        onChange={(e) => setGapAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
                        className="w-full md:w-48 bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 focus:outline-none focus:border-indigo-500 text-xs text-white"
                        placeholder="Type answer..."
                      />
                    </div>

                    {submitted && (
                      <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800 text-[11px] text-slate-400 space-y-1">
                        <p>Correct answer: <strong className="text-emerald-300 font-mono italic">{q.correctAnswer}</strong></p>
                        <p className="text-[10px]">Verify your vocal spelling. Only exact transcripts earn grades.</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!submitted ? (
              <button
                onClick={evaluateListeningAnswers}
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold rounded-xl text-center shadow-lg transition cursor-pointer text-sm"
              >
                Submit Answers for AI Correction
              </button>
            ) : (
              <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase">Assessment Scale</span>
                    <p className="text-xl font-bold text-white">{scoreResult?.score} / {exam.questions.length} Correct</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-indigo-400 uppercase">Predicted Band</span>
                    <p className="text-2xl font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                      Band {scoreResult?.band}
                    </p>
                  </div>
                </div>

                {/* Simulated Audio Transcripts display for deep review */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">Review Exam Transcript</span>
                  <div className="bg-slate-900 p-4 border border-slate-800 rounded-lg max-h-36 overflow-y-auto text-[11px] text-slate-300 whitespace-pre-line font-mono leading-relaxed">
                    {exam.transcript}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setGapAnswers({});
                      setSubmitted(false);
                      setScoreResult(null);
                      setTimeLeft(1800);
                      setIsTimerRunning(false);
                    }}
                    className="w-1/2 py-2 text-xs bg-slate-900 text-slate-300 border border-slate-800 rounded-lg hover:bg-slate-800 transition cursor-pointer"
                  >
                    Retry practice
                  </button>
                  <button
                    onClick={() => {
                      const next = selectedExamId === "listening-library" ? "listening-travel" : "listening-library";
                      setSelectedExamId(next);
                    }}
                    className="w-1/2 py-2 text-xs bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition cursor-pointer"
                  >
                    Next Listening Node
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
