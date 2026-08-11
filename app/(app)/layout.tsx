import { Sidebar } from "@/components/layout/sidebar";
import { LazyCommandPalette } from "@/components/layout/lazy-command-palette";
import { MobileNav } from "@/components/layout/mobile-nav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      <LazyCommandPalette />
      <MobileNav />
    </div>
  );
}
