"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Bot, ExternalLink, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { answerClubQuestion, ChatbotActionLink } from "@/lib/clubChatbotEngine";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  links?: ChatbotActionLink[];
}

interface ChatbotContextValue {
  isOpen: boolean;
  openChat: () => void;
  closeChat: () => void;
  openChatWithPrompt: (question?: string) => void;
}

const ChatbotContext = createContext<ChatbotContextValue | null>(null);

const QUICK_PROMPTS = [
  "How do I join GSTU Career Club?",
  "Who is the President & GS?",
  "What are the 6 wings?",
  "Upcoming events & Job Fair?",
  "Official contact info",
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-1",
    role: "assistant",
    text: "Assalamu Alaikum! I'm the GSTUCC Assistant.\n\nAsk me anything about GSTU Career Club — membership, Executive Committee 2025–26, six wings, upcoming roadmap, events, notices, or collaborations.",
  },
];

export function useChatbot() {
  const ctx = useContext(ChatbotContext);
  if (!ctx) {
    throw new Error("useChatbot must be used within ChatbotProvider");
  }
  return ctx;
}

export function ChatbotProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const sendQuestion = useCallback((rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;
    const nowId = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const reply = answerClubQuestion(trimmed);

    setMessages((prev) => [
      ...prev,
      { id: `u-${nowId}`, role: "user", text: trimmed },
      { id: `a-${nowId}`, role: "assistant", text: reply.text, links: reply.links },
    ]);
  }, []);

  const openChat = useCallback(() => {
    setIsOpen(true);
    setTimeout(() => inputRef.current?.focus(), 80);
  }, []);

  const closeChat = useCallback(() => {
    setIsOpen(false);
  }, []);

  const openChatWithPrompt = useCallback(
    (question?: string) => {
      setIsOpen(true);
      if (question && question.trim().length > 0) {
        sendQuestion(question);
      }
      setTimeout(() => inputRef.current?.focus(), 100);
    },
    [sendQuestion]
  );

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendQuestion(input);
    setInput("");
  };

  return (
    <ChatbotContext.Provider value={{ isOpen, openChat, closeChat, openChatWithPrompt }}>
      {children}

      {/* Floating Bottom-Right GSTUCC AI Assistant Widget */}
      <div className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-50 flex flex-col items-end">
        {isOpen && (
          <div
            role="dialog"
            aria-label="GSTU Career Club AI Assistant"
            className="mb-3 flex h-[500px] max-h-[78vh] w-[calc(100vw-2rem)] sm:w-[390px] flex-col overflow-hidden rounded-3xl border border-[#17595D]/40 bg-white shadow-2xl shadow-[#063F38]/25"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#1ECAD3]/50 bg-white p-1">
                  <Image
                    src="/images/brand/gstucc_logo_square.webp"
                    alt="GSTUCC AI Assistant"
                    fill
                    sizes="36px"
                    className="object-contain p-0.5"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="font-[family-name:var(--font-lexend)] text-sm font-bold">
                      GSTUCC AI Assistant
                    </p>
                    <span className="h-2 w-2 rounded-full bg-[#1ECAD3]" />
                  </div>
                  <p className="font-mono text-[10px] text-[#5EEAD4]">
                    Verified Club Database · Instant Help
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeChat}
                aria-label="Close AI Assistant"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages Thread */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3.5 overflow-y-auto bg-[#f6fafa] p-4 text-sm"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex flex-col",
                    msg.role === "user" ? "items-end" : "items-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[88%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line leading-relaxed text-[13px] shadow-2xs",
                      msg.role === "user"
                        ? "rounded-br-sm bg-[#17595D] text-white"
                        : "rounded-bl-sm border border-[#CDE0DD] bg-white text-[#232935]"
                    )}
                  >
                    {msg.text}
                  </div>

                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 max-w-[90%]">
                      {msg.links.map((link) =>
                        link.external ? (
                          <a
                            key={`${msg.id}-${link.href}`}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-[#17595D]/35 bg-[#E7F1EF] px-3 py-1 text-[11px] font-semibold text-[#17595D] hover:bg-[#17595D] hover:text-white transition-colors cursor-pointer"
                          >
                            <span>{link.label}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <Link
                            key={`${msg.id}-${link.href}`}
                            href={link.href}
                            onClick={closeChat}
                            className="inline-flex items-center gap-1 rounded-full border border-[#17595D]/35 bg-[#E7F1EF] px-3 py-1 text-[11px] font-semibold text-[#17595D] hover:bg-[#17595D] hover:text-white transition-colors cursor-pointer"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}

              {/* Starter Quick Questions */}
              {messages.length <= 1 && (
                <div className="pt-1 space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#17595D] flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    Suggested Questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendQuestion(prompt)}
                        className="rounded-full border border-[#CDE0DD] bg-white px-3 py-1 text-left text-[11px] font-medium text-[#232935] hover:border-[#17595D] hover:bg-[#E7F1EF] hover:text-[#17595D] transition-colors cursor-pointer"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#CDE0DD] bg-white px-3 py-2.5"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about GSTUCC..."
                aria-label="Ask GSTU Career Club AI Assistant"
                className="flex-1 rounded-full border border-[#CDE0DD] bg-[#f6fafa] px-4 py-2 text-xs sm:text-sm text-[#232935] placeholder:text-slate-400 focus:border-[#17595D] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#17595D] text-white shadow-sm hover:bg-[#063F38] transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}

        {/* Corner Floating Launcher Pill */}
        <button
          type="button"
          onClick={() => (isOpen ? closeChat() : openChat())}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close GSTUCC AI Chat" : "Open GSTUCC AI Chat"}
          className="group inline-flex items-center gap-2.5 rounded-full border border-[#1ECAD3]/50 bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-[#063F38]/30 transition-all duration-200 hover:scale-[1.03] hover:border-[#1ECAD3] cursor-pointer"
        >
          {isOpen ? (
            <X className="h-5 w-5 text-[#1ECAD3]" />
          ) : (
            <Bot className="h-5 w-5 text-[#1ECAD3]" />
          )}
          <span className="hidden sm:inline font-[family-name:var(--font-lexend)] text-xs sm:text-sm">
            {isOpen ? "Close Chat" : "Ask GSTUCC AI"}
          </span>
          {!isOpen && <MessageCircle className="h-4 w-4 sm:hidden text-[#1ECAD3]" />}
        </button>
      </div>
    </ChatbotContext.Provider>
  );
}
