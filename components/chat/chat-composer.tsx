"use client";

import { useState } from "react";
import { Paperclip, Mic, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ChatComposer({ onSend, disabled }: { onSend: (text: string) => void; disabled?: boolean }) {
  const [value, setValue] = useState("");

  const submit = () => {
    if (!value.trim() || disabled) return;
    onSend(value.trim());
    setValue("");
  };

  return (
    <div className="border-t border-border-subtle bg-background/80 p-4 backdrop-blur-xl">
      <div className="mx-auto flex max-w-3xl items-end gap-2 rounded-2xl border border-border-subtle bg-surface-2/50 p-2 pl-4">
        <Button variant="ghost" size="iconSm" className="mb-0.5 shrink-0" aria-label="Attach file">
          <Paperclip className="h-4 w-4" />
        </Button>
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
          rows={1}
          placeholder="Message Aegis..."
          className="max-h-40 min-h-[40px] flex-1 resize-none bg-transparent py-2 text-[14px] outline-none placeholder:text-muted"
        />
        <Button variant="ghost" size="iconSm" className="mb-0.5 shrink-0" aria-label="Voice input">
          <Mic className="h-4 w-4" />
        </Button>
        <Button
          size="iconSm"
          variant="accent"
          className={cn("mb-0.5 shrink-0", !value.trim() && "opacity-40")}
          onClick={submit}
          aria-label="Send message"
        >
          <ArrowUp className="h-4 w-4" />
        </Button>
      </div>
      <p className="mx-auto mt-2 max-w-3xl text-center text-[11px] text-muted">
        Aegis can access your finance, health, and calendar data to answer — nothing leaves your vault.
      </p>
    </div>
  );
}
