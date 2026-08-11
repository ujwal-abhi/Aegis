import { FileText, Image as ImageIcon, File } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { recentDocuments } from "@/data/dummy";

const icons = { pdf: FileText, doc: File, image: ImageIcon };

export function RecentDocuments() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent documents</CardTitle>
        <CardDescription>Updated across your vault</CardDescription>
      </CardHeader>
      <CardContent className="space-y-1 pt-0">
        {recentDocuments.map((d) => {
          const Icon = icons[d.kind as keyof typeof icons];
          return (
            <div key={d.id} className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-surface-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-muted">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium">{d.name}</p>
                <p className="text-[12px] text-muted">{d.size} · {d.updated}</p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
