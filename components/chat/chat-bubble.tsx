import { Sparkles } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

function renderContent(content: string) {
  // Minimal, dependency-free markdown: **bold** and line breaks.
  return content.split("\n").map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g).map((part, j) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={j} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
      }
      return <span key={j}>{part}</span>;
    });
    return (
      <p key={i} className={cn(line === "" ? "h-3" : "")}>
        {parts}
      </p>
    );
  });
}

export function ChatBubble({ role, content }: { role: "user" | "assistant"; content: string }) {
  const isUser = role === "user";
  return (
    <div className={cn("flex gap-3", isUser && "flex-row-reverse")}>
      <Avatar className="mt-0.5 h-8 w-8 shrink-0">
        {isUser ? (
          <AvatarFallback>MW</AvatarFallback>
        ) : (
          <AvatarFallback className="bg-accent/15 text-accent">
            <Sparkles className="h-3.5 w-3.5" />
          </AvatarFallback>
        )}
      </Avatar>
      <div
        className={cn(
          "max-w-[75%] rounded-2xl px-4 py-3 text-[14px] leading-relaxed",
          isUser ? "bg-accent text-white rounded-tr-sm" : "bg-surface-2 text-foreground rounded-tl-sm"
        )}
      >
        {renderContent(content)}
      </div>
    </div>
  );
}
