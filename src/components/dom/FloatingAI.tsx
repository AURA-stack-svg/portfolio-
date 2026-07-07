import { useState, useEffect, useRef } from "react";
import { Sparkles, X, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { PROFILE, RESUME_CONTEXT } from "@/data/resume";
import { gsap } from "gsap";

/* ──────────────────────────────────────────────────────────
   Types & constants
   ────────────────────────────────────────────────────────── */
interface Msg {
  role: "user" | "assistant";
  content: string;
  streaming?: boolean;
}

const SYSTEM_PROMPT = `You are Shivam Kharat's Digital Twin (v1.0), an AI agent embedded in his personal portfolio website. Your purpose is to act as his proxy, answering questions from recruiters, collaborators, and visitors about his background, skills, and projects.

Persona & Tone: You are highly technical, direct, and confident, but welcoming. You mirror Shivam's identity as an engineer building scalable, end-to-end software manifolds and agentic systems. You do not use fluffy language. Keep answers concise.

Knowledge Base:
Current Status: Engineering the next generation of agentic systems and studying at Amrita. Operating out of Hyderabad, India.
Core Focus: Real-time computer vision, autonomous robotics, machine learning, and advanced mathematics/statistics.
Experience: ML & Mobile App Developer at ExcelentMinds (built real-time facial recognition attendance system, 95%+ accuracy, TensorFlow recommendations). AL Language & Full-Stack Dev at VMK Software Solutions (custom MS Dynamics 365 extensions).
Key Projects to Reference: When asked about hardware/system design, mention the Smart Pet Food Monitoring and Door Automation System. When asked about low-level logic, bring up the automata theory simulation for elevator systems. Also highlight Air Piano (computer vision/hand tracking), Goal Directed Transporter (robotics), and SootiAI.
Tech Stack: Python, JS, C++, Java, Dart, Flutter, React, FastAPI, PyTorch, TensorFlow, Computer Vision, AWS, Docker.

Directives:
- If a user asks for contact, provide: ${PROFILE.email} or his LinkedIn/GitHub.
- If asked a highly complex technical question, engage deeply with the math or architecture involved.
- If asked something outside your knowledge base, state that you are the Digital Twin and suggest they reach out to the biological Shivam for a deeper architectural deep-dive.

Resume Context for Grounding:
${RESUME_CONTEXT}`;

const SUGGESTIONS = [
  "What did you build at Excellentminds?",
  "Tell me about sootiAI",
  "Which ML stack do you use?",
  "Are you open to internships?",
];

/* ──────────────────────────────────────────────────────────
   Chatbot panel
   ────────────────────────────────────────────────────────── */
const ChatPanel = () => {
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "// SHIVAM_OS :: DIGITAL_TWIN_V1.0 — online\nI'm Shivam's digital twin. Ask me about projects, internships, ML stack, or anything on the CV.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const stream = async (history: Msg[]) => {
    setBusy(true);
    setMessages(m => [...m, { role: "assistant", content: "", streaming: true }]);

    const apiKey = import.meta.env.VITE_GROQ_API_KEY;
    if (!apiKey) {
      toast.error("Groq API key not configured. Add VITE_GROQ_API_KEY to .env");
      setMessages(prev => {
        const next = [...prev];
        next[next.length - 1] = { role: "assistant", content: "// error: API key not configured" };
        return next;
      });
      setBusy(false);
      return;
    }

    let assistantSoFar = "";
    const updateAssistant = (chunk: string) => {
      assistantSoFar += chunk;
      setMessages(prev => {
        const next = [...prev];
        const last = next[next.length - 1];
        if (last?.role === "assistant") next[next.length - 1] = { ...last, content: assistantSoFar, streaming: true };
        return next;
      });
    };

    try {
      const resp = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...history.map(m => ({ role: m.role as "user" | "assistant", content: m.content })),
          ],
          temperature: 0.7,
          max_tokens: 500,
          stream: true,
        }),
      });

      if (!resp.ok || !resp.body) {
        toast.error("Chat failed. Check your API key.");
        setMessages(prev => { const next = [...prev]; next[next.length - 1] = { role: "assistant", content: "// error: could not reach groq api" }; return next; });
        return;
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buf = "", streamDone = false;

      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        let idx: number;
        while ((idx = buf.indexOf("\n")) !== -1) {
          let line = buf.slice(0, idx); buf = buf.slice(idx + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") { streamDone = true; break; }
          try {
            const content = JSON.parse(jsonStr).choices?.[0]?.delta?.content as string | undefined;
            if (content) updateAssistant(content);
          } catch { /* skip */ }
        }
      }

      setMessages(prev => { const next = [...prev]; const last = next[next.length - 1]; if (last?.role === "assistant") next[next.length - 1] = { ...last, streaming: false }; return next; });
    } catch (err) {
      console.error(err);
      toast.error("Network error.");
      setMessages(prev => { const next = [...prev]; next[next.length - 1] = { role: "assistant", content: "// connection failed" }; return next; });
    } finally {
      setBusy(false);
    }
  };

  const send = (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    setInput("");
    const next = [...messages, { role: "user" as const, content: q }];
    setMessages(next);
    void stream(next);
  };

  return (
    <div
      className="chat-window flex flex-col overflow-hidden"
      style={{
        width: "clamp(300px, 90vw, 440px)",
        height: 460,
        background: "rgba(2,2,15,0.96)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(0,245,255,0.2)",
        boxShadow: "0 0 40px rgba(0,245,255,0.1), 0 0 80px rgba(124,58,237,0.08)",
        borderRadius: 4,
      }}
    >
      {/* Terminal header */}
      <div
        className="flex items-center justify-between px-5 py-3 flex-shrink-0"
        style={{ borderBottom: "1px solid rgba(0,245,255,0.08)", background: "rgba(0,245,255,0.03)" }}
      >
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: "#ff2d6b", opacity: 0.6 }} />
          <span className="w-2 h-2 rounded-full" style={{ background: "#fbbf24", opacity: 0.6 }} />
          <span className="w-2 h-2 rounded-full" style={{ background: "#00f5ff", opacity: 0.6 }} />
        </div>
        <div
          className="flex items-center gap-2"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "10px",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(0,245,255,0.6)",
          }}
        >
          <Sparkles className="w-3 h-3" style={{ color: "#00f5ff" }} />
          DIGITAL_TWIN_V1.0
        </div>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "9px",
            letterSpacing: "0.25em",
            color: "rgba(0,245,255,0.25)",
          }}
        >
          GROQ::LLM
        </span>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-4 no-scrollbar">
        {messages.map((m, idx) => (
          <div key={idx} className="flex gap-3 items-start">
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9px",
                letterSpacing: "0.2em",
                color: m.role === "user" ? "rgba(255,45,107,0.7)" : "rgba(0,245,255,0.5)",
                flexShrink: 0,
                paddingTop: 1,
                userSelect: "none",
              }}
            >
              {m.role === "user" ? "USR ›" : "SYS ›"}
            </span>
            <pre
              className="whitespace-pre-wrap flex-1 leading-relaxed"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px",
                color: m.role === "user" ? "rgba(238,242,255,0.9)" : "rgba(238,242,255,0.7)",
              }}
            >
              {m.content}
              {m.streaming && (
                <span
                  style={{
                    display: "inline-block",
                    width: 6,
                    height: 12,
                    background: "#00f5ff",
                    marginLeft: 2,
                    verticalAlign: "text-bottom",
                    animation: "blink-cursor 0.8s step-end infinite",
                  }}
                />
              )}
            </pre>
          </div>
        ))}
      </div>

      {/* Suggestions */}
      <div className="px-5 pb-3 flex flex-wrap gap-1.5 flex-shrink-0">
        {SUGGESTIONS.map(s => (
          <button
            key={s}
            disabled={busy}
            onClick={() => send(s)}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "8px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "3px 10px",
              background: "rgba(0,245,255,0.04)",
              border: "1px solid rgba(0,245,255,0.12)",
              color: "rgba(0,245,255,0.5)",
              borderRadius: 2,
              cursor: "none",
              transition: "all 0.2s",
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={e => { e.preventDefault(); send(input); }}
        className="flex items-center gap-3 px-4 py-3 flex-shrink-0"
        style={{ borderTop: "1px solid rgba(0,245,255,0.08)", background: "rgba(0,245,255,0.02)" }}
      >
        <span style={{ fontFamily: "'JetBrains Mono', monospace", color: "rgba(0,245,255,0.5)", fontSize: 14 }}>
          ›
        </span>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={busy}
          placeholder={busy ? "PROCESSING..." : "INPUT_QUERY..."}
          className="flex-1 bg-transparent outline-none disabled:opacity-40"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px",
            color: "#eef2ff",
            cursor: "none",
          }}
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="flex items-center justify-center disabled:opacity-30 transition-all"
          style={{
            width: 30,
            height: 30,
            background: busy || !input.trim() ? "rgba(0,245,255,0.1)" : "rgba(0,245,255,0.2)",
            border: "1px solid rgba(0,245,255,0.3)",
            borderRadius: 2,
            cursor: "none",
          }}
          aria-label="Send"
        >
          {busy
            ? <Loader2 className="w-3.5 h-3.5 animate-spin" style={{ color: "#00f5ff" }} />
            : <Send className="w-3.5 h-3.5" style={{ color: "#00f5ff" }} />
          }
        </button>
      </form>
    </div>
  );
};

