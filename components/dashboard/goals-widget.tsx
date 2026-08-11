import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { goals } from "@/data/dummy";

export function GoalsWidget() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Goals</CardTitle>
        <CardDescription>3 in progress</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-0">
        {goals.map((g) => (
          <div key={g.id}>
            <div className="mb-1.5 flex items-center justify-between text-[13px]">
              <span className="font-medium">{g.title}</span>
              <span className="text-muted">{g.due}</span>
            </div>
            <Progress value={g.progress} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
