import { Trophy, Award, Flame, Star, CheckCircle2 } from "lucide-react";
import { SH_LEADERBOARD, SH_BADGES } from "../utils/mockData";

interface LeaderboardProps {
  userXP: number;
  userStreak: number;
  unlockedBadges: string[];
}

export default function Leaderboard({ userXP, userStreak, unlockedBadges }: LeaderboardProps) {
  // Merge user statistics into standard global list mock
  const userScoreRow = {
    name: "You (Aspirant)",
    country: "Local System",
    xp: userXP,
    badgeCount: unlockedBadges.length,
    band: userXP > 800 ? "8.5" : userXP > 400 ? "7.5" : "6.5",
    isUserRow: true
  };

  const fullList = [...SH_LEADERBOARD, userScoreRow].sort((a, b) => b.xp - a.xp);

  return (
    <div id="leaderboard-root" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Gamified Rankings list (Cols 7) */}
      <div className="lg:col-span-7 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
        <div>
          <h2 className="text-xl font-sans font-bold text-white flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500 animate-bounce" /> Active Study Group Leaderboard
          </h2>
          <p className="text-xs text-slate-400">Complete exercises, mock sessions, and flashcard learning to optimize your simulated ranks.</p>
        </div>

        <div className="space-y-2 font-mono text-xs">
          {fullList.map((st, idx) => (
            <div 
              key={idx}
              className={`flex items-center justify-between p-4 rounded-xl border transition ${
                st.isUserRow 
                  ? "bg-indigo-950/20 border-indigo-500 text-indigo-250 font-bold" 
                  : "bg-slate-950/80 border-slate-900 text-slate-300 hover:border-slate-800"
              }`}
            >
              <div className="flex items-center gap-4">
                <span className={`w-6 text-center text-sm font-black ${
                  idx === 0 ? "text-amber-500" : idx === 1 ? "text-slate-400" : idx === 2 ? "text-amber-700" : "text-slate-600"
                }`}>
                  #{idx + 1}
                </span>
                <div>
                  <span className="text-sm text-white font-sans block leading-tight">{st.name}</span>
                  <span className="text-[10px] text-slate-500 block">{st.country}</span>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 block uppercase">Badges</span>
                  <span className="text-slate-300">{st.badgeCount} Unlocked</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 block uppercase">Total XP</span>
                  <span className="text-indigo-400">{st.xp} Pts</span>
                </div>
                <div className="text-right bg-indigo-500/5 py-1 px-2 rounded-lg border border-indigo-500/10">
                  <span className="text-[10px] text-indigo-400 block uppercase font-bold">Band</span>
                  <span className="text-indigo-300 font-bold">~{st.band}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Badges descriptions rules checklist panel (Cols 5) */}
      <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
        <div>
          <h3 className="text-md font-sans font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-400" /> Achievement Badge Manual
          </h3>
          <p className="text-xs text-slate-400">Track and unlock rewards by hitting precise educational study benchmarks.</p>
        </div>

        <div className="space-y-4">
          {SH_BADGES.map((badge) => {
            const hasBadge = unlockedBadges.includes(badge.id);
            return (
              <div 
                key={badge.id}
                className={`p-4 rounded-xl border flex items-start gap-3.5 transition ${
                  hasBadge 
                    ? "bg-slate-950 border-indigo-900/30 text-slate-300" 
                    : "bg-slate-950/40 border-slate-900 text-slate-600 opacity-65"
                }`}
              >
                <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                  hasBadge ? badge.color : "bg-slate-900 text-slate-700"
                }`}>
                  <Star className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-left">
                  <div className="flex items-center gap-2">
                    <h4 className={`text-xs font-bold font-sans ${hasBadge ? "text-white" : "text-slate-500"}`}>
                      {badge.name}
                    </h4>
                    {hasBadge && (
                      <span className="bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[9px] px-1.5 py-0.5 rounded uppercase font-mono font-bold">
                        Unlocked
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 leading-normal">
                    {badge.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
