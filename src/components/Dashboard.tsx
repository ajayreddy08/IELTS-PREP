import { useState, useEffect } from "react";
import { UserOnboarding, StudyPlan, PracticeSession, RoadmapDay } from "../types";
import { 
  Flame, Award, Target, BookOpen, Clock, Play, CheckCircle2, 
  HelpCircle, ChevronRight, Sparkles, AlertTriangle, ArrowRight,
  TrendingUp, Volume2, Mic, PenTool, Compass
} from "lucide-react";
import { DAILY_IDIOMS, DAILY_GRAMMAR_LESSONS, SH_BADGES } from "../utils/mockData";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { motion, AnimatePresence } from "motion/react";

interface DashboardProps {
  user: UserOnboarding;
  roadmap: StudyPlan;
  sessions: PracticeSession[];
  xp: number;
  streak: number;
  unlockedBadges: string[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onAddTaskXP: (amount: number) => void;
  onSelectPracticeModule: (mod: "Listening" | "Reading" | "Writing" | "Speaking") => void;
}

export default function Dashboard({
  user,
  roadmap,
  sessions,
  xp,
  streak,
  unlockedBadges,
  activeTab,
  setActiveTab,
  onAddTaskXP,
  onSelectPracticeModule
}: DashboardProps) {
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [currentDayIndex, setCurrentDayIndex] = useState(0);
  const [idiomIndex, setIdiomIndex] = useState(0);
  const [showGrammarModal, setShowGrammarModal] = useState(false);
  const [grammarIndex, setGrammarIndex] = useState(0);

  // Compute stats based on session items
  const listeningScores = sessions.filter((s) => s.module === "Listening");
  const readingScores = sessions.filter((s) => s.module === "Reading");
  const writingScores = sessions.filter((s) => s.module === "Writing");
  const speakingScores = sessions.filter((s) => s.module === "Speaking");

  const averageBand = () => {
    if (sessions.length === 0) return parseFloat(user.currentBand) || 6.5;
    const sum = sessions.reduce((acc, curr) => acc + curr.bandPrediction, 0);
    return parseFloat((sum / sessions.length).toFixed(1));
  };

  const getModuleBand = (module: string, fallback: number) => {
    const modSessions = sessions.filter((s) => s.module === module);
    if (modSessions.length === 0) return fallback;
    return modSessions[modSessions.length - 1].bandPrediction;
  };

  // Recharts score trend format
  const chartData = sessions.map((s, index) => ({
    name: `Test ${index + 1}`,
    score: s.bandPrediction,
    module: s.module,
    date: new Date(s.date).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
  }));

  // Default trajectory if no mock sessions exist
  const defaultChartData = [
    { name: "Day 1", score: parseFloat(user.currentBand) || 6.0 },
    { name: "Day 3", score: (parseFloat(user.currentBand) || 6.0) + 0.5 },
    { name: "Day 5", score: (parseFloat(user.currentBand) || 6.0) + 1.0 },
    { name: "Day 8", score: parseFloat(user.targetBand) - 0.5 },
    { name: "Day 10", score: parseFloat(user.targetBand) },
  ];

  const toggleTask = (taskId: string) => {
    if (completedTasks.includes(taskId)) {
      setCompletedTasks((prev) => prev.filter((t) => t !== taskId));
    } else {
      setCompletedTasks((prev) => [...prev, taskId]);
      onAddTaskXP(20); // reward XP for daily study plan goals
    }
  };

  const activeDayPlan: RoadmapDay | undefined = roadmap?.coreDailyPlan?.[currentDayIndex];

  return (
    <div id="dashboard-root" className="space-y-8 pb-16">
      {/* Top Banner section */}
      <div className="bg-gradient-to-r from-indigo-900/40 via-purple-900/20 to-slate-900/80 border border-indigo-500/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden backdrop-blur-md">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
              {user.examType} Sprint
            </span>
            <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live Target Band: {user.targetBand}
            </span>
          </div>
          <h1 className="text-3xl font-sans font-bold text-white tracking-tight leading-tight">
            Welcome back, {user.fullName}!
          </h1>
          <p className="text-sm text-slate-400 max-w-lg">
            You are preparing with a selective <strong className="text-white">{user.prepDays}-day study roadmap</strong>. 
            Concentrate on high-yield vocabulary to boost your performance. 
          </p>
        </div>

        {/* Dynamic score summary widget */}
        <div className="flex items-center gap-4 bg-slate-950/60 border border-slate-800/80 py-4 px-6 rounded-xl hover:border-indigo-500/30 transition">
          <div className="text-center">
            <span className="text-xs font-mono text-slate-400 block uppercase tracking-wider">Current Band</span>
            <span className="text-3xl font-sans font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              {averageBand()}
            </span>
          </div>
          <div className="w-px h-10 bg-slate-800" />
          <div className="text-center">
            <span className="text-xs font-mono text-slate-400 block uppercase tracking-wider">Target</span>
            <span className="text-3xl font-sans font-black text-indigo-400">
              {user.targetBand}
            </span>
          </div>
        </div>
      </div>

      {/* Grid: Main metrics, streaking, and study goals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Core Daily Checklist & active roadmap */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-sans font-bold text-white flex items-center gap-2">
                  <Compass className="w-5 h-5 text-indigo-400" /> Daily Target Checklist
                </h2>
                <p className="text-xs text-slate-400">Complete items below to increase your XP (+20 XP each).</p>
              </div>
              <div className="flex items-center gap-1 text-xs">
                <span className="text-slate-400">Day:</span>
                <select 
                  className="bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-200 py-1 px-2.5 rounded-lg text-xs font-mono cursor-pointer outline-none"
                  value={currentDayIndex}
                  onChange={(e) => setCurrentDayIndex(parseInt(e.target.value))}
                >
                  {roadmap.coreDailyPlan.map((d, index) => (
                    <option key={d.day} value={index}>
                      Day {d.day} ({d.focusModule})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {activeDayPlan ? (
                <motion.div
                  key={currentDayIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="space-y-5"
                >
                  <div className="bg-indigo-950/10 border border-indigo-500/10 rounded-xl p-4 flex justify-between items-center">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-300">
                        Focus Theme of the day
                      </span>
                      <h3 className="font-sans font-semibold text-white text-md">
                        {activeDayPlan.title}
                      </h3>
                    </div>
                    <span className="text-xs font-mono py-1 px-2.5 rounded bg-indigo-500/10 text-indigo-300">
                      +{activeDayPlan.simulatedXP} XP Total
                    </span>
                  </div>

                  <motion.div 
                    variants={{
                      hidden: { opacity: 0 },
                      show: {
                        opacity: 1,
                        transition: {
                          staggerChildren: 0.05
                        }
                      }
                    }}
                    initial="hidden"
                    animate="show"
                    className="space-y-3"
                  >
                    {activeDayPlan.tasks.map((task, idx) => {
                      const tId = `day-${activeDayPlan.day}-task-${idx}`;
                      const done = completedTasks.includes(tId);
                      return (
                        <motion.div 
                          key={tId}
                          variants={{
                            hidden: { opacity: 0, x: -10 },
                            show: { opacity: 1, x: 0 }
                          }}
                          whileHover={{ scale: 1.01, transition: { duration: 0.1 } }}
                          whileTap={{ scale: 0.992 }}
                          onClick={() => toggleTask(tId)}
                          className={`flex items-start gap-3 p-3.5 rounded-xl border transition cursor-pointer ${
                            done 
                              ? "bg-slate-950/40 border-slate-800/40 opacity-75" 
                              : "bg-slate-950/90 border-slate-800/80 hover:border-slate-700"
                          }`}
                        >
                          <CheckCircle2 className={`w-5 h-5 mt-0.5 shrink-0 transition ${
                            done ? "text-indigo-400" : "text-slate-600"
                          }`} />
                          <div className="space-y-1">
                            <p className={`text-sm text-slate-200 leading-relaxed ${done ? "line-through text-slate-500" : ""}`}>
                              {task}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>

                  {/* Vocabulary block of the day */}
                  <div className="border border-slate-800/80 p-4 rounded-xl space-y-2 bg-slate-950/50">
                    <div className="flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-purple-400" />
                      <span className="text-xs font-mono font-semibold text-purple-300 uppercase tracking-wide">
                        Suggested Subject Vocabulary Range
                      </span>
                    </div>
                    <p className="text-sm text-slate-200">
                      Focus vocab themes: <strong className="text-indigo-300 font-sans">{activeDayPlan.vocabularyFocus}</strong>.
                    </p>
                    <p className="text-xs text-slate-500">
                      Practice these terms in writing essays or speaking Studio cue cards to score 8.5+.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.p 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm text-slate-500 font-mono"
                >
                  Loading day targets...
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Performance chart line */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
            <h2 className="text-xl font-sans font-bold text-white mb-2 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-400" /> IELTS Band Trajectory Predictor
            </h2>
            <p className="text-xs text-slate-400 mb-6">Visual tracking of simulated practice items targetting score optimization.</p>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sessions.length > 0 ? chartData : defaultChartData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#475569" fontSize={11} tickLine={false} />
                  <YAxis domain={[5, 9.5]} stroke="#475569" fontSize={11} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #334155", borderRadius: "12px", color: "white" }} 
                    labelStyle={{ color: "#94a3b8", fontWeight: "bold" }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right side widgets: Streaks, Achievements, Daily idioms, mini-grammar lesson */}
        <div className="space-y-6">
          
          {/* XP & streak gamified tracker */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm space-y-5">
            <h3 className="text-md font-sans font-bold text-white tracking-tight flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-500 animate-bounce" /> Gamification Levels
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl text-center space-y-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Study Streak</span>
                <span className="text-2xl font-black text-amber-500 block">{streak} Days</span>
                <span className="text-[10px] text-slate-400">Consistent Effort</span>
              </div>

              <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl text-center space-y-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Core XP</span>
                <span className="text-2xl font-black text-indigo-400 block">{xp}</span>
                <span className="text-[10px] text-slate-400">Total Points</span>
              </div>
            </div>

            {/* Badges unlocked section */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider block">Unlocked Badges</span>
              <div className="flex flex-wrap gap-2 text-xs">
                {SH_BADGES.map((badge) => {
                  const unlocked = unlockedBadges.includes(badge.id);
                  return (
                    <div 
                      key={badge.id}
                      className={`flex items-center gap-1.5 py-1 px-3.5 rounded-full border transition ${
                        unlocked 
                          ? `${badge.color} border-slate-800` 
                          : "bg-slate-950/20 text-slate-600 border-slate-900 line-through select-none"
                      }`}
                      title={badge.description}
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>{badge.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Daily Idiom of the day */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-mono font-semibold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-400" /> Academic Idiom
              </span>
              <button 
                onClick={() => setIdiomIndex((prev) => (prev + 1) % DAILY_IDIOMS.length)}
                className="text-[10px] text-indigo-400 font-mono hover:text-indigo-300 cursor-pointer"
              >
                Next Idiom
              </button>
            </div>

            <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-2">
              <p className="text-md font-sans font-bold text-white tracking-tight">
                "{DAILY_IDIOMS[idiomIndex].idiom}"
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                <strong>Meaning:</strong> {DAILY_IDIOMS[idiomIndex].meaning}
              </p>
              <p className="text-xs text-indigo-300/90 italic">
                <strong>IELTS Sample:</strong> {DAILY_IDIOMS[idiomIndex].example}
              </p>
            </div>
          </div>

          {/* Daily Grammar mini-lesson card */}
          <div className="bg-gradient-to-br from-indigo-950/50 via-slate-900/90 to-purple-950/20 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-mono font-semibold text-purple-300 uppercase tracking-wider">
                Grammar Lesson of the Day
              </span>
              <button 
                onClick={() => {
                  setGrammarIndex((prev) => (prev + 1) % DAILY_GRAMMAR_LESSONS.length);
                  setShowGrammarModal(true);
                }}
                className="text-xs text-purple-400 font-mono flex items-center gap-0.5 hover:text-purple-300 cursor-pointer"
              >
                Inspect Lesson <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-sans font-bold text-white">
                {DAILY_GRAMMAR_LESSONS[grammarIndex].title}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                {DAILY_GRAMMAR_LESSONS[grammarIndex].description}
              </p>
            </div>
          </div>

          {/* Prompt action center */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-sans font-bold text-white">Need immediate practice?</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Launch modular practice to update your analytics trajectory and earn mock achievement rewards.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => onSelectPracticeModule("Listening")}
                className="py-2.5 px-3 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/20 text-orange-200 text-xs font-mono flex items-center justify-between transition cursor-pointer"
              >
                <span>Listening</span> <Volume2 className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => onSelectPracticeModule("Reading")}
                className="py-2.5 px-3 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/20 text-teal-200 text-xs font-mono flex items-center justify-between transition cursor-pointer"
              >
                <span>Reading</span> <BookOpen className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => onSelectPracticeModule("Writing")}
                className="py-2.5 px-3 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 text-indigo-200 text-xs font-mono flex items-center justify-between transition cursor-pointer"
              >
                <span>Writing</span> <PenTool className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => onSelectPracticeModule("Speaking")}
                className="py-2.5 px-3 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/20 text-purple-200 text-xs font-mono flex items-center justify-between transition cursor-pointer"
              >
                <span>Speaking</span> <Mic className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Grammar lesson modal */}
      {showGrammarModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-400 bg-purple-500/10 py-1 px-2 rounded">
                  {DAILY_GRAMMAR_LESSONS[grammarIndex].level}
                </span>
                <h3 className="text-xl font-sans font-bold text-white mt-2">
                  {DAILY_GRAMMAR_LESSONS[grammarIndex].title}
                </h3>
              </div>
              <button 
                onClick={() => setShowGrammarModal(false)}
                className="text-slate-400 hover:text-white font-mono text-sm uppercase tracking-widest cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-slate-300 leading-relaxed">
                {DAILY_GRAMMAR_LESSONS[grammarIndex].description}
              </p>

              <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">Grammar Formula</span>
                <code className="text-xs text-purple-300 font-mono break-words">{DAILY_GRAMMAR_LESSONS[grammarIndex].formula}</code>
              </div>

              <div className="bg-indigo-950/10 p-4 border border-indigo-550/10 rounded-xl">
                <span className="text-[10px] font-mono text-indigo-300 uppercase block mb-1">Standard Band 9 usage</span>
                <p className="text-xs text-slate-200 leading-relaxed font-serif">
                  "{DAILY_GRAMMAR_LESSONS[grammarIndex].example}"
                </p>
              </div>
            </div>

            <button 
              onClick={() => setShowGrammarModal(false)}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-2.5 rounded-xl transition cursor-pointer"
            >
              Mastered & Acknowledged
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
