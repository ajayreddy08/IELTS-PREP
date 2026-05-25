export interface UserOnboarding {
  fullName: string;
  email: string;
  country: string;
  englishLevel: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  currentBand: string; // "None" or "5.0" - "9.0"
  targetBand: string; // "7.0" - "9.0"
  examType: "Academic" | "General";
  prepDays: string; // "7" or "10"
  dailyHours: string; // "1-2h", "3-4h", "5h+"
  weakestModule: "Listening" | "Reading" | "Writing" | "Speaking";
  strongestModule: "Listening" | "Reading" | "Writing" | "Speaking";
}

export interface RoadmapDay {
  day: number;
  focusModule: "Listening" | "Reading" | "Writing" | "Speaking";
  title: string;
  tasks: string[];
  vocabularyFocus: string;
  simulatedXP: number;
  mockTestAssigned: boolean;
}

export interface StudyPlan {
  summary: string;
  weakAreaStrategicTip: string;
  coreDailyPlan: RoadmapDay[];
}

export interface PracticeSession {
  id: string;
  date: string;
  module: "Listening" | "Reading" | "Writing" | "Speaking" | "Mock";
  score: number; // For listening/reading (0-40) or bands (1-9)
  bandPrediction: number; // IELTS Band (0-9)
  timeSpent: number; // in seconds
}

export interface VocabWord {
  word: string;
  type: string; // "noun", "verb", "adjective", etc.
  definition: string;
  example: string;
  collocations?: string[];
}

export interface EssayCorrection {
  originalText: string;
  correction: string;
  reason: string;
}

export interface WritingEvaluation {
  overallBand: number;
  criteriaScores: {
    taskResponse: number;
    coherenceCohesion: number;
    lexicalResource: number;
    grammaticalRangeAccuracy: number;
  };
  positiveFeedback: string[];
  suggestions: string[];
  lineByLineCorrections: EssayCorrection[];
  band9Rewrite: string;
}

export interface SpeakingFeedback {
  overallBand: number;
  fluencyScore: number;
  vocabularyScore: number;
  grammarScore: number;
  feedback: {
    fluencyCoherenceRemarks: string;
    lexicalRemarks: string;
    grammaticalRemarks: string;
    accentNeutralizationTips: string;
  };
  followUpDiscussionQuestions: string[];
}
