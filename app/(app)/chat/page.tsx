"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { Topbar } from "@/components/layout/topbar";
import { ChatSidebar } from "@/components/chat/chat-sidebar";
import { ChatBubble } from "@/components/chat/chat-bubble";
import { ChatComposer } from "@/components/chat/chat-composer";
import { TypingIndicator } from "@/components/chat/typing-indicator";
import { conversations, suggestedPrompts, sampleChat } from "@/data/dummy";

type Message = { id: string; role: "user" | "assistant"; content: string };

const canned =
  "Here's what I found:\n\nLooking across your accounts and recent activity, the pattern holds steady with last week — nothing urgent, but I flagged a couple of things in **AI suggests** on your dashboard worth a look.\n\nWant me to go deeper on any single area?";

export default function ChatPage() {
  const [activeId, setActiveId] = useState(conversations[0].id);
  const [messages, setMessages] = useState<Message[]>(sampleChat);
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = (text: string) => {
    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: text };
    setMessages((m) => [...m, userMsg]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "assistant", content: canned }]);
    }, 1400);
  };

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col">
      <Topbar title="AI Assistant" />
      <div className="flex min-h-0 flex-1">
        <ChatSidebar activeId={activeId} onSelect={setActiveId} />

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 overflow-y-auto">
            <div className="mx-auto max-w-3xl space-y-6 px-5 py-8">
              {messages.length === 0 && (
                <div className="flex flex-col items-center gap-4 pt-16 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-semibold tracking-tight">Ask Aegis anything</h2>
                  <p className="max-w-sm text-[13px] text-muted">
                    I can see your finances, health, calendar, and documents — ask me to summarize, plan, or draft.
                  </p>
                </div>
              )}

              {messages.map((m) => (
                <ChatBubble key={m.id} role={m.role} content={m.content} />
              ))}
              {typing && <TypingIndicator />}
              <div ref={bottomRef} />
            </div>
          </div>

          <div className="mx-auto w-full max-w-3xl px-5">
            <div className="flex flex-wrap gap-2 pb-3">
              {suggestedPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => send(p)}
                  className="rounded-full border border-border-subtle bg-surface-2/50 px-3.5 py-1.5 text-[12px] text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <ChatComposer onSend={send} disabled={typing} />
        </div>
      </div>
    </div>
  );
}
