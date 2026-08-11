import { Topbar } from "@/components/layout/topbar";
import { cn } from "@/lib/utils";

export function PageShell({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <>
      <Topbar title={title} />
      <main className={cn("flex-1 overflow-y-auto px-5 py-6 pb-24 md:px-8 md:pb-8", className)}>
        {children}
      </main>
    </>
  );
}
