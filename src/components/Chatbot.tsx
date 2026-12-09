import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, MessageCircle, Send, X, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { getChatbotResponse } from "../utils/chatbotLogic.ts";

interface ChatbotMessage {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
  button?: string;
  route?: string;
}

// One-tap questions, so visitors don't have to think of what to type.
const QUICK_REPLIES = ["Our services", "Electrification", "BMS systems", "Projects", "Contact details"];

const formatTime = (d: Date) => d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

// Replies mix plain lines and "•" bullets; keep each line, and group runs of bullets into a list.
function MessageText({ text }: { text: string }) {
  const blocks: React.ReactNode[] = [];
  let bullets: string[] = [];
  const flush = () => {
    if (!bullets.length) return;
    blocks.push(
      <ul key={`ul-${blocks.length}`} className="space-y-1">
        {bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>{b}</span>
          </li>
        ))}
      </ul>,
    );
    bullets = [];
  };
  text.split("\n").forEach((raw) => {
    const line = raw.trim();
    if (line.startsWith("•")) {
      bullets.push(line.slice(1).trim());
      return;
    }
    flush();
    if (line) blocks.push(<p key={`p-${blocks.length}`}>{line}</p>);
  });
  flush();
  return <div className="space-y-2">{blocks}</div>;
}

