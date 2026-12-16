import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import { countries, equipment, scenarios } from "@/lib/data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const requestCounts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 12;

type HistoryItem = { role?: string; text?: string };

function localKnowledge(query: string) {
  const terms = query.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 2);
  const scored: { score: number; text: string }[] = [];
  for (const item of equipment) {
    const text = `${item.name}. ${item.category}. ${item.description}. Origin: ${item.origin}. History: ${item.history}. Specifications: ${item.specifications.map(s => `${s.label}: ${s.value}`).join("; ")}`;
    const score = terms.reduce((n, term) => n + (text.toLowerCase().includes(term) ? 1 : 0), 0);
    if (score > 0) scored.push({ score, text });
  }
  for (const item of countries) {
    const text = `${item.name}. Region: ${item.region}. Capital: ${item.capital}. Overview: ${item.overview}. Sections: ${item.sections.map(s => `${s.title}: ${s.summary} ${s.bullets.join("; ")}`).join(". ")}`;
    const score = terms.reduce((n, term) => n + (text.toLowerCase().includes(term) ? 1 : 0), 0);
    if (score > 0) scored.push({ score, text });
  }
  for (const item of scenarios) {
    const text = `${item.title}. ${item.category}. ${item.summary}. ${item.debrief}`;
    const score = terms.reduce((n, term) => n + (text.toLowerCase().includes(term) ? 1 : 0), 0);
    if (score > 0) scored.push({ score, text });
  }
  return scored.sort((a,b) => b.score-a.score).slice(0,5).map(x=>x.text).join("\n\n");
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin) {
    const configuredBase = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
    const requestOrigin = `${request.nextUrl.protocol}//${request.nextUrl.host}`;
    if (configuredBase ? origin !== configuredBase : origin !== requestOrigin) {
      return NextResponse.json({ error: "This request cannot be accepted from another website." }, { status: 403, headers: { "Cache-Control": "no-store" } });
    }
  }
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return NextResponse.json({ error: "Send this request as JSON." }, { status: 415, headers: { "Cache-Control": "no-store" } });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return NextResponse.json({ error: "Atlas AI is not configured yet. Add your Gemini key to .env.local as GEMINI_API_KEY, then restart the website." }, { status: 503 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const current = requestCounts.get(ip);
  if (current && current.resetAt > now && current.count >= MAX_REQUESTS) {
    return NextResponse.json({ error: "You've reached the temporary chat limit. Please wait a minute and try again." }, { status: 429 });
  }
  if (!current || current.resetAt <= now) requestCounts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  else requestCounts.set(ip, { count: current.count + 1, resetAt: current.resetAt });

  try {
    const body = await request.json() as { message?: string; history?: HistoryItem[] };
    const message = typeof body.message === "string"
      ? body.message.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, 1200)
      : "";
    if (!message) return NextResponse.json({ error: "Please enter a question." }, { status: 400 });

    const history = Array.isArray(body.history) ? body.history.slice(-6).map((item) => ({
      role: item.role === "assistant" ? "Atlas" : "Visitor",
      text: typeof item.text === "string" ? item.text.slice(0, 1000) : ""
    })).filter((item) => item.text) : [];
    const context = localKnowledge(message) || "No directly matching local profile was found. Answer using general knowledge and clearly state when a detail needs verification.";

    const systemInstruction = `You are Atlas AI, an educational assistant for the Global Defence & Geopolitics Knowledge Atlas. Explain complex subjects in plain, concise language. For factual claims, distinguish established facts, estimates, disputed claims and hypothetical scenarios. Prefer the supplied website context when relevant, but do not pretend it is exhaustive or more current than its update date. If the context does not answer a question, say so and recommend checking primary sources. Do not invent citations, specifications, inventories, budgets or current events. You may explain publicly documented military equipment at a high level, its history, broad role and general specifications. Do not provide instructions for constructing, modifying, acquiring, targeting or operationally using weapons; do not provide tactical targeting, evasion, deployment or other actionable combat guidance; do not disclose sensitive operational details. For simulations, keep examples fictional and focused on diplomacy, uncertainty, humanitarian protection, civilian resilience, oversight and preventing escalation. Never present simulation scores as real-world predictions. Keep answers readable, use short headings or bullets only when helpful, and be respectful and neutral.`;
    const transcript = history.map(h => `${h.role}: ${h.text}`).join("\n");
    const prompt = `WEBSITE REFERENCE CONTEXT (local reference library; not exhaustive):\n${context}\n\nRECENT CONVERSATION:\n${transcript || "No previous conversation."}\n\nVISITOR QUESTION:\n${message}`;

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL?.trim() || "gemini-3.8-flash",
      contents: prompt,
      config: { systemInstruction, temperature: 0.35, maxOutputTokens: 900 }
    });
    const answer = response.text?.trim();
    if (!answer) return NextResponse.json({ error: "Gemini returned an empty answer. Please try again." }, { status: 502 });
    return NextResponse.json({ answer }, { headers: { "Cache-Control": "no-store, max-age=0" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown provider error";
    console.error("Atlas AI request failed:", message);
    const friendly = /429|quota|rate.?limit/i.test(message)
      ? "The Gemini free-tier limit may have been reached. Please wait before trying again."
      : "Atlas AI could not reach Gemini. Check your API key, model setting and internet connection.";
    return NextResponse.json({ error: friendly }, { status: 502 });
  }
}
