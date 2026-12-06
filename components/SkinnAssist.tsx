"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, Sparkles, X, ArrowUpRight } from "lucide-react";
import {
  assistantConfig,
  getAssistantReply,
  type AssistantReply,
} from "@/content/assistant";

interface ChatMessage {
  id: string;
  sender: "assistant" | "user";
  text: string;
  replyData?: AssistantReply;
}

interface SkinnAssistProps {
  open: boolean;
  onClose: () => void;
}

export function SkinnAssist({ open, onClose }: SkinnAssistProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "assistant",
      text: assistantConfig.greeting,
      replyData: {
        id: "welcome-reply",
        text: assistantConfig.greeting,
        suggestedFollowUps: assistantConfig.quickReplies.map((q) => q.label),
      },
    },
  ]);
  const [input, setInput] = useState("");
  const [patientName, setPatientName] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef(0);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const sendQuery = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping) return;

    msgCounterRef.current += 1;
    const userMsg: ChatMessage = {
      id: `u-${msgCounterRef.current}`,
      sender: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    window.setTimeout(() => {
      const reply = getAssistantReply(trimmed, patientName);
      msgCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${msgCounterRef.current}`,
          sender: "assistant",
          text: reply.text,
          replyData: reply,
        },
      ]);
      setIsTyping(false);
    }, 360);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          role="dialog"
          aria-modal="false"
          aria-label="Skinn Assist clinic helper"
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.97 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-20 right-4 z-[65] flex w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-[24px] border border-[#D59F9D]/60 bg-[#FBF4F2] shadow-[0_24px_60px_rgba(43,42,40,0.22)] sm:bottom-24 sm:right-6 max-h-[min(76vh,580px)]"
        >
          {/* Charcoal Header */}
          <div className="flex items-start justify-between gap-3 bg-[#2B2A28] px-5 py-4 text-[#FBF4F2]">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#D59F9D]/20 text-[#D59F9D]">
                  <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
                <h2 className="font-serif text-xl font-medium leading-none">
                  {assistantConfig.title}
                </h2>
              </div>
              <p className="mt-1.5 inline-flex items-center rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-[#E6BFBD]">
                {assistantConfig.notice}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Skinn Assist"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#FBF4F2] transition-colors hover:bg-white/10"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>

          {/* Optional name strip for personalized WhatsApp handoff */}
          <div className="border-b border-[#D59F9D]/25 bg-[#F4E1DF]/60 px-4 py-2 flex items-center gap-2">
            <label htmlFor="skinn-assist-name" className="text-[11px] font-medium text-[#5E5A59] shrink-0">
              Your name:
            </label>
            <input
              id="skinn-assist-name"
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="Optional (for WhatsApp handoff)"
              className="w-full bg-transparent text-xs text-[#2B2A28] placeholder:text-[#898989] focus:outline-none"
            />
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4 text-sm"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-[#A85558] text-white rounded-br-sm"
                      : "bg-white text-[#2B2A28] border border-[#D59F9D]/30 shadow-xs rounded-bl-sm"
                  }`}
                >
                  <p>{msg.text}</p>

                  {msg.replyData?.bullets && msg.replyData.bullets.length > 0 && (
                    <ul className="mt-2 space-y-1 border-t border-[#D59F9D]/25 pt-2 text-xs text-[#5E5A59]">
                      {msg.replyData.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#A85558]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {msg.replyData?.disclaimer && (
                    <p className="mt-2 text-xs italic text-[#5E5A59]">
                      {msg.replyData.disclaimer}
                    </p>
                  )}

                  {msg.replyData?.whatsappUrl && (
                    <a
                      href={msg.replyData.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/15 border border-[#25D366]/50 px-3 py-1.5 text-xs font-semibold text-[#165E31] hover:bg-[#25D366]/25 transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
                      {msg.replyData.whatsappCtaLabel ?? "Continue on WhatsApp"}
                      <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
                    </a>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start">
                <div className="inline-flex items-center gap-1 rounded-2xl rounded-bl-sm border border-[#D59F9D]/30 bg-white px-4 py-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A85558] animate-bounce [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A85558] animate-bounce [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A85558] animate-bounce" />
                </div>
              </div>
            )}
          </div>

          {/* Quick reply chips */}
          <div className="border-t border-[#D59F9D]/25 bg-white/70 px-3 py-2">
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {assistantConfig.quickReplies.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => sendQuery(chip.query)}
                  className="shrink-0 rounded-full border border-[#D59F9D]/60 bg-[#FBF4F2] px-3 py-1 text-xs font-medium text-[#2B2A28] transition-colors hover:border-[#A85558] hover:text-[#A85558]"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuery(input);
            }}
            className="flex items-center gap-2 border-t border-[#D59F9D]/30 bg-white px-3 py-2.5"
          >
            <label htmlFor="skinn-assist-input" className="sr-only">
              Ask a question about treatments or clinic timings
            </label>
            <input
              id="skinn-assist-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about hair fall, laser, pimples, timings..."
              className="h-10 flex-1 rounded-full border border-[#D59F9D]/40 bg-[#FBF4F2] px-3.5 text-sm text-[#2B2A28] placeholder:text-[#898989] focus:border-[#A85558] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#A85558] text-white transition-colors hover:bg-[#8F4447]"
            >
              <Send className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </form>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
