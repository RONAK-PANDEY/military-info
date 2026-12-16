"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, X, Send, Sparkles, RotateCcw, ExternalLink } from "lucide-react";

type Message = { role: "user" | "assistant"; text: string };
const suggestions = ["Explain how an aircraft carrier works", "Tell me about India's armed forces", "How can AI mistakes escalate a crisis?"];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: "Hello! I'm Atlas AI. Ask me about military technology, countries, geopolitics, history or global security. I aim to explain complex subjects in clear language and distinguish facts from uncertainty." }
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, busy, open]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  async function send(text = input) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    const next = [...messages, { role: "user" as const, text: trimmed }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history: next.slice(-7, -1) })
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Atlas AI could not complete that request.");
      setMessages((current) => [...current, { role: "assistant", text: payload.answer }]);
    } catch (error) {
      setMessages((current) => [...current, { role: "assistant", text: error instanceof Error ? error.message : "Something went wrong. Please try again." }]);
    } finally { setBusy(false); }
  }

  function reset() {
    setMessages([{ role: "assistant", text: "Hello! I'm Atlas AI. Ask me about military technology, countries, geopolitics, history or global security. I aim to explain complex subjects in clear language and distinguish facts from uncertainty." }]);
  }

  return <>
    <button className="chat-launcher" onClick={() => setOpen(true)} aria-label="Open Atlas AI assistant" aria-expanded={open} aria-controls="atlas-ai-chat"><Sparkles size={17}/><span>Ask Atlas AI</span></button>
    {open && <div className="chat-panel" id="atlas-ai-chat" role="dialog" aria-modal="false" aria-label="Atlas AI chat">
      <div className="chat-head">
        <div className="chat-avatar"><Bot size={21}/></div>
        <div className="chat-title"><strong>Atlas AI</strong><span><i/> Knowledge assistant · Gemini</span></div>
        <button className="icon-button" onClick={reset} title="New conversation"><RotateCcw size={16}/></button>
        <button className="icon-button" onClick={() => setOpen(false)} title="Close chat"><X size={19}/></button>
      </div>
      <div className="chat-messages">
        {messages.map((m, i) => <div key={i} className={`chat-message ${m.role}`}><div className="message-label">{m.role === "assistant" ? "ATLAS" : "YOU"}</div><div className="message-bubble">{m.text}</div></div>)}
        {busy && <div className="chat-message assistant"><div className="message-label">ATLAS</div><div className="message-bubble typing"><span/><span/><span/></div></div>}
        <div ref={endRef}/>
      </div>
      {messages.length === 1 && <div className="chat-suggestions">{suggestions.map((s) => <button key={s} onClick={() => send(s)}>{s}</button>)}</div>}
      <form className="chat-compose" onSubmit={(e) => { e.preventDefault(); void send(); }}>
        <label className="sr-only" htmlFor="atlas-ai-question">Ask Atlas AI a question</label>
        <input id="atlas-ai-question" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask a question..." maxLength={1200}/>
        <button type="submit" disabled={!input.trim() || busy} aria-label="Send message"><Send size={17}/></button>
      </form>
      <div className="chat-disclaimer">AI can make mistakes. Verify important claims with cited sources. <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">Gemini API <ExternalLink size={11}/></a></div>
    </div>}
  </>;
}
