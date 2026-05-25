import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { UserOnboarding, StudyPlan } from "../types";
import { Sparkles, ArrowRight, User, Globe, GraduationCap, Target, Calendar, Award } from "lucide-react";

interface OnboardingProps {
  onComplete: (user: UserOnboarding, roadmap: StudyPlan) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState<UserOnboarding>({
    fullName: "",
    email: "",
    country: "",
    englishLevel: "Intermediate",
    currentBand: "None",
    targetBand: "8.5",
    examType: "Academic",
    prepDays: "10",
    dailyHours: "3-4h",
    weakestModule: "Writing",
    strongestModule: "Reading",
  });

  const updateField = (field: keyof UserOnboarding, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (step === 1 && !formData.fullName.trim()) {
      setError("Please provide your name to kick off.");
      return;
    }
    setError("");
    setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setError("");
    setStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/generate-roadmap", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to contact the IELTS Ace engine. Setting up native prep plan instead.");
      }

      const roadmapData: StudyPlan = await response.json();
      onComplete(formData, roadmapData);
    } catch (err: any) {
      console.warn("Server connection failed or lacked key, generating local robust plan instead.");
      // Fallback 10-day intensive plan so the app works instantaneously
      const localPlan: StudyPlan = {
        summary: `Hi ${formData.fullName}, your specialized Band ${formData.targetBand} sprint is active. We are prioritizing refining your ${formData.weakestModule} performance while capitalizing on your ${formData.strongestModule} strength.`,
        weakAreaStrategicTip: `In ${formData.weakestModule}, always analyze structural parameters before entering inputs, and focus on high-frequency Band 9 linking idioms.`,
        coreDailyPlan: Array.from({ length: parseInt(formData.prepDays) || 10 }).map((_, i) => {
          const dayNum = i + 1;
          const isWeakDay = dayNum % 2 === 1;
          const focus: "Listening" | "Reading" | "Writing" | "Speaking" = isWeakDay 
            ? formData.weakestModule 
            : dayNum % 4 === 0 
            ? "Listening" 
            : dayNum % 4 === 1 
            ? "Reading" 
            : dayNum % 4 === 2 
            ? "Writing" 
            : "Speaking";

          return {
            day: dayNum,
            focusModule: focus,
            title: `Day ${dayNum} Intensive: ${focus} Band 9 Focus`,
            tasks: [
              `Target Practice: Complete standard test Section ${dayNum % 2 + 1} with high accuracy.`,
              `AI Assessment Review: Verify critical vocabulary alignments.`,
              `Practice 5 specialized Academic Word List items.`
            ],
            vocabularyFocus: dayNum % 2 === 0 ? "International Trade & Ecology" : "Technological Evolution & Psychology",
            simulatedXP: 150,
            mockTestAssigned: dayNum === 5 || dayNum === (parseInt(formData.prepDays) || 10),
          };
        }),
      };
      onComplete(formData, localPlan);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="onboarding-root" className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#1e1b4b_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-96 bg-[radial-gradient(ellipse_at_center,#020617_0%,transparent_70%)] pointer-events-none" />

      <div className="w-full max-w-xl bg-slate-900/80 border border-slate-800 rounded-2xl shadow-2xl backdrop-blur-md p-8 md:p-10 relative overflow-hidden">
        {/* Decorative branding */}
        <div className="flex items-center gap-2 mb-6 text-indigo-400">
          <div className="p-2 bg-indigo-500/10 rounded-lg">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <span className="font-sans font-bold text-xl tracking-tight text-white">IELTS Ace</span>
          <span className="text-xs font-mono font-medium px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">Target Band 9.0</span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1 bg-slate-800 rounded-full mb-8 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-sans font-bold text-white tracking-tight">Let's craft your IELTS strategy</h2>
                  <p className="text-sm text-slate-400 mt-1">First, tell us who you are so we can personalize your dashboard.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => updateField("fullName", e.target.value)}
                        placeholder="e.g. Liam Harrington"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-indigo-500 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder="e.g. liam@academic.com"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-indigo-500 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Country of Residence</label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        required
                        value={formData.country}
                        onChange={(e) => updateField("country", e.target.value)}
                        placeholder="e.g. United Kingdom"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-indigo-500 transition"
                      />
                    </div>
                  </div>
                </div>

                {error && <p className="text-xs text-rose-400 font-mono mt-2">{error}</p>}

                <button
                  type="button"
                  onClick={nextStep}
                  className="w-full mt-6 bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition cursor-pointer"
                >
                  Configure My Exam Details <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-sans font-bold text-white tracking-tight font-sans">English Level & Targets</h2>
                  <p className="text-sm text-slate-400 mt-1">Setting realistic and aspirational benchmark profiles.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Current English Level</label>
                    <div className="grid grid-cols-2 gap-2">
                      {(["Beginner", "Intermediate", "Advanced", "Expert"] as const).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => updateField("englishLevel", lvl)}
                          className={`py-2 px-3 text-xs font-medium rounded-lg border text-center transition cursor-pointer ${
                            formData.englishLevel === lvl
                              ? "bg-indigo-500/10 border-indigo-500 text-indigo-300"
                              : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Previous Band (if any)</label>
                      <select
                        value={formData.currentBand}
                        onChange={(e) => updateField("currentBand", e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-sm text-slate-300 focus:outline-none focus:border-indigo-500 transition"
                      >
                        <option value="None">First attempt (None)</option>
                        <option value="5.0">5.0</option>
                        <option value="5.5">5.5</option>
                        <option value="6.0">6.0</option>
                        <option value="6.5">6.5</option>
                        <option value="7.0">7.0</option>
                        <option value="7.5">7.5</option>
                        <option value="8.0">8.0</option>
                        <option value="8.5">8.5</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Target Band Score</label>
                      <select
                        value={formData.targetBand}
                        onChange={(e) => updateField("targetBand", e.target.value)}
                        className="w-full bg-indigo-950/40 border border-indigo-500/40 rounded-xl py-2.5 px-3 text-sm text-indigo-300 focus:outline-none focus:border-indigo-400 transition"
                      >
                        <option value="7.0">7.0</option>
                        <option value="7.5">7.5</option>
                        <option value="8.0">8.0</option>
                        <option value="8.5">8.5 (Recommended)</option>
                        <option value="9.0">9.0 (Perfect Score)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">IELTS Exam Type</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => updateField("examType", "Academic")}
                        className={`py-3 px-4 rounded-xl border flex flex-col items-center gap-1 transition cursor-pointer ${
                          formData.examType === "Academic"
                            ? "bg-indigo-600/10 border-indigo-500 text-white"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        <span className="font-semibold text-sm">Academic</span>
                        <span className="text-[10px] text-slate-400">For university & research entry</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => updateField("examType", "General")}
                        className={`py-3 px-4 rounded-xl border flex flex-col items-center gap-1 transition cursor-pointer ${
                          formData.examType === "General"
                            ? "bg-indigo-600/10 border-indigo-500 text-white"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        <span className="font-semibold text-sm">General Training</span>
                        <span className="text-[10px] text-slate-400">For global immigration & work</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="w-1/3 border border-slate-800 hover:border-slate-700 text-slate-400 font-medium py-3 rounded-xl transition cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="w-2/3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
                  >
                    Step 3: Timeline <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-sans font-bold text-white tracking-tight">Timeline & Dedicated Hours</h2>
                  <p className="text-sm text-slate-400 mt-1">Determine your sprint length to construct daily milestones.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Preparation Sprint Days</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => updateField("prepDays", "7")}
                        className={`py-4 rounded-xl border text-center transition cursor-pointer ${
                          formData.prepDays === "7"
                            ? "bg-indigo-600/15 border-indigo-500 text-white"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        <span className="font-bold text-lg block">7 Days</span>
                        <span className="text-[10px] text-slate-400">Rapid Ultra-Sprint</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => updateField("prepDays", "10")}
                        className={`py-4 rounded-xl border text-center transition cursor-pointer ${
                          formData.prepDays === "10"
                            ? "bg-indigo-600/15 border-indigo-500 text-white"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        <span className="font-bold text-lg block">10 Days</span>
                        <span className="text-[10px] text-slate-400">Deep Core Preparation</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Available Daily Study Hours</label>
                    <div className="grid grid-cols-3 gap-2">
                      {["1-2h", "3-4h", "5h+"].map((h) => (
                        <button
                          key={h}
                          type="button"
                          onClick={() => updateField("dailyHours", h)}
                          className={`py-2 px-3 text-xs font-medium rounded-lg border text-center transition cursor-pointer ${
                            formData.dailyHours === h
                              ? "bg-indigo-500/10 border-indigo-500 text-indigo-300"
                              : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                          }`}
                        >
                          {h}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-950 p-4 border border-slate-800/80 rounded-xl flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-indigo-400 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="text-xs font-mono text-indigo-300 uppercase tracking-wider">Sprint Speed Note</h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        To guarantee a **Band 8.5+**, we schedule 2 deep mocks alongside module drills. Daily review commitment is critical.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="w-1/3 border border-slate-800 hover:border-slate-700 text-slate-400 font-medium py-3 rounded-xl transition cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="w-2/3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
                  >
                    Step 4: SWOT Assessment <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-sans font-bold text-white tracking-tight">SWOT Analysis</h2>
                  <p className="text-sm text-slate-400 mt-1">Isolate potential vulnerabilities to calibrate AI assistance profiles.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Your Weakest Module</label>
                    <div className="grid grid-cols-2 gap-2">
                      {["Listening", "Reading", "Writing", "Speaking"].map((mod) => (
                        <button
                          key={mod}
                          type="button"
                          onClick={() => updateField("weakestModule", mod as any)}
                          className={`py-2 px-3 text-xs font-medium rounded-lg border text-center transition cursor-pointer ${
                            formData.weakestModule === mod
                              ? "bg-rose-500/10 border-rose-500 text-rose-300"
                              : "bg-slate-950 border-slate-800 text-slate-400"
                          }`}
                        >
                          {mod}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Your Strongest Module</label>
                    <div className="grid grid-cols-2 gap-2">
                      {["Listening", "Reading", "Writing", "Speaking"].map((mod) => (
                        <button
                          key={mod}
                          type="button"
                          onClick={() => updateField("strongestModule", mod as any)}
                          className={`py-2 px-3 text-xs font-medium rounded-lg border text-center transition cursor-pointer ${
                            formData.strongestModule === mod
                              ? "bg-emerald-500/10 border-emerald-500 text-emerald-300"
                              : "bg-slate-950 border-slate-800 text-slate-400"
                          }`}
                        >
                          {mod}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="w-1/3 border border-slate-800 hover:border-slate-700 text-slate-400 font-medium py-3 rounded-xl transition cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-2/3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 disabled:opacity-50 transition cursor-pointer"
                  >
                    {loading ? (
                      <>Creating Roadmap...</>
                    ) : (
                      <>
                        Initialize Roadmap <Sparkles className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </div>
  );
}
