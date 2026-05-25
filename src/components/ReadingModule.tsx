import { useState, useEffect } from "react";
import { CURATED_READING_PASSGES, IELTS_THEMES } from "../utils/mockData";
import { BookOpen, Clock, Lightbulb, CheckCircle2, AlertTriangle, Sparkles, RefreshCw, PenTool, Highlighter } from "lucide-react";

interface ReadingModuleProps {
  onCompleteReading: (score: number, band: number) => void;
}

interface CustomPassage {
  title: string;
  passage: string;
  tfQuestions: { id: number; questionText: string; correctAnswer: string; explanation: string }[];
  gapFillQuestions: { id: number; sentenceWithGap: string; correctAnswer: string; explanation: string }[];
}

export default function ReadingModule({ onCompleteReading }: ReadingModuleProps) {
  const [selectedPassageId, setSelectedPassageId] = useState("sericulture");
  const [passage, setPassage] = useState(CURATED_READING_PASSGES[0]);
  
  // Custom generated passage state
  const [customPassage, setCustomPassage] = useState<CustomPassage | null>(null);
  const [generatingCustom, setGeneratingCustom] = useState(false);
  const [customTheme, setCustomTheme] = useState("Technology & Automation");
  const [customType, setCustomType] = useState("Academic");

  // Assessment answers state
  const [tfAnswers, setTfAnswers] = useState<Record<number, string>>({});
  const [gapAnswers, setGapAnswers] = useState<Record<number, string>>({});
  
  // Timer state
  const [timeLeft, setTimeLeft] = useState(1200); // 20 minutes for a single passage
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  // Highlighting mode
  const [highlightedTexts, setHighlightedTexts] = useState<string[]>([]);
  const [selectedTextToHighlight, setSelectedTextToHighlight] = useState("");

  // Review states
  const [submittedForReview, setSubmittedForReview] = useState(false);
  const [reviewResult, setReviewResult] = useState<{ score: number; band: number } | null>(null);

  // Keyword scanner terms
  const [scannedKeywords, setScannedKeywords] = useState<string[]>([]);
  const [readingError, setReadingError] = useState<string | null>(null);

  useEffect(() => {
    // Reset reading setup when passage changes
    const cur = CURATED_READING_PASSGES.find((p) => p.id === selectedPassageId);
    if (cur) {
      setPassage(cur);
      setCustomPassage(null);
    }
    setTfAnswers({});
    setGapAnswers({});
    setSubmittedForReview(false);
    setReviewResult(null);
    setReadingError(null);
    setTimeLeft(1200);
    setHighlightedTexts([]);
    setIsTimerRunning(true);
  }, [selectedPassageId]);

  // Countdown timer effect
  useEffect(() => {
    if (!isTimerRunning || timeLeft <= 0 || submittedForReview) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft, isTimerRunning, submittedForReview]);

  // Handle auto-submit when timer hits 0
  useEffect(() => {
    if (timeLeft === 0 && !submittedForReview) {
      handleEvaluateAnswers();
    }
  }, [timeLeft]);

  const handleGenerateCustom = async () => {
    setGeneratingCustom(true);
    try {
      const res = await fetch("/api/generate-reading-test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: customType, theme: customTheme })
      });
      if (!res.ok) throw new Error("Tutor pipeline occupied. Returning local fallback.");
      const data: CustomPassage = await res.json();
      setCustomPassage(data);
      setPassage({
        id: "custom",
        title: data.title,
        passage: data.passage,
        tfQuestions: data.tfQuestions,
        gapFillQuestions: data.gapFillQuestions
      });
      setTfAnswers({});
      setGapAnswers({});
      setSubmittedForReview(false);
      setReviewResult(null);
      setTimeLeft(1200);
      setHighlightedTexts([]);
    } catch (err) {
      setReadingError("AI pipeline occupied. Please choose from our curated list of original reading materials.");
    } finally {
      setGeneratingCustom(false);
    }
  };

  const formatTime = (secs: number) => {
    const min = Math.floor(secs / 60);
    const sec = secs % 60;
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  const handleEvaluateAnswers = () => {
    setIsTimerRunning(false);
    
    let correctCount = 0;
    const tfList = passage.tfQuestions;
    const gapList = passage.gapFillQuestions;

    tfList.forEach((q) => {
      if ((tfAnswers[q.id] || "").trim().toLowerCase() === q.correctAnswer.toLowerCase()) {
        correctCount += 1;
      }
    });

    gapList.forEach((q) => {
      if ((gapAnswers[q.id] || "").trim().toLowerCase() === q.correctAnswer.toLowerCase()) {
        correctCount += 1;
      }
    });

    const totalQuestions = tfList.length + gapList.length;
    // Calculate simulated IELTS Band score out of 9 (e.g. 5/6 correct is rough 8.0, etc.)
    const scorePct = correctCount / totalQuestions;
    let bandScore = 6.0;
    if (scorePct >= 0.9) bandScore = 9.0;
    else if (scorePct >= 0.8) bandScore = 8.5;
    else if (scorePct >= 0.75) bandScore = 8.0;
    else if (scorePct >= 0.6) bandScore = 7.0;
    else if (scorePct >= 0.4) bandScore = 6.0;
    else bandScore = 5.0;

    setReviewResult({ score: correctCount, band: bandScore });
    setSubmittedForReview(true);
    onCompleteReading(correctCount, bandScore);
  };

  const handleTextHighlight = () => {
    const selection = window.getSelection();
    if (selection && selection.toString().trim().length > 2) {
      const rangeText = selection.toString().trim();
      if (!highlightedTexts.includes(rangeText)) {
        setHighlightedTexts((prev) => [...prev, rangeText]);
        setSelectedTextToHighlight("");
      }
    } else {
      setReadingError("Highlight tool: Double click or click-drag to select a phrase in the left text passage first.");
    }
  };

  // Helper with regex to highlight words inside the render text
  const renderHighlightedPassage = () => {
    let resultHTML = passage.passage;
    
    // Highlight items dynamically
    highlightedTexts.forEach((highlight) => {
      // Escape regex symbols
      const escaped = highlight.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
      const regex = new RegExp(`(${escaped})`, "ig");
      resultHTML = resultHTML.replace(regex, `<span class="bg-indigo-500/30 text-white font-semibold underline decoration-indigo-400">$1</span>`);
    });

    return <div className="space-y-4 text-slate-300 leading-relaxed font-sans text-sm whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: resultHTML }} />;
  };

  return (
    <div id="reading-root" className="space-y-8">
      
      {/* Selector & custom AI controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/60 p-5 rounded-xl border border-slate-800">
        <div className="space-y-1">
          <h2 className="text-xl font-bold font-sans text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-400" /> Exam Room: Reading Practice
          </h2>
          <p className="text-xs text-slate-400">Improve scanning speeds, keyword matching, and trap recognition.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 bg-slate-950 px-2 py-1 border border-slate-800 rounded-lg">
            <span>Passage:</span>
            <select
              className="bg-transparent border-none text-slate-200 cursor-pointer outline-none font-bold"
              value={selectedPassageId}
              onChange={(e) => setSelectedPassageId(e.target.value)}
            >
              <option value="sericulture">History of Sericulture (Academic)</option>
              <option value="urban-planning">Urban green spaces (General/Academic)</option>
              {customPassage && <option value="custom">Custom Generated: {customPassage.title}</option>}
            </select>
          </div>

          <div className="h-4 w-px bg-slate-800" />

          {/* AI trigger popup or immediate configuration */}
          <div className="flex items-center gap-2">
            <select
              className="bg-slate-950 border border-slate-800 text-slate-300 rounded-lg p-1.5 text-xs outline-none cursor-pointer"
              value={customTheme}
              onChange={(e) => setCustomTheme(e.target.value)}
            >
              {IELTS_THEMES.map((theme) => (
                <option key={theme} value={theme}>{theme}</option>
              ))}
            </select>
            <button
              onClick={handleGenerateCustom}
              disabled={generatingCustom}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-mono font-bold py-2 px-3.5 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-lg shadow-indigo-600/10"
            >
              {generatingCustom ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Customizing...
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" /> AI Generate Passage
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Pane Splitter layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* Left pane: passage textual material */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6 max-h-[700px] overflow-y-auto relative sticky top-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <h3 className="text-lg font-sans font-bold text-white tracking-tight">
              {passage.title}
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={handleTextHighlight}
                className="p-2 rounded bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20 border border-indigo-500/20 text-xs flex items-center gap-1 cursor-pointer font-mono"
                title="Select text in article first, then press this button to highlight"
              >
                <Highlighter className="w-4 h-4 text-indigo-400" /> Highlight Selection
              </button>
              {highlightedTexts.length > 0 && (
                <button
                  onClick={() => setHighlightedTexts([])}
                  className="text-[10px] text-slate-500 uppercase font-mono hover:text-slate-400"
                >
                  Clear Highlights
                </button>
              )}
            </div>
          </div>

          {readingError && (
            <div className="bg-rose-950/20 border border-rose-500/20 text-rose-300 text-xs p-3 rounded-xl flex justify-between items-center font-mono">
              <div className="flex items-center gap-1.5 text-left">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
                <span>{readingError}</span>
              </div>
              <button 
                onClick={() => setReadingError(null)} 
                className="text-rose-400 hover:text-rose-300 ml-2 font-bold cursor-pointer"
                type="button"
              >
                ×
              </button>
            </div>
          )}

          <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-800/40 border-dashed text-xs text-slate-400 font-mono flex gap-2">
            <span className="text-indigo-400">💡 SKIMMING TIP:</span>
            <span>Highlight names, numerals, and structural terms ("for instance", "to obtain") to easily map answers.</span>
          </div>

          {/* Actual Passage Content */}
          <div id="reading-passage" className="text-slate-100 selection:bg-yellow-500/30">
            {renderHighlightedPassage()}
          </div>
        </div>

        {/* Right pane: Interactive testing console */}
        <div className="space-y-6">
          
          {/* Dashboard stopwatch */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex justify-between items-center shadow-md">
            <span className="text-xs font-mono uppercase text-slate-400 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-indigo-400 animate-pulse" /> Time Remaining
            </span>
            <span className={`text-md font-mono font-bold ${timeLeft < 180 ? "text-rose-400 animate-pulse" : "text-white"}`}>
              {formatTime(timeLeft)}
            </span>
          </div>

          {/* Form area: Questions */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 space-y-8">
            
            {/* 1. True/False/Not given section */}
            <div className="space-y-4">
              <div className="border-b border-slate-800 pb-2">
                <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest block">Questions 1-3</span>
                <h4 className="text-sm font-sans font-bold text-white">True / False / Not Given</h4>
                <p className="text-[10px] text-slate-400 italic">Select True if statement matches passage info, False if contradicts, or Not Given if unmentioned.</p>
              </div>

              <div className="space-y-5 pt-2">
                {passage.tfQuestions.map((q, idx) => (
                  <div key={q.id} className="space-y-3 bg-slate-950/80 p-4 rounded-xl border border-slate-900">
                    <p className="text-xs text-slate-200 font-medium">
                      {q.id}. {q.questionText}
                    </p>
                    <div className="flex gap-2">
                      {["True", "False", "Not Given"].map((opt) => {
                        const isChosen = tfAnswers[q.id] === opt;
                        return (
                          <button
                            key={opt}
                            disabled={submittedForReview}
                            type="button"
                            onClick={() => setTfAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                            className={`py-1.5 px-3 rounded text-xs font-mono transition cursor-pointer ${
                              isChosen
                                ? "bg-indigo-600 text-white border border-indigo-500"
                                : "bg-slate-900 hover:border-slate-800 text-slate-400 border border-slate-900"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {/* Show explanation check upon review submissions */}
                    {submittedForReview && (
                      <div className={`mt-2 p-3 rounded text-xs leading-relaxed space-y-1 ${
                        (tfAnswers[q.id] || "").toLowerCase() === q.correctAnswer.toLowerCase() 
                          ? "bg-emerald-950/25 text-emerald-300 border border-emerald-500/20" 
                          : "bg-rose-950/25 text-rose-300 border border-rose-500/20"
                      }`}>
                        <div className="flex items-center gap-1.5 font-bold">
                          <span>Correct Answer: {q.correctAnswer}</span>
                          <span className="text-[10px] font-mono opacity-80">
                            {tfAnswers[q.id] === q.correctAnswer ? "✓ Correct" : "❌ Incorrect"}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400">{q.explanation}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Gap list section */}
            <div className="space-y-4">
              <div className="border-b border-slate-800 pb-2">
                <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest block">Questions 4-6</span>
                <h4 className="text-sm font-sans font-bold text-white">Summary Completion: Fill in the Blanks</h4>
                <p className="text-[10px] text-slate-400 italic">Complete the sentences below using EXACTLY ONE WORD from the passage.</p>
              </div>

              <div className="space-y-4 pt-2">
                {passage.gapFillQuestions.map((q) => (
                  <div key={q.id} className="space-y-2 bg-slate-950/80 p-4 rounded-xl border border-slate-900 text-xs">
                    <p className="text-xs text-slate-200 font-medium">
                      {q.id}. {q.sentenceWithGap.replace("[gap]", "______")}
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        disabled={submittedForReview}
                        value={gapAnswers[q.id] || ""}
                        onChange={(e) => setGapAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                        placeholder="Type exactly 1 word..."
                        className="w-full bg-slate-900 border border-slate-800 focus:outline-none focus:border-indigo-500 rounded px-2.5 py-1.5 text-xs text-white"
                      />
                    </div>

                    {submittedForReview && (
                      <div className={`mt-2 p-3 rounded text-xs leading-relaxed space-y-1 ${
                        (gapAnswers[q.id] || "").trim().toLowerCase() === q.correctAnswer.toLowerCase() 
                          ? "bg-emerald-950/25 text-emerald-300 border border-emerald-500/20" 
                          : "bg-rose-950/25 text-rose-300 border border-rose-500/20"
                      }`}>
                        <div className="flex items-center gap-1.5 font-bold">
                          <span>Correct Term: {q.correctAnswer}</span>
                          <span className="text-[10px] font-mono opacity-80">
                            { (gapAnswers[q.id] || "").trim().toLowerCase() === q.correctAnswer.toLowerCase() ? "✓ Correct" : "❌ Incorrect" }
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400">{q.explanation}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Complete audit analysis and buttons */}
            {!submittedForReview ? (
              <button
                type="button"
                onClick={handleEvaluateAnswers}
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold rounded-xl text-center shadow-lg transition cursor-pointer"
              >
                Submit Answers for AI Evaluation
              </button>
            ) : (
              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4">
                <div className="flex justify-between items-center bg-indigo-500/5 p-4 rounded-xl">
                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400">Your Passage Result</h5>
                    <p className="text-2xl font-black text-white">{reviewResult?.score} / 6 Questions</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-indigo-400 block uppercase">IELTS Prediction</span>
                    <span className="text-3xl font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                      Band {reviewResult?.band}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-400">
                  <h6 className="font-bold text-slate-300 uppercase block tracking-wider text-[10px]">What to learn next:</h6>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Analyze lines regarding wrong options specifically to see traps.</li>
                    <li>Read with structural awareness instead of seeking separate word matches.</li>
                  </ul>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setTfAnswers({});
                      setGapAnswers({});
                      setSubmittedForReview(false);
                      setReviewResult(null);
                      setTimeLeft(1200);
                      setIsTimerRunning(true);
                      setHighlightedTexts([]);
                    }}
                    className="w-1/2 py-2 text-xs bg-slate-900 border border-slate-800 text-slate-300 rounded-lg hover:bg-slate-800 transition cursor-pointer"
                  >
                    Reset & Try Again
                  </button>
                  <button
                    onClick={() => {
                      // pick next passage ID
                      const next = selectedPassageId === "sericulture" ? "urban-planning" : "sericulture";
                      setSelectedPassageId(next);
                    }}
                    className="w-1/2 py-2 text-xs bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition cursor-pointer"
                  >
                    Next Curated Passage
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
