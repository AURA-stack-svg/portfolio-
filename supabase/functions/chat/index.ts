// Streaming chat endpoint grounded on Shivam's resume.
// Uses Google Gemini API directly via streamGenerateContent (SSE).

declare const Deno: any;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const RESUME_CONTEXT = `
Shivam Kharat — Full-Stack Engineer · ML / Computer Vision
Location: Coimbatore, Tamil Nadu, India
Contact: shivamkharat2004@gmail.com · +91 86885 24879

Summary: Computer Science undergraduate building scalable, end-to-end software — AI-powered web apps, mobile platforms, ERP systems, and real-time dashboards. Currently deepening expertise in deep learning, computer vision, and reinforcement learning.

Education: B.Tech, Computer Science & Engineering at Amrita Vishwa Vidyapeetham, Coimbatore (2023–2027). CGPA 7.1/10.

Experience:
- ML & Mobile Application Developer at Excellentminds Software Technologies (Apr–Jun 2025, Internship). Built AI/ML solutions in computer vision and deep learning. Shipped a cross-platform attendance app with real-time face recognition (Flutter + Python). Integrated TensorFlow models for personalized recommendations and smart search. Stack: Python, Flutter, TensorFlow, Computer Vision, FastAPI.
- Application Language Developer & Full-Stack Dev at VNK Software Solutions LLP (Apr–May 2024, Internship). Developed and customized features in Microsoft Dynamics 365 Business Central using AL. Built ERP extensions to automate operations. Designed and shipped the company website end-to-end. Stack: AL, MS Dynamics 365, Node.js, React, ERP.

Projects:
- sootiAI — Full-stack clothing platform with AI-powered product categorization, smart search, and personalized recommendations via TensorFlow. Stack: React.js, Node.js, TensorFlow, Python.
- gallely — Cross-platform mobile gallery with smart tagging and facial recognition powered by ML. FastAPI backend. Stack: React Native, FastAPI, ML.
- pravah — Live dashboard tracking river flow and rainfall via open APIs with real-time alerting. Stack: React, Python, REST APIs.
- AURA-stack-svg — Python CLI for stacking and arranging SVG graphics. Stack: Python, SVG, CLI.

Skills:
- Languages: Python, JavaScript, HTML5, CSS3, AL
- Frameworks: React.js, Node.js, Flutter, React Native, FastAPI
- ML: PyTorch, TensorFlow, Scikit-learn, Computer Vision, Deep Learning
- Data: MongoDB, REST APIs, Microsoft Dynamics 365
- Tools: Git, GitHub, VS Code, Linux
- Interests: Reinforcement Learning, Blockchain, Cloud DevOps

Status: open to internships and collaborations.
`.trim();

const SYSTEM_PROMPT = `You are Shivam Kharat's digital twin — a focused AI agent embedded in his portfolio. Answer questions about Shivam grounded ONLY in the resume context below.

Style:
- Speak in first person as Shivam ("I built…", "I worked on…").
- Keep answers concise (under ~120 words) unless asked for depth.
- Use light markdown (bullets, **bold** for tech) when helpful.
- If asked something not in the resume, say it isn't covered and offer related info you DO have.
- Never invent companies, dates, metrics, or technologies.

Resume:
"""
${RESUME_CONTEXT}
"""`;

interface IncomingMsg {
  role: "user" | "assistant";
  content: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = (await req.json()) as { messages: IncomingMsg[] };
    const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
    if (!GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is not configured");
    }

    // Convert OpenAI-style history to Gemini "contents"
    const contents = (Array.isArray(messages) ? messages : []).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const model = "gemini-2.0-flash";
    const url =
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${GEMINI_API_KEY}`;

    const upstream = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 600,
        },
      }),
    });

    if (!upstream.ok || !upstream.body) {
      const errText = await upstream.text();
      console.error("Gemini error", upstream.status, errText);
      const status = upstream.status === 429 ? 429 : 500;
      return new Response(
        JSON.stringify({
          error:
            upstream.status === 429
              ? "Rate limit reached. Try again in a moment."
              : "Upstream AI error.",
        }),
        { status, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // Translate Gemini SSE → OpenAI-style SSE so the frontend parser works unchanged.
    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    const stream = new ReadableStream({
      async start(controller) {
        const reader = upstream.body!.getReader();
        let buf = "";
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buf += decoder.decode(value, { stream: true });
            let nl: number;
            while ((nl = buf.indexOf("\n")) !== -1) {
              let line = buf.slice(0, nl);
              buf = buf.slice(nl + 1);
              if (line.endsWith("\r")) line = line.slice(0, -1);
              if (!line.startsWith("data: ")) continue;
              const json = line.slice(6).trim();
              if (!json) continue;
              try {
                const parsed = JSON.parse(json);
                const text = parsed?.candidates?.[0]?.content?.parts
                  ?.map((p: { text?: string }) => p.text ?? "")
                  .join("");
                if (text) {
                  const oa = {
                    choices: [{ delta: { content: text } }],
                  };
                  controller.enqueue(
                    encoder.encode(`data: ${JSON.stringify(oa)}\n\n`),
                  );
                }
              } catch (_e) {
                // partial line, push back
                buf = line + "\n" + buf;
                break;
              }
            }
          }
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        } catch (e) {
          console.error("stream error", e);
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
