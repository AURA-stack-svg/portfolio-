import { useEffect, useRef, useState } from "react";
import { GlassPanel } from "./GlassPanel";
import { Send, Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { PROFILE, ACHIEVEMENTS, RESUME_CONTEXT } from "@/data/resume";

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

export const GenUIChatbot = () => {
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "// neural-hub v1.0 — online\nI'm Shivam's digital twin. Ask me about my projects, internships, ML stack, or anything on the resume.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const stream = async (history: Msg[]) => {
    setBusy(true);
    setMessages((m) => [...m, { role: "assistant", content: "", streaming: true }]);

    const apiKey = import.meta.env.VITE_GROQ_API_KEY;
    if (!apiKey) {
      toast.error("Groq API key not configured. Add VITE_GROQ_API_KEY to .env");
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = {
          role: "assistant",
          content: "// error: API key not configured",
        };
        return next;
      });
      setBusy(false);
      return;
    }

    let assistantSoFar = "";
    const updateAssistant = (chunk: string) => {
      assistantSoFar += chunk;
      setMessages((prev) => {
        const next = [...prev];
        const last = next[next.length - 1];
        if (last?.role === "assistant") {
          next[next.length - 1] = { ...last, content: assistantSoFar, streaming: true };
        }
        return next;
      });
    };

    try {
      const messages = [
        {
          role: "system",
          content: SYSTEM_PROMPT,
        },
        ...history.map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      ];

      const resp = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages,
          temperature: 0.7,
          max_tokens: 500,
          stream: true,
        }),
      });

      if (!resp.ok) {
        const error = await resp.text();
        console.error("Groq API error:", error);
        toast.error("Chat failed. Check your API key.");
        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = {
            role: "assistant",
            content: "// error: could not reach groq api",
          };
          return next;
        });
        return;
      }

      if (!resp.body) {
        toast.error("No response from API");
        return;
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let streamDone = false;

      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") {
            streamDone = true;
            break;
          }

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) updateAssistant(content);
          } catch {
            // ignore parse errors
          }
        }
      }

      setMessages((prev) => {
        const next = [...prev];
        const last = next[next.length - 1];
        if (last?.role === "assistant") {
          next[next.length - 1] = { ...last, streaming: false };
        }
        return next;
      });
    } catch (err) {
      console.error(err);
      toast.error("Network error.");
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = {
          role: "assistant",
          content: "// connection failed",
        };
        return next;
      });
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
      className="overflow-hidden flex flex-col h-[420px] bg-zinc-950 border border-white/10 rounded-xl shadow-2xl"
    >
      {/* Terminal header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/5 bg-zinc-900/50">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500/50" />
          <span className="w-2 h-2 rounded-full bg-yellow-500/50" />
          <span className="w-2 h-2 rounded-full bg-green-500/50" />
        </div>
        <div className="font-mono text-[10px] text-white/40 flex items-center gap-2 uppercase tracking-widest">
          <Sparkles className="w-3 h-3 text-accent" />
          neural-hub
        </div>
        <span className="font-mono text-[9px] uppercase tracking-widest text-white/20">
          v1.0
        </span>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
        {messages.map((m, idx) => (
          <div key={idx} className="font-mono text-[11px] leading-relaxed">
            <div className="flex gap-3">
              <span
                className={
                  m.role === "user"
                    ? "text-accent shrink-0 select-none opacity-50"
                    : "text-primary shrink-0 select-none opacity-50"
                }
              >
                {m.role === "user" ? "USR ›" : "SYS ›"}
              </span>
              <pre
                className={`whitespace-pre-wrap font-mono text-white/80 flex-1 ${
                  m.streaming ? "caret" : ""
                }`}
              >
                {m.content}
              </pre>
            </div>
          </div>
        ))}
      </div>

      {/* Suggestions */}
      <div className="px-5 pb-3 flex flex-wrap gap-1.5">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            disabled={busy}
            onClick={() => send(s)}
            className="font-mono text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/5 text-white/40 border border-white/5 hover:border-accent/40 hover:text-accent transition-all disabled:opacity-40"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 px-4 py-3 border-t border-white/5 bg-zinc-900/30"
      >
        <span className="font-mono text-accent opacity-50">›</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={busy}
          placeholder={busy ? "PROCESS..." : "INPUT_QUERY..."}
          className="flex-1 bg-transparent outline-none font-mono text-xs text-white placeholder:text-white/20 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="p-1.5 rounded-md bg-accent text-black hover:bg-white transition-colors disabled:opacity-40"
          aria-label="Send"
        >
          {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
        </button>
      </form>
    </div>
  );
};
