# 🎓 IELTS Ace

An elegant, full-stack, AI-powered IELTS preparation web application designed to help students master academic concepts and achieve a **Band 8.5 to 9.0**.

🌐 **Live Demo:** [https://ielts-ace-925649332426.asia-southeast1.run.app](https://ielts-ace-925649332426.asia-southeast1.run.app)

---

## ✨ Features

IELTS Ace is designed with high-contrast, modern UI typography ("Space Grotesk" & "Inter") and styled entirely with Tailwind CSS, delivering a native-feeling dark-slate environment that focuses on active study. 

### 1. 📊 Interactive Dashboard & Study Planner
- **Adaptive Roadmap:** Dynamic day-by-day practice activities structured logically around high-scoring IELTS patterns.
- **Analytics Visualization:** Built-in charts displaying cumulative simulated score metrics (Overall Band progressions).
- **Personalized Onboarding:** Tailors targets based on the user's specific target band (e.g. Band 8.5) and current exam schedule.

### 2. 🗣️ Speaking Studio Module
- **Dual Response Flow:** Supports transcribing spoken responses in real-time using the browser's native **Web Speech API** or inputting written drafts.
- **Deep AI Feedback:** Powers granular evaluations against official evaluation criteria (Fluency, Pronunciation, Grammatical Range, Lexical Resource) with detailed improvement comments using Gemini.
- **Text-to-Speech Prompting:** Audio pronunciation playback for IELTS Speaking Cue Cards.

### 3. ✍️ Writing Evaluation Engine
- **Task 1 & Task 2 Support:** Includes pre-loaded essays focusing on data synthesis, bar charts, maps, or argumentative essays.
- **Advanced Diagnostic Feedback:** Scores writing and produces a segmented diagnostic card including precise grammatical corrections and a high-band sample model paper.

### 4. 📖 Reading Practice Suite
- **Aesthetic Dual-Pane Split Layout:** Read the academic passage on the left while answering simulated questions on the right.
- **Integrated Highlighter:** Double-click or click-and-drag any sentence to highlight the text, helping with scanning and skimming.
- **Instant Grading:** Self-assessment on sentence completion tests with error highlighting.

### 5. 🎧 Listening Lab
- **Dynamic Simulated Audio:** TTS audio synthesis mimicking live section dialogues in IELTS exams.
- **Interactive Forms:** Multi-stage listening mock tests with interactive answer validation and band score reporting.

---

## 🛠️ Built With

- **Front-end:** React 19, TypeScript, Tailwind CSS, Motion (Framer Motion), Recharts
- **Back-end Orchestrator:** Express.js (Node.js full-stack container)
- **Compilers & Bundlers:** Vite, esbuild, tsx
- **AI Core:** Google GenAI / Gemini API for predictive scoring and feedback

---

## 🚀 Setting Up Locally

Follow these steps to clone the application and run it on your machine.

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) 

### 1. Obtain Code
You can download your project code using the AI Studio menu (**Export to GitHub** or **Download as ZIP**). Extract or navigate to your project directory:

```bash
cd ielts-ace
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory and enter your Gemini API key:

```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

### 4. Start Development Server
Run the local full-stack server using `tsx`:

```bash
npm run dev
```

The application will be accessible at [http://localhost:3000](http://localhost:3000).

---

## 📦 Production Build & Deployment

The application compiles both client-side assets and the custom Express server seamlessly:

```bash
# Build the production client assets and the server bundle
npm run build

# Start the optimized Node server
npm run start
```

---

## 🎨 How to Showcase This on Your GitHub Profile

To make your GitHub repository look exceptionally clean and appeal to recruiters or developers, consider these steps:

1. **Include Live Links:** Add the live URL `https://ielts-ace-925649332426.asia-southeast1.run.app` in your repository details section right at the top of your GitHub page!
2. **Add Visuals:** Put screenshots of key areas (such as the **Speaking Studio analysis** or the **Active Dashboard**) directly in this README! You can drop images into a `/readme-assets` folder and link them here using `![Dashboard](./readme-assets/dashboard.png)`.
3. **Write a LinkedIn/Social Post:** Link your repository with a video walk-through demonstrating the AI Speaking / Writing features.
