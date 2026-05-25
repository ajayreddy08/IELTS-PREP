import { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Sparkles, RefreshCw, X, HelpCircle } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface AIChatbotProps {
  userTargetBand: string;
  userWeakestModule: string;
}

export default function AIChatbot({ userTargetBand, userWeakestModule }: AIChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I am your **IELTS Ace AI Tutor**. I know exactly how examiners grade structures to reach Band 8.5 to 9. Ask me anything about grammar, essay patterns, speaking topics, or vocabulary!"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const presetSuggestions = [
    "What is a standard Task 2 essay structure?",
    "Give me 3 advanced synonyms for 'very big'",
    "Suggest cohesive linking words for high bands",
    "Explain how to stay calm during Speaking Part 2"
  ];

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (textToSend?: string) => {
    const activeText = textToSend || inputText;
    if (!activeText.trim()) return;

    if (!textToSend) setInputText("");

    const newMessages = [...messages, { role: "user" as const, content: activeText }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const response = await fetch("/api/chat-tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages,
          userPreference: {
            targetBand: userTargetBand,
            weakestModule: userWeakestModule
          }
        })
      });

      if (!response.ok) throw new Error();
      const data = await response.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (err) {
      // Local fallback suggestions
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Tutor server pipeline is momentarily offline, but here is a **Band 9 Vocabulary hint**: Avoid writing colloquial descriptors. Instead of 'AI is getting bigger', draft 'The development of cognitive technologies is expanding rapidly across industries.'"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="ai-chatbot-root" className="bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl flex flex-col h-[550px] overflow-hidden">
      
      {/* Visual header */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-indigo-500/10 border border-indigo-500/20 rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-sans font-bold text-white">IELTS Ace AI Tutor</h3>
            <span className="text-[10px] font-mono text-indigo-400">Classroom Support Assistant</span>
          </div>
        </div>
      </div>

      {/* Suggestion Chips list when conversation is simple/short */}
      {messages.length === 1 && (
        <div className="mb-4 space-y-1.5 shrink-0 text-left">
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5 text-slate-500" /> Presets Study queries:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {presetSuggestions.map((sug, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(sug)}
                className="py-1 px-2 text-[10px] text-indigo-300 font-mono bg-indigo-500/5 hover:bg-indigo-500/10 border border-indigo-500/10 rounded-lg text-left transition cursor-pointer"
              >
                {sug}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Scrollable bubble logs */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1 scroll-smooth">
        {messages.map((msg, idx) => {
          const isUser = msg.role === "user";
          return (
            <div key={idx} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-2xl p-3.5 text-xs text-left leading-relaxed font-sans ${
                isUser 
                  ? "bg-indigo-600 text-white rounded-tr-none" 
                  : "bg-slate-950 border border-slate-800 text-slate-300 rounded-tl-none prose prose-invert max-w-none"
              }`}>
                {msg.content}
              </div>
            </div>
          );
        })}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl rounded-tl-none p-3.5 text-xs text-slate-400 flex items-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Drafting customized response...
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Inputs tray */}
      <div className="flex gap-2 shrink-0">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder="Ask about templates, paragraphs, spellings, vocabulary..."
          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-indigo-500 transition"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={loading || !inputText.trim()}
          className="p-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl transition cursor-pointer font-bold"
        >
          <Send className="w-4 h-4 animate-pulse" />
        </button>
      </div>
    </div>
  );
}