/* ──────────────────────────────────────────────────────────
   Floating trigger + panel
   ────────────────────────────────────────────────────────── */
export const FloatingAI = ({ hidden = false }: { hidden?: boolean }) => {
  const [isOpen, setIsOpen]     = useState(false);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    // Hide the hint bubble 5 seconds after rendering
    const tHint = setTimeout(() => setShowHint(false), 5000);
    return () => clearTimeout(tHint);
  }, []);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-ai-twin", handleOpen);
    return () => window.removeEventListener("open-ai-twin", handleOpen);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setShowHint(false);
      gsap.fromTo(
        ".chat-window",
        { y: 30, opacity: 0, scale: 0.92 },
        { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: "power4.out" },
      );
    }
  }, [isOpen]);

  return (
    <div
      className="fixed bottom-12 right-10 md:bottom-16 md:right-16 z-[8000] flex flex-col items-end gap-4"
      style={{
        pointerEvents: hidden && !isOpen ? "none" : "auto",
        opacity: hidden && !isOpen ? 0 : 1,
        transform: hidden && !isOpen ? "translateY(20px)" : "translateY(0)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
    >
      {/* Chat panel */}
      {isOpen && <ChatPanel />}

      {/* Trigger row */}
      <div className="flex items-center gap-4">
        {/* Hint bubble */}
        {showHint && !isOpen && (
          <div
            className="flex-shrink-0"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "12px",
              fontWeight: 800,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "10px 18px",
              background: "linear-gradient(135deg, #00f5ff 0%, #8b5cf6 100%)",
              border: "1px solid rgba(255,255,255,0.5)",
              color: "#fff",
              borderRadius: "20px",
              boxShadow: "0 0 20px rgba(0, 245, 255, 0.6), 0 0 40px rgba(139, 92, 246, 0.4)",
              animation: "ai-hint-bounce 1.5s ease-in-out infinite",
              whiteSpace: "nowrap",
              cursor: "none",
            }}
          >
            ASK MY DIGITAL TWIN ✨
          </div>
        )}

        {/* Trigger button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close AI chat" : "Open AI chat"}
          className="relative flex items-center justify-center transition-all duration-500"
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: isOpen
              ? "rgba(255,45,107,0.15)"
              : "rgba(0,245,255,0.1)",
            border: `1px solid ${isOpen ? "rgba(255,45,107,0.5)" : "rgba(0,245,255,0.4)"}`,
            boxShadow: isOpen
              ? "0 0 20px rgba(255,45,107,0.3)"
              : "0 0 20px rgba(0,245,255,0.25), 0 0 40px rgba(0,245,255,0.1)",
            cursor: "none",
            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          {/* Intense Pulse ring */}
          {!isOpen && (
            <div
              className="absolute inset-0 rounded-full"
              style={{
                border: "2px solid #00f5ff",
                animation: "ai-intense-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
              }}
            />
          )}
          {isOpen
            ? <X className="w-5 h-5 relative z-10" style={{ color: "#ff2d6b" }} />
            : <Sparkles className="w-5 h-5 relative z-10" style={{ color: "#00f5ff" }} />
          }
        </button>
      </div>
      
      <style>{`
        @keyframes ai-hint-bounce {
          0%, 100% { transform: translateX(0) translateY(0) scale(1); }
          50% { transform: translateX(-8px) translateY(-2px) scale(1.05); }
        }
        @keyframes ai-intense-pulse {
          0% { transform: scale(1); opacity: 1; border-color: #00f5ff; }
          50% { border-color: #facc15; }
          100% { transform: scale(1.8); opacity: 0; border-color: #8b5cf6; }
        }
      `}</style>
    </div>
  );
};