const BotAvatar = ({ small = false }: { small?: boolean }) => (
  <span
    className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-orange-400 text-white shadow-md ${small ? "h-7 w-7" : "h-10 w-10"}`}
    aria-hidden="true"
  >
    <Zap size={small ? 14 : 18} fill="currentColor" />
  </span>
);

// A site engineer in a hard hat and hi-vis vest, waving with one arm.
// Drawn waving to the right, then flipped so the wave points into the page, away from the screen edge.
const WavingAgent = () => (
  <svg viewBox="0 0 112 120" className="h-full w-full -scale-x-100 drop-shadow-lg" aria-hidden="true">
    {/* Body: navy shirt under an orange hi-vis vest with reflective stripes */}
    <path d="M26 120 V96 a24 18 0 0 1 48 0 V120 Z" fill="#1e3a5f" />
    <path d="M30 120 V94 a20 14 0 0 1 14 -13 L48 120 Z M70 120 V94 a20 14 0 0 0 -14 -13 L52 120 Z" fill="#f97316" />
    <rect x="30" y="100" width="18" height="4" fill="#e5e7eb" />
    <rect x="52" y="100" width="18" height="4" fill="#e5e7eb" />
    <rect x="30" y="110" width="18" height="4" fill="#e5e7eb" />
    <rect x="52" y="110" width="18" height="4" fill="#e5e7eb" />
    {/* Resting arm */}
    <rect x="18" y="86" width="10" height="30" rx="5" fill="#1e3a5f" />
    <circle cx="23" cy="117" r="5" fill="#e0a872" />
    {/* Waving arm */}
    <g className="agent-wave">
      <path d="M70 88 L86 60" stroke="#1e3a5f" strokeWidth="10" strokeLinecap="round" />
      <circle cx="88" cy="55" r="6.5" fill="#e0a872" />
      <path d="M84 50 l-1 -5 M88 48.5 v-5.5 M92 50 l1.5 -5" stroke="#e0a872" strokeWidth="3" strokeLinecap="round" />
    </g>
    {/* Neck and head */}
    <rect x="45" y="70" width="10" height="10" fill="#d99a63" />
    <circle cx="50" cy="56" r="17" fill="#e0a872" />
    <circle cx="43" cy="58" r="2" fill="#1f2937" />
    <circle cx="57" cy="58" r="2" fill="#1f2937" />
    <circle cx="39.5" cy="63" r="2.5" fill="#f87171" opacity="0.45" />
    <circle cx="60.5" cy="63" r="2.5" fill="#f87171" opacity="0.45" />
    <path d="M44 64 q6 5 12 0" stroke="#1f2937" strokeWidth="2" fill="none" strokeLinecap="round" />
    {/* Hard hat */}
    <path d="M32 50 a18 17 0 0 1 36 0 Z" fill="#facc15" />
    <rect x="47.5" y="34" width="5" height="16" rx="2" fill="#eab308" />
    <rect x="27" y="48" width="46" height="5" rx="2.5" fill="#eab308" />
  </svg>
);

// The engineer rising out of the chat button: .agent-perch cuts the figure's base in a curve just
// outside the button, and the inner layer slides up through that cut, so the figure seems to pop out of it.
function AgentPerch({ leaving, onGone, onClick }: { leaving: boolean; onGone: () => void; onClick?: () => void }) {
  return (
    <div className={`agent-perch fixed z-40 ${onClick && !leaving ? "" : "pointer-events-none"}`} aria-hidden={!onClick}>
      <div
        className={`h-full w-full ${leaving ? "agent-out" : "agent-pop"}`}
        onAnimationEnd={(e) => e.target === e.currentTarget && leaving && onGone()}
      >
        {onClick ? (
          <button onClick={onClick} aria-label="Chat with us" className="block h-full w-full">
            <WavingAgent />
          </button>
        ) : (
          <WavingAgent />
        )}
      </div>
    </div>
  );
}

const Chatbot = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  // While closing, the window stays mounted to play its exit animation.
  const [isClosing, setIsClosing] = useState(false);
  const [messages, setMessages] = useState<ChatbotMessage[]>([
    {
      id: 1,
      text: "Hi there! 👋 I'm the Enerquest assistant.\nAsk me about our electrical and BMS services, our projects, or how to reach the team.",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextMessageIdRef = useRef<number>(2);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isTyping]);

  const close = () => {
    if (!isOpen) return;
    setIsOpen(false);
    // With reduced motion there is no exit animation to wait for.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setIsClosing(true);
  };

  const open = () => {
    setShowAgent(false);
    setIsClosing(false);
    setIsOpen(true);
  };

  // Greet on every page load: the agent pops up shortly after the site opens, then leaves on its own.
  // (Moving between pages doesn't reload, so it doesn't repeat while browsing.)
  const [showAgent, setShowAgent] = useState(false);
  const [agentLeaving, setAgentLeaving] = useState(false);
  // Separate from the greeting: the engineer waves above the chat button only while a mouse hovers it.
  const [hoverAgent, setHoverAgent] = useState<"off" | "on" | "leaving">("off");
  useEffect(() => {
    // Appears 5 seconds after the page renders and stays for 4 seconds.
    const show = setTimeout(() => setShowAgent(true), 5000);
    const hide = setTimeout(() => setAgentLeaving(true), 5000 + 4000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const send = (raw: string) => {
    const userText = raw.trim();
    if (!userText || isTyping) return;

    setMessages((prev) => [...prev, { id: nextMessageIdRef.current++, text: userText, isBot: false, timestamp: new Date() }]);
    setInputValue("");
    setIsTyping(true);

    // A short pause reads as the assistant "typing".
    setTimeout(() => {
      const reply = getChatbotResponse(userText);
      setMessages((prev) => [
        ...prev,
        { id: nextMessageIdRef.current++, text: reply.text, isBot: true, timestamp: new Date(), button: reply.button, route: reply.route },
      ]);
      setIsTyping(false);
    }, 900);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    send(inputValue);
  };

  const userHasSpoken = messages.some((m) => !m.isBot);

  return (
    <>
      {/* Greeting agent */}
      {showAgent && !isOpen && !isClosing && (
        <>
          <div
            className={`${agentLeaving ? "agent-out pointer-events-none" : "agent-pop"} fixed bottom-[6.25rem] right-[6.25rem] z-50 max-w-[13rem] rounded-2xl rounded-br-md border border-slate-200 bg-white py-3 pl-4 pr-8 text-sm text-slate-700 shadow-xl sm:bottom-[7.5rem] sm:right-[7.5rem]`}
          >
            <button
              onClick={() => setAgentLeaving(true)}
              aria-label="Dismiss greeting"
              className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            >
              <X size={14} />
            </button>
            <p className="font-display font-bold text-ink">Hi there! 👋</p>
            <p className="mt-0.5 leading-snug">Planning an electrical project? I can help.</p>
            <button onClick={open} className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:gap-2 transition-all">
              Chat with us <ArrowRight size={13} />
            </button>
          </div>
          <AgentPerch leaving={agentLeaving} onGone={() => setShowAgent(false)} onClick={open} />
        </>
      )}

      {/* Hover wave: no text, only while the mouse is on the chat button */}
      {hoverAgent !== "off" && !isOpen && !isClosing && !(showAgent && !agentLeaving) && (
        <AgentPerch leaving={hoverAgent === "leaving"} onGone={() => setHoverAgent("off")} />
      )}

      {/* Launcher */}
      <button
        onPointerEnter={(e) => e.pointerType === "mouse" && setHoverAgent("on")}
        onPointerLeave={() => setHoverAgent((h) => (h === "on" ? "leaving" : h))}
        onClick={() => (isOpen ? close() : open())}
        aria-label={isOpen ? "Close chat" : "Chat with us"}
        aria-expanded={isOpen}
        className="group fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent to-orange-400 text-white shadow-[0_10px_30px_-5px_rgba(201,58,18,0.6)] transition-transform duration-300 hover:scale-110 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
      >
        {!isOpen && <span className="chat-ping absolute inset-0 rounded-full bg-accent" aria-hidden="true" />}
        <span className={`relative transition-transform duration-300 ${isOpen ? "rotate-90" : "group-hover:-rotate-12"}`}>
          {isOpen ? <X size={26} /> : <MessageCircle size={26} />}
        </span>
      </button>

      {/* Window */}
      {(isOpen || isClosing) && (
        <div
          role="dialog"
          aria-label="Enerquest Assistant chat"
          onAnimationEnd={(e) => e.target === e.currentTarget && !isOpen && setIsClosing(false)}
          className={`${isOpen ? "chat-pop" : "chat-pop-out pointer-events-none"} fixed bottom-20 right-4 z-50 flex h-[34rem] max-h-[calc(100svh-7rem)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-white/60 bg-white shadow-[0_25px_60px_-12px_rgba(11,26,51,0.45)] sm:bottom-24 sm:right-6 sm:w-[23rem]`}
        >
          {/* Header */}
          <div className="hero-grid-bg relative overflow-hidden bg-ink px-5 pb-5 pt-4 text-white">
            <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-accent/40 blur-3xl" aria-hidden="true" />
            <div className="relative flex items-center gap-3">
              <span className="relative">
                <BotAvatar />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-ink bg-emerald-400" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-base font-bold leading-tight">Enerquest Assistant</p>
                <p className="flex items-center gap-1.5 text-xs text-slate-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
                  Online · replies instantly
                </p>
              </div>
              <button
                onClick={close}
                aria-label="Close chat"
                className="flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="dot-bg flex-1 space-y-4 overflow-y-auto bg-slate-50 px-4 py-5" aria-live="polite">
            {messages.map((m) => (
              <div key={m.id} className={`chat-msg flex items-end gap-2 ${m.isBot ? "justify-start" : "justify-end"}`}>
                {m.isBot && <BotAvatar small />}
                <div className={`flex max-w-[80%] flex-col ${m.isBot ? "items-start" : "items-end"}`}>
                  <div
                    className={`px-4 py-2.5 text-sm leading-relaxed shadow-sm ${m.isBot
                      ? "rounded-2xl rounded-bl-md border border-slate-200 bg-white text-slate-700"
                      : "rounded-2xl rounded-br-md bg-gradient-to-br from-accent to-orange-500 text-white"
                      }`}
                  >
                    <MessageText text={m.text} />
                    {m.button && m.route && (
                      <button
                        onClick={() => {
                          navigate(m.route!);
                          close();
                        }}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white transition hover:gap-2.5 hover:bg-accent"
                      >
                        {m.button} <ArrowRight size={14} />
                      </button>
                    )}
                  </div>
                  <span className="mt-1 px-1 text-[0.65rem] text-slate-400">{formatTime(m.timestamp)}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="chat-msg flex items-end gap-2">
                <BotAvatar small />
                <div className="flex gap-1 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3.5 shadow-sm" aria-label="Assistant is typing">
                  {[0, 0.15, 0.3].map((d) => (
                    <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-accent/70" style={{ animationDelay: `${d}s` }} />
                  ))}
                </div>
              </div>
            )}

            {/* Shown after every reply, so the starting options are always one tap away. */}
            {!isTyping && (
              <div key={messages.length} className="chat-msg flex flex-wrap gap-2 pl-9">
                {userHasSpoken && (
                  <p className="w-full text-[0.7rem] font-semibold uppercase tracking-wider text-slate-400">Ask something else</p>
                )}
                {QUICK_REPLIES.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="rounded-full border border-orange-200 bg-white px-3 py-1.5 text-xs font-semibold text-accent shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t border-slate-100 bg-white p-3">
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1.5 pl-4 pr-1.5 transition focus-within:border-accent focus-within:bg-white focus-within:ring-4 focus-within:ring-orange-100">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about services, projects…"
                aria-label="Message"
                className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
              <button
                type="submit"
                disabled={isTyping || !inputValue.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-orange-400 text-white shadow-md transition hover:scale-105 disabled:scale-100 disabled:from-slate-300 disabled:to-slate-300 disabled:shadow-none"
              >
                <Send size={16} className="-ml-0.5" />
              </button>
            </div>
            <p className="mt-2 text-center text-[0.65rem] text-slate-400">
              Need a person? Call <a href="tel:9036727331" className="font-semibold text-slate-500 hover:text-accent">90367 27331</a>
            </p>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;
