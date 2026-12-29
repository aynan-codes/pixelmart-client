"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Bot,
  X,
  Send,
  Loader2,
  Sparkles,
} from "lucide-react";

import { toast } from "sonner";
import useAuth from "@/hooks/useAuth";
import aiService, {
  type AIChatMessage,
} from "@/services/ai.service";

export default function AIChatBox() {
  const { user, loading: authLoading } = useAuth();

  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hello! 👋 I'm PixelMart AI Assistant. Tell me what kind of digital product you're looking for, and I'll help you find the right one.",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isSending]);

  const handleToggleChat = () => {
    setIsOpen((prev) => {
      const nextState = !prev;

      if (nextState) {
        toast.info("PixelMart AI Assistant opened.");
      } else {
        toast.info("PixelMart AI Assistant closed.");
      }

      return nextState;
    });
  };

  const handleSend = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || isSending) {
      if (!trimmedMessage && !isSending) {
        toast.error("Please enter a message first.");
      }
      return;
    }

    if (!user) {
      toast.error("Please login to use PixelMart AI Assistant.");
      return;
    }

    if (trimmedMessage.length > 1000) {
      toast.error("Message cannot exceed 1000 characters.");
      return;
    }

    const previousMessages = messages.slice(1);

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: trimmedMessage,
      },
    ]);

    setMessage("");
    setIsSending(true);

    try {
      const response = await aiService.sendAIMessage(
        trimmedMessage,
        previousMessages,
      );

      if (!response?.answer) {
        throw new Error(
          "AI Assistant returned an empty response. Please try again.",
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.answer,
        },
      ]);

      toast.success("AI Assistant replied successfully!");
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "AI Assistant is temporarily unavailable.";

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I couldn't process your message. Please try again.",
        },
      ]);

      toast.error(errorMessage);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      {/* Floating AI Agent Button */}
      <button
        type="button"
        onClick={handleToggleChat}
        aria-label="Open AI Assistant"
        aria-expanded={isOpen}
        className="group fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full border border-white/30 bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#06B6D4] p-1.5 pr-5 text-white shadow-[0_8px_35px_rgba(109,40,217,0.4)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_12px_40px_rgba(6,182,212,0.45)]"
      >
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
          {!isOpen && (
            <span className="absolute inset-0 animate-ping rounded-full bg-white/20" />
          )}

          {isOpen ? (
            <X size={25} className="relative z-10" />
          ) : (
            <Bot size={27} className="relative z-10" />
          )}
        </span>

        <span className="flex flex-col items-start">
          <span className="text-sm font-bold tracking-wide">
            {isOpen ? "Close Chat" : "PixelMart AI"}
          </span>

          <span className="text-[10px] font-medium text-white/80">
            Shopping Assistant
          </span>
        </span>

        {!isOpen && (
          <Sparkles
            size={17}
            className="ml-1 animate-pulse text-cyan-100"
          />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[520px] max-h-[calc(100vh-130px)] w-[calc(100vw-32px)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-[#0F172A]">
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-[#6D28D9] to-[#06B6D4] px-4 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                <Bot size={24} />
              </div>

              <div>
                <h3 className="font-semibold">
                  PixelMart AI
                </h3>

                <p className="flex items-center gap-1 text-xs text-purple-100">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  Shopping Assistant
                </p>
              </div>
            </div>

            <Sparkles size={20} />
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4 dark:bg-slate-900">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex ${
                  item.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    item.role === "user"
                      ? "rounded-br-sm bg-[#6D28D9] text-white"
                      : "rounded-bl-sm bg-white text-gray-800 shadow-sm dark:bg-slate-800 dark:text-gray-100"
                  }`}
                >
                  {item.content}
                </div>
              </div>
            ))}

            {isSending && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm text-gray-600 shadow-sm dark:bg-slate-800 dark:text-gray-300">
                  <Loader2 size={16} className="animate-spin" />
                  Thinking...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Login Notice */}
          {!authLoading && !user && (
            <div className="border-t border-gray-200 bg-purple-50 px-4 py-3 text-center dark:border-gray-700 dark:bg-slate-800">
              <p className="mb-2 text-xs text-gray-600 dark:text-gray-300">
                Login to chat with PixelMart AI.
              </p>

              <Link
                href="/login"
                onClick={() => {
                  toast.info("Redirecting to login...");
                  setIsOpen(false);
                }}
                className="inline-block rounded-lg bg-[#6D28D9] px-5 py-2 text-sm font-medium text-white hover:bg-[#5B21B6]"
              >
                Login Now
              </Link>
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-[#0F172A]"
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about digital products..."
              disabled={!user || isSending || authLoading}
              maxLength={1000}
              className="min-w-0 flex-1 rounded-full border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#6D28D9] dark:border-gray-700 dark:bg-slate-800 dark:text-white"
            />

            <button
              type="submit"
              disabled={
                !message.trim() ||
                isSending ||
                !user ||
                authLoading
              }
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#6D28D9] text-white transition hover:bg-[#5B21B6] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSending ? (
                <Loader2 size={19} className="animate-spin" />
              ) : (
                <Send size={19} />
              )}
            </button>
          </form>
        </div>
      )}
    </>
  );
}