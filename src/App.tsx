import { useState, useEffect } from "react";
import Onboarding from "./components/Onboarding";
import Dashboard from "./components/Dashboard";
import ReadingModule from "./components/ReadingModule";
import ListeningModule from "./components/ListeningModule";
import WritingModule from "./components/WritingModule";
import SpeakingStudio from "./components/SpeakingStudio";
import MockTestRoom from "./components/MockTestRoom";
import AIChatbot from "./components/AIChatbot";
import FlashcardDeck from "./components/FlashcardDeck";
import Leaderboard from "./components/Leaderboard";
import { UserOnboarding, StudyPlan, PracticeSession } from "./types";
import { 
  Compass, Flame, BookOpen, Sparkles, CheckCircle2, Target, 
  Mic, PenTool, Volume2, Lock, User, Trophy, Menu, X, Award, HelpCircle, 
  Settings, LogOut, Info, RefreshCw
} from "lucide-react";

export default function App() {
  const [onboardingCompleted, setOnboardingCompleted] = useState(false);
  const [user, setUser] = useState<UserOnboarding | null>(null);
  const [roadmap, setRoadmap] = useState<StudyPlan | null>(null);

  // Stats indicators loaded from storage
  const [xp, setXp] = useState(100); // 100 starting registration XP
  const [streak, setStreak] = useState(1);
  const [sessions, setSessions] = useState<PracticeSession[]>([]);
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>(["pioneer"]);

  // Active view management
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "listening" | "reading" | "writing" | "speaking" | "mock" | "flashcards" | "leaderboard" | "chatbot"
  >("dashboard");

  // Mobile drawer trigger
  const [menuOpen, setMenuOpen] = useState(false);

  // Floating helper chatbot dock expander
  const [chatbotOpen, setChatbotOpen] = useState(false);

  // Load storage states on mount
  useEffect(() => {
    const rawUser = localStorage.getItem("ieltsAceUser");
    const rawRoadmap = localStorage.getItem("ieltsAcePlan");
    const rawSessions = localStorage.getItem("ieltsAceSessions");
    const rawXp = localStorage.getItem("ieltsAceXp");
    const rawStreak = localStorage.getItem("ieltsAceStreak");
    const rawBadges = localStorage.getItem("ieltsAceUnlockedBadges");

    if (rawUser && rawRoadmap) {
      setUser(JSON.parse(rawUser));
      setRoadmap(JSON.parse(rawRoadmap));
      setOnboardingCompleted(true);
    }
    if (rawSessions) setSessions(JSON.parse(rawSessions));
    if (rawXp) setXp(parseInt(rawXp));
    if (rawStreak) setStreak(parseInt(rawStreak));
    if (rawBadges) setUnlockedBadges(JSON.parse(rawBadges));
  }, []);

  const handleOnboardingComplete = (userData: UserOnboarding, plan: StudyPlan) => {
    setUser(userData);
    setRoadmap(plan);
    setOnboardingCompleted(true);
    setXp((prev) => prev + 100); // reward +100 for roadmap creation!
    
    // Save state keys
    localStorage.setItem("ieltsAceUser", JSON.stringify(userData));
    localStorage.setItem("ieltsAcePlan", JSON.stringify(plan));
    localStorage.setItem("ieltsAceXp", "200");
    localStorage.setItem("ieltsAceStreak", "1");
    localStorage.setItem("ieltsAceUnlockedBadges", JSON.stringify(["pioneer"]));
  };

  const handleResetProfile = () => {
    if (confirm("Are you sure you want to reset your IELTS preparation profile and start a new customized study roadmap? All accumulated stats and test logs will be cleared.")) {
      localStorage.clear();
      setUser(null);
      setRoadmap(null);
      setOnboardingCompleted(false);
      setSessions([]);
      setXp(100);
      setStreak(1);
      setUnlockedBadges(["pioneer"]);
      setActiveTab("dashboard");
    }
  };

  const handleAddTaskXP = (amount: number) => {
    const latestXP = xp + amount;
    setXp(latestXP);
    localStorage.setItem("ieltsAceXp", latestXP.toString());
    
    // Auto unlock 'midnight oil' badge if user streak increases
    if (streak >= 3 && !unlockedBadges.includes("streak3")) {
      handleUnlockBadge("streak3");
    }
  };

  const handleUnlockBadge = (badgeId: string) => {
    if (!unlockedBadges.includes(badgeId)) {
      const updated = [...unlockedBadges, badgeId];
      setUnlockedBadges(updated);
      localStorage.setItem("ieltsAceUnlockedBadges", JSON.stringify(updated));
    }
  };

  const handleRecordSession = (
    module: "Listening" | "Reading" | "Writing" | "Speaking" | "Mock",
    score: number,
    band: number
  ) => {
    const newSession: PracticeSession = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      module,
      score,
      bandPrediction: band,
      timeSpent: 600, // simulated default practice time
    };

    const updated = [...sessions, newSession];
    setSessions(updated);
    localStorage.setItem("ieltsAceSessions", JSON.stringify(updated));

    // Increase XP and streak
    const gainedXp = module === "Mock" ? 150 : 80;
    const nextXP = xp + gainedXp;
    setXp(nextXP);
    localStorage.setItem("ieltsAceXp", nextXP.toString());

    // Update streak checks
    const nextStreak = streak + 1;
    setStreak(nextStreak);
    localStorage.setItem("ieltsAceStreak", nextStreak.toString());

    // Evaluate badges
    if (module === "Writing" && band >= 8.0) {
      handleUnlockBadge("writingMaster");
    }
    if (module === "Speaking" && band >= 8.0) {
      handleUnlockBadge("orator");
    }
  };

  if (!onboardingCompleted || !user || !roadmap) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Visual branding background elements */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-[radial-gradient(ellipse_at_top,#1e1b4b_0%,transparent_50%)] pointer-events-none" />
      
      {/* Top Application Header */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 px-4 py-3 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-1 md:hidden text-slate-400 hover:text-white cursor-pointer"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab("dashboard")}>
              <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/10">
                <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
              </div>
              <span className="font-sans font-black text-lg text-white tracking-tight">IELTS Ace</span>
            </div>
          </div>

          {/* Quick Stats overview */}
          <div className="hidden sm:flex items-center gap-6 font-mono text-xs">
            <div className="flex items-center gap-1.5" title="Study streak continuous runs">
              <Flame className="w-4 h-4 text-amber-500 animate-bounce" />
              <span className="text-slate-200 font-bold">{streak} Day Streak</span>
            </div>
            <div className="flex items-center gap-1.5" title="Experience Points accumulated">
              <Award className="w-4 h-4 text-indigo-400" />
              <span className="text-slate-200 font-bold">{xp} XP</span>
            </div>
            <div className="w-px h-4 bg-slate-800" />
            <button 
              onClick={() => setChatbotOpen(!chatbotOpen)}
              className="text-xs bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer transition"
            >
              <HelpCircle className="w-3.5 h-3.5" /> Speak with AI Tutor
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex max-w-7xl w-full mx-auto relative px-4 md:px-8 py-8 gap-8">
        
        {/* Left Drawer / Nav Rails segment */}
        <nav className={`fixed md:sticky top-20 left-4 h-[calc(100vh-120px)] w-60 shrink-0 bg-slate-900 md:bg-transparent border border-slate-850 md:border-none p-4 md:p-0 rounded-2xl md:rounded-none z-30 transition-all ${
          menuOpen ? "translate-x-0" : "-translate-x-80 md:translate-x-0"
        }`}>
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest pl-3 Block">Dashboard overview</span>
              <button
                onClick={() => { setActiveTab("dashboard"); setMenuOpen(false); }}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-mono font-medium flex items-center gap-2.5 transition text-left cursor-pointer ${
                  activeTab === "dashboard" ? "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 border border-transparent"
                }`}
              >
                <Compass className="w-4 h-4" /> Prep Roadmap
              </button>
              <button
                onClick={() => { setActiveTab("leaderboard"); setMenuOpen(false); }}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-mono font-medium flex items-center gap-2.5 transition text-left cursor-pointer ${
                  activeTab === "leaderboard" ? "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 border border-transparent"
                }`}
              >
                <Trophy className="w-4 h-4" /> Leaderboards
              </button>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest pl-3 Block">Exam Modules</span>
              <button
                onClick={() => { setActiveTab("listening"); setMenuOpen(false); }}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-mono font-medium flex items-center gap-2.5 transition text-left cursor-pointer ${
                  activeTab === "listening" ? "bg-orange-500/10 text-orange-300 border border-orange-500/20" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/30 border border-transparent"
                }`}
              >
                <Volume2 className="w-4 h-4" /> 1. Listening Module
              </button>
              <button
                onClick={() => { setActiveTab("reading"); setMenuOpen(false); }}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-mono font-medium flex items-center gap-2.5 transition text-left cursor-pointer ${
                  activeTab === "reading" ? "bg-teal-500/10 text-teal-300 border border-teal-500/20" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/30 border border-transparent"
                }`}
              >
                <BookOpen className="w-4 h-4" /> 2. Reading Module
              </button>
              <button
                onClick={() => { setActiveTab("writing"); setMenuOpen(false); }}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-mono font-medium flex items-center gap-2.5 transition text-left cursor-pointer ${
                  activeTab === "writing" ? "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/30 border border-transparent"
                }`}
              >
                <PenTool className="w-4 h-4" /> 3. Writing Module
              </button>
              <button
                onClick={() => { setActiveTab("speaking"); setMenuOpen(false); }}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-mono font-medium flex items-center gap-2.5 transition text-left cursor-pointer ${
                  activeTab === "speaking" ? "bg-purple-500/10 text-purple-300 border border-purple-500/20" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/30 border border-transparent"
                }`}
              >
                <Mic className="w-4 h-4" /> 4. Speaking Studio
              </button>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest pl-3 Block">Exercises</span>
              <button
                onClick={() => { setActiveTab("flashcards"); setMenuOpen(false); }}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-mono font-medium flex items-center gap-2.5 transition text-left cursor-pointer ${
                  activeTab === "flashcards" ? "bg-pink-500/10 text-pink-300 border border-pink-500/20" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/30 border border-transparent"
                }`}
              >
                <BookOpen className="w-4 h-4" /> Vocab Flashcards
              </button>
              <button
                onClick={() => { setActiveTab("mock"); setMenuOpen(false); }}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-mono font-medium flex items-center gap-2.5 transition text-left cursor-pointer ${
                  activeTab === "mock" ? "bg-rose-500/10 text-rose-300 border border-rose-500/10" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/30 border border-transparent"
                }`}
              >
                <Lock className="w-4 h-4" /> Complete Mock exam
              </button>
            </div>

            <div className="h-px bg-slate-900 pt-2" />

            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest pl-3 Block">Account Settings</span>
              <button
                onClick={handleResetProfile}
                className="w-full py-2.5 px-3 rounded-xl text-xs font-mono font-medium text-slate-500 hover:text-rose-400 hover:bg-rose-500/5 flex items-center gap-2.5 transition text-left cursor-pointer"
              >
                <LogOut className="w-4 h-4" /> Reset profile config
              </button>
            </div>
          </div>
        </nav>

        {/* Core Main views switcher section */}
        <main className="flex-1 min-w-0">
          <div className="transition-all duration-300">
            {activeTab === "dashboard" && (
              <Dashboard 
                user={user} 
                roadmap={roadmap} 
                sessions={sessions}
                xp={xp}
                streak={streak}
                unlockedBadges={unlockedBadges}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                onAddTaskXP={handleAddTaskXP}
                onSelectPracticeModule={(mod) => {
                  if (mod === "Listening") setActiveTab("listening");
                  else if (mod === "Reading") setActiveTab("reading");
                  else if (mod === "Writing") setActiveTab("writing");
                  else if (mod === "Speaking") setActiveTab("speaking");
                }}
              />
            )}
            
            {activeTab === "listening" && (
              <ListeningModule 
                onCompleteListening={(score, band) => handleRecordSession("Listening", score, band)} 
              />
            )}

            {activeTab === "reading" && (
              <ReadingModule 
                onCompleteReading={(score, band) => handleRecordSession("Reading", score, band)} 
              />
            )}

            {activeTab === "writing" && (
              <WritingModule 
                onCompleteWriting={(overallBand) => handleRecordSession("Writing", 1, overallBand)} 
              />
            )}

            {activeTab === "speaking" && (
              <SpeakingStudio 
                onCompleteSpeaking={(overallBand) => handleRecordSession("Speaking", 1, overallBand)} 
              />
            )}

            {activeTab === "mock" && (
              <MockTestRoom 
                onRecordMockSession={(overallBand) => handleRecordSession("Mock", 1, overallBand)}
                onUnlockBadge={handleUnlockBadge}
              />
            )}

            {activeTab === "flashcards" && (
              <FlashcardDeck onLearnVocabWord={() => handleAddTaskXP(10)} />
            )}

            {activeTab === "leaderboard" && (
              <Leaderboard userXP={xp} userStreak={streak} unlockedBadges={unlockedBadges} />
            )}

            {activeTab === "chatbot" && (
              <div className="max-w-2xl mx-auto">
                <AIChatbot userTargetBand={user.targetBand} userWeakestModule={user.weakestModule} />
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Floating Smart Assist Drawer chatbot */}
      <div className="fixed bottom-6 right-6 z-50">
        {!chatbotOpen ? (
          <button
            onClick={() => setChatbotOpen(true)}
            className="p-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-full shadow-2xl animate-bounce flex items-center justify-center cursor-pointer border border-indigo-400/20"
            title="Speak with AI classroom tutor"
          >
            <Sparkles className="w-6 h-6 animate-pulse" />
          </button>
        ) : (
          <div className="w-80 md:w-96 shadow-2xl rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden">
            <div className="flex justify-between items-center bg-slate-900 px-4 py-2.5 border-b border-slate-800">
              <span className="text-xs font-mono font-bold text-indigo-400">Smart AI Lesson Tutor</span>
              <button 
                onClick={() => setChatbotOpen(false)}
                className="text-slate-400 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <AIChatbot userTargetBand={user.targetBand} userWeakestModule={user.weakestModule} />
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500 tracking-wider font-mono">
        <p>© 2026 IELTS Ace AI Platform. Designed according to Band 9 Strategy Descriptors. Open Educational Content.</p>
      </footer>
    </div>
  );
}
