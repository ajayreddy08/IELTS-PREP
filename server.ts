import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Middleware to log API requests
app.use((req, res, next) => {
  console.log(`[API REQUEST] ${req.method} ${req.url}`);
  next();
});

// Helper for calling Gemini-3.5-flash with safety parsing fallback
async function callGeminiJSON(prompt: string, systemInstruction?: string) {
  try {
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is missing on the server. Please add it to Secrets.");
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction || "You are an expert IELTS Examiner and Tutor. Respond in valid JSON only.",
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    });

    const text = response.text || "{}";
    try {
      return JSON.parse(text);
    } catch (parseErr) {
      console.error("Failed to parse JSON reply:", text, parseErr);
      // Clean markdown structures if Gemini added backticks
      const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();
      return JSON.parse(cleanText);
    }
  } catch (error: any) {
    console.error("Gemini request failed:", error);
    throw error;
  }
}

// 1. GENERATE PERSONALIZED ROADMAP ENDPOINT
app.post("/api/generate-roadmap", async (req, res) => {
  const {
    fullName,
    country,
    englishLevel,
    currentBand,
    targetBand,
    examType,
    prepDays,
    dailyHours,
    weakestModule,
    strongestModule,
  } = req.body;

  const daysNum = parseInt(prepDays) || 10;
  const prompt = `Create an intensive, high-yield IELTS study strategy of exactly ${daysNum} days. 
  Targeting IELTS Band ${targetBand || "8.5+"} for ${fullName} from ${country || "Unknown"}.
  English level: ${englishLevel || "Intermediate"}.
  Previous Band: ${currentBand || "None"}.
  Exam Type: ${examType || "Academic"}.
  Daily Study Hours: ${dailyHours || "3 hours"}.
  Weakest Module: ${weakestModule || "Writing"}.
  Strongest Module: ${strongestModule || "Reading"}.

  Your task is to generate complete daily tasks, mock dates, target areas, and focused vocabularies.
  You MUST return a JSON object containing:
  - summary: A motivational, highly personalized IELTS diagnostic assessment (1-2 sentences).
  - weakAreaStrategicTip: 1 targeted strategy to bypass major hazards in their weakest module.
  - coreDailyPlan: An array of exactly ${daysNum} elements. Each item MUST have:
    - day: Number (1 to ${daysNum})
    - focusModule: String (Listening, Reading, Writing, or Speaking)
    - title: String (brief day topic)
    - tasks: Array of strings (2-4 concrete high-yield practice tasks)
    - vocabularyFocus: String (topic like 'Sustainable Architecture', 'Macroeconomics')
    - simulatedXP: Number (e.g. 100)
    - mockTestAssigned: Boolean
    `;

  try {
    const roadmap = await callGeminiJSON(prompt, "You are an elite IELTS Examiner who knows exactly how to bridge gaps to reach Band 9 in minimal time.");
    res.json(roadmap);
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to generate plan" });
  }
});

// 2. EVALUATE WRITING ENDPOINT
app.post("/api/evaluate-writing", async (req, res) => {
  const { taskType, promptText, essayText, examType } = req.body;

  const prompt = `Evaluate code-named IELTS Writing ${taskType || "Task 2"} Essay (${examType || "Academic"}).
  
  Writing Prompt: "${promptText}"
  User Essay:
  "${essayText}"

  Examine strictly according to the official IELTS Band descriptors:
  1. Task Achievement / Response (How fully instructions are answered)
  2. Coherence & Cohesion (Paragraph structures, linkers)
  3. Lexical Resource (Vocabulary range/precision)
  4. Grammatical Range & Accuracy (Tense variance, voice, errors)

  Your analysis must return a JSON response containing:
  - overallBand: Number (e.g. 6.5, 7.5, 8.5, 9.0)
  - criteriaScores:
    - taskResponse: Number (0.0 - 9.0)
    - coherenceCohesion: Number (0.0 - 9.0)
    - lexicalResource: Number (0.0 - 9.0)
    - grammaticalRangeAccuracy: Number (0.0 - 9.0)
  - positiveFeedback: Array of strings (Strengths found)
  - suggestions: Array of strings (Advanced vocab substitutes, linking word options)
  - lineByLineCorrections: Array of objects with keys:
    - originalText: String (faulty fragment)
    - correction: String (perfect revision)
    - reason: String (grammar/style explanation)
  - band9Rewrite: String (A masterpiece rewrite of this exact essay hitting full Band 9 score. Maintain the user's original ideas but express them with gorgeous visual academic prose and structure)
  `;

  try {
    const evaluation = await callGeminiJSON(prompt, "You are a senior IELTS Writing examiner. You analyze mistakes item by item and provide Band 9 rewrites.");
    res.json(evaluation);
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to evaluate essay" });
  }
});

