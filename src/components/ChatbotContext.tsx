"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  answerClubQuestion,
  ChatbotActionLink,
  ChatTopic,
} from "@/lib/clubChatbotEngine";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  links?: ChatbotActionLink[];
  followUps?: string[];
  topic?: ChatTopic;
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
    topic: "greeting",
    text: "Assalamu Alaikum! I'm the GSTUCC Assistant.\n\nAsk me anything about joining the club, our 2025–26 Executive Committee, the six wings, upcoming events, notices, or collaborations.",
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
  const prefersReduced = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const lastTopicRef = useRef<ChatTopic>("greeting");
  const turnCountRef = useRef<number>(0);
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const sendQuestion = useCallback(
    (rawText: string) => {
      const trimmed = rawText.trim();
      if (!trimmed) return;

      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current);
      }

      const nowId = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const reply = answerClubQuestion(trimmed, {
        lastTopic: lastTopicRef.current,
        turnCount: turnCountRef.current,
      });

      lastTopicRef.current = reply.topic;
      turnCountRef.current += 1;

      setMessages((prev) => [...prev, { id: `u-${nowId}`, role: "user", text: trimmed }]);

      if (prefersReduced) {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${nowId}`,
            role: "assistant",
            text: reply.text,
            links: reply.links,
            followUps: reply.followUps,
            topic: reply.topic,
          },
        ]);
        return;
      }

      setIsTyping(true);
      replyTimerRef.current = setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${nowId}`,
            role: "assistant",
            text: reply.text,
            links: reply.links,
            followUps: reply.followUps,
            topic: reply.topic,
          },
        ]);
      }, 220);
    },
    [prefersReduced]
  );

  const resetChat = useCallback(() => {
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    setIsTyping(false);
    lastTopicRef.current = "greeting";
    turnCountRef.current = 0;
    setMessages(INITIAL_MESSAGES);
    setInput("");
    setTimeout(() => inputRef.current?.focus(), 60);
  }, []);

  const openChat = useCallback(() => {
    setIsOpen(true);
    setTimeout(() => inputRef.current?.focus(), 100);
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
      setTimeout(() => inputRef.current?.focus(), 120);
    },
    [sendQuestion]
  );

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendQuestion(input);
    setInput("");
  };

  const latestMessage = messages[messages.length - 1];

  return (
    <ChatbotContext.Provider value={{ isOpen, openChat, closeChat, openChatWithPrompt }}>
      {children}

      {/* Floating Bottom-Right Minimalist Circular GSTUCC AI Assistant */}
      <div className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-50 flex flex-col items-end">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="gstucc-chatbot-dialog"
              initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.84 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: 16, scale: 0.86 }}
              transition={
                prefersReduced
                  ? { duration: 0.12 }
                  : { type: "spring", stiffness: 380, damping: 28, mass: 0.8 }
              }
              role="dialog"
              aria-label="GSTU Career Club AI Assistant"
              className="origin-bottom-right mb-3.5 flex h-[520px] max-h-[78dvh] w-[calc(100vw-2rem)] sm:w-[400px] flex-col overflow-hidden rounded-3xl border border-[#17595D]/40 bg-white shadow-2xl shadow-[#063F38]/25"
            >
              {/* Header */}
              <div className="flex items-center justify-between bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#232935] px-4 py-3 text-white">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#1ECAD3]/50 bg-white p-1">
                    <Image
                      src="/images/brand/gstucc_logo_square.webp"
                      alt="GSTUCC AI Assistant"
                      fill
                      sizes="36px"
                      className="object-contain p-0.5"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="font-[family-name:var(--font-lexend)] text-sm font-bold truncate">
                        GSTUCC Assistant
                      </p>
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#1ECAD3]" />
                    </div>
                    <p className="font-mono text-[10px] text-[#5EEAD4] truncate">
                      Club Guide · Instant Answers
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {messages.length > 1 && (
                    <button
                      type="button"
                      onClick={resetChat}
                      aria-label="Start new conversation"
                      title="Start new conversation"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={closeChat}
                    aria-label="Close AI Assistant"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Messages Thread */}
              <div
                ref={scrollRef}
                className="flex-1 space-y-3.5 overflow-y-auto bg-[#f6fafa] p-4 text-sm"
              >
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18 }}
                    className={cn(
                      "flex flex-col",
                      msg.role === "user" ? "items-end" : "items-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[90%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line leading-relaxed text-[13px] shadow-2xs",
                        msg.role === "user"
                          ? "rounded-br-sm bg-[#17595D] text-white"
                          : "rounded-bl-sm border border-[#CDE0DD] bg-white text-[#232935]"
                      )}
                    >
                      {msg.text}
                    </div>

                    {msg.links && msg.links.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                        {msg.links.map((link) =>
                          link.external ? (
                            <a
                              key={`${msg.id}-${link.href}`}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[#17595D]/35 bg-[#E7F1EF] px-3 py-1.5 text-xs font-semibold text-[#17595D] hover:bg-[#17595D] hover:text-white transition-colors cursor-pointer"
                            >
                              <span>{link.label}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ) : (
                            <Link
                              key={`${msg.id}-${link.href}`}
                              href={link.href}
                              onClick={closeChat}
                              className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[#17595D]/35 bg-[#E7F1EF] px-3 py-1.5 text-xs font-semibold text-[#17595D] hover:bg-[#17595D] hover:text-white transition-colors cursor-pointer"
                            >
                              <span>{link.label}</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </motion.div>
                ))}

                {/* Subtle Typing Indicator */}
                {isTyping && (
                  <div className="flex items-start" aria-live="polite" aria-label="Assistant is typing">
                    <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#CDE0DD] bg-white px-4 py-3 shadow-2xs">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#17595D] animate-bounce [animation-delay:-0.25s]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#17595D] animate-bounce [animation-delay:-0.12s]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#17595D] animate-bounce" />
                    </div>
                  </div>
                )}

                {/* Starter Quick Questions OR Contextual Follow-Up Chips */}
                {!isTyping && messages.length <= 1 && (
                  <div className="pt-1 space-y-2">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#17595D] flex items-center gap-1">
                      <Sparkles className="h-3 w-3" />
                      Quick Questions
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => sendQuestion(prompt)}
                          className="min-h-[36px] rounded-full border border-[#CDE0DD] bg-white px-3.5 py-1.5 text-left text-xs font-medium text-[#232935] hover:border-[#17595D] hover:bg-[#E7F1EF] hover:text-[#17595D] transition-colors cursor-pointer"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {!isTyping &&
                  messages.length > 1 &&
                  latestMessage?.role === "assistant" &&
                  latestMessage.followUps &&
                  latestMessage.followUps.length > 0 && (
                    <div className="pt-1 flex flex-wrap gap-1.5">
                      {latestMessage.followUps.map((chip) => (
                        <button
                          key={`${latestMessage.id}-${chip}`}
                          type="button"
                          onClick={() => sendQuestion(chip)}
                          className="min-h-[34px] rounded-full border border-[#CDE0DD] bg-white px-3 py-1 text-left text-[11px] font-medium text-[#4A5A6A] hover:border-[#17595D] hover:bg-[#E7F1EF] hover:text-[#17595D] transition-colors cursor-pointer"
                        >
                          {chip}
                        </button>
                      ))}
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
                  placeholder="Ask about membership, events, wings..."
                  aria-label="Ask GSTU Career Club Assistant"
                  className="flex-1 min-h-[42px] rounded-full border border-[#CDE0DD] bg-[#f6fafa] px-4 py-2 text-sm text-[#232935] placeholder:text-slate-400 focus:border-[#17595D] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#17595D] text-white shadow-sm hover:bg-[#063F38] transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimalist Circular Floating Message Launcher */}
        <div className="group relative flex items-center">
          {/* Subtle Hover Label (Desktop only, when closed) */}
          {!isOpen && (
            <span
              aria-hidden="true"
              className="pointer-events-none mr-3 hidden sm:inline-flex items-center rounded-full border border-[#CDE0DD] bg-white/95 px-3.5 py-1.5 font-[family-name:var(--font-lexend)] text-xs font-semibold text-[#232935] shadow-md backdrop-blur-sm opacity-0 translate-x-1.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
            >
              Ask GSTUCC AI
            </span>
          )}

          <motion.button
            type="button"
            onClick={() => (isOpen ? closeChat() : openChat())}
            whileHover={prefersReduced ? undefined : { scale: 1.07, y: -2 }}
            whileTap={prefersReduced ? undefined : { scale: 0.93 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close GSTUCC AI Chat" : "Ask GSTUCC AI"}
            title={isOpen ? "Close Chat" : "Ask GSTUCC AI"}
            className="relative inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#1ECAD3]/55 bg-gradient-to-br from-[#063F38] via-[#17595D] to-[#232935] text-white shadow-[0_12px_30px_-6px_rgba(6,63,56,0.55)] transition-colors duration-200 hover:border-[#1ECAD3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ECAD3] focus-visible:ring-offset-2 cursor-pointer"
          >
            {/* Subtle Ambient Pulse Halo when closed */}
            {!isOpen && !prefersReduced && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border border-[#1ECAD3]/45 animate-ping [animation-duration:2.8s] opacity-40"
              />
            )}

            {/* Minimalist Online Status Dot */}
            {!isOpen && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0.5 right-0.5 h-3 w-3 rounded-full bg-[#1ECAD3] ring-2 ring-white shadow-xs"
              />
            )}

            <AnimatePresence mode="wait" initial={false}>
              {isOpen ? (
                <motion.span
                  key="icon-close"
                  initial={prefersReduced ? false : { rotate: -90, scale: 0.6, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={prefersReduced ? undefined : { rotate: 90, scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center justify-center"
                >
                  <X className="h-6 w-6 text-[#5EEAD4]" />
                </motion.span>
              ) : (
                <motion.span
                  key="icon-message"
                  initial={prefersReduced ? false : { rotate: 45, scale: 0.6, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={prefersReduced ? undefined : { rotate: -45, scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center justify-center"
                >
                  <MessageCircle className="h-6 w-6 text-white transition-colors duration-200 group-hover:text-[#5EEAD4]" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </ChatbotContext.Provider>
  );
}
