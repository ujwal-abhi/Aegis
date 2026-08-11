export function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="mt-0.5 h-8 w-8 shrink-0 rounded-full bg-accent/15" />
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-surface-2 px-4 py-3.5">
        <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-muted" style={{ animationDelay: "0ms" }} />
        <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-muted" style={{ animationDelay: "150ms" }} />
        <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-muted" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  );
}