// 3. EVALUATE SPEAKING ENDPOINT
app.post("/api/evaluate-speaking", async (req, res) => {
  const { part, queryPrompt, studentTranscript } = req.body;

  const prompt = `Evaluate an IELTS Speaking module response (Part ${part || "2"}).
  Cue Card Topic / Prompt: "${queryPrompt}"
  Student Response (Speech Transcript):
  "${studentTranscript}"

  Examine strictly under IELTS speaking descriptors: Fluency, Coherence, Lexical variety, Grammar, Pronunciation indicator.
  
  Format your reply as valid JSON:
  - overallBand: Number (or half-increment e.g. 8.0)
  - fluencyScore: Number
  - vocabularyScore: Number
  - grammarScore: Number
  - feedback:
    - fluencyCoherenceRemarks: String
    - lexicalRemarks: String (highlight overused verbs/adjectives and give synonyms)
    - grammaticalRemarks: String
    - accentNeutralizationTips: String (provide phonetic visual advice for vocal delivery)
  - followUpDiscussionQuestions: Array of strings (3 follow-up Part 3 deeper questions based on this answer)
  `;

  try {
    const feedback = await callGeminiJSON(prompt, "You are a professional IELTS Speaking Examiner conducting an immersive simulation test.");
    res.json(feedback);
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to evaluate speech" });
  }
});

// 4. TUTOR CHATBOT ENDPOINT
app.post("/api/chat-tutor", async (req, res) => {
  const { messages, userPreference } = req.body;

  // Compile prompt context
  const targetBand = userPreference?.targetBand || "8.5";
  const weakest = userPreference?.weakestModule || "Writing";

  let chatHistoryPrompt = "";
  if (Array.isArray(messages)) {
    chatHistoryPrompt = messages.slice(-8).map((msg: any) => `${msg.role === "user" ? "Student" : "IELTS Ace Tutor"}: ${msg.content}`).join("\n");
  }

  const prompt = `Below is your conversation with an IELTS Aspirant preparing for Band ${targetBand}. Their weakest segment is ${weakest}.
  Provide direct, concise, high-yield guidance. Help with sentence structures, vocabulary, idioms, grammar, or tips.
  Keep replies engaging, supportive, formatted in beautiful, easily read Markdown, and strictly correct.
  
  Let's prioritize:
  - Directly answer their question
  - Provide a Band 9 micro-example if relevant
  - Offer 1 academic idiom/linker to elevate responses

  Conversation history:
  ${chatHistoryPrompt}

  Tutor Response:`;

  try {
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is missing on the server.");
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are 'IELTS Ace Tutor' - a friendly, master classroom facilitator aiming to push users to Band 9. Keep replies clear, actionable, structured in bold Markdown lists, and directly engaging.",
        temperature: 0.4,
      },
    });

    res.json({ reply: response.text || "I am processing your question. Please rephrase." });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Tutor server is sleeping" });
  }
});

// 5. AI CUSTOM READING PASSAGE GENERATOR
app.post("/api/generate-reading-test", async (req, res) => {
  const { type, theme } = req.body; // 'Academic' or 'General', 'Environment', etc.

  const prompt = `Generate a realistic miniature IELTS Reading Passage (${type || "Academic"}) centered on the theme: ${theme || "Scientific Discovery"}.
  
  Provide a passage of approximately 450-600 words, written in classic formal British journal/magazine prose, featuring elegant, dense grammatical structures and traps (distractors).

  Followed by 2 types of questions:
  1. True / False / Not Given (3 questions)
  2. Summary Completion (Fill in the blanks with exactly ONE word from passage - 3 questions)

  Your entire reply MUST be formatted as JSON with keys:
  - title: String
  - passage: String
  - tfQuestions: Array of objects:
    - id: Number
    - questionText: String
    - correctAnswer: String ('True' or 'False' or 'Not Given')
    - explanation: String (detailing the exact line & why distractors fail)
  - gapFillQuestions: Array of objects:
    - id: Number
    - sentenceWithGap: String (e.g., 'Researchers found that the [gap] is prone to expansion.')
    - correctAnswer: String (single word)
    - explanation: String
  `;

  try {
    const readingTest = await callGeminiJSON(prompt, "You are a lead test designer for Cambridge IELTS assessments, producing exact-level reading papers.");
    res.json(readingTest);
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to create reading mock" });
  }
});

// Start integration of Server and Client
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[IELTS ACE SERVER] Running on host 0.0.0.0 and port ${PORT}`);
  });
}

startServer();
