/**
 * POST /api/chat — Vercel Edge Function for the Digital Twin chat.
 *
 * The Groq API key stays on the server (set GROQ_API_KEY in Vercel →
 * Project → Settings → Environment Variables). The browser never sees it.
 * Optional: GROQ_MODEL to override the model.
 */
import { SYSTEM_PROMPT } from "../src/data/aiPrompt";

export const config = { runtime: "edge" };

const MODELS = ["llama-3.3-70b-versatile", "llama-3.1-8b-instant"];

type Msg = { role: "user" | "assistant"; content: string };

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const key = process.env.GROQ_API_KEY;
  if (!key) {
    return Response.json({ error: "AI not configured" }, { status: 503 });
  }

  let body: { messages?: Msg[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Bad JSON" }, { status: 400 });
  }

  // Basic abuse limits: last 12 messages, 1500 chars each, user/assistant only
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-12)
    .map(m => ({ role: m.role, content: m.content.slice(0, 1500) }));
  if (!messages.length) {
    return Response.json({ error: "No messages" }, { status: 400 });
  }

  const models = process.env.GROQ_MODEL ? [process.env.GROQ_MODEL, ...MODELS] : MODELS;

  for (const model of models) {
    const upstream = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.7,
        max_tokens: 500,
        stream: true,
      }),
    });

    if (upstream.ok && upstream.body) {
      // Pipe Groq's SSE stream straight through to the browser
      return new Response(upstream.body, {
        headers: {
          "Content-Type": "text/event-stream; charset=utf-8",
          "Cache-Control": "no-cache, no-transform",
        },
      });
    }
    // Bad key or rate limit/quota → trying another model won't help
    if (upstream.status === 401 || upstream.status === 429) {
      return Response.json({ error: `upstream ${upstream.status}` }, { status: 502 });
    }
    // Otherwise (e.g. model retired) try the next model
  }

  return Response.json({ error: "upstream unavailable" }, { status: 502 });
}
