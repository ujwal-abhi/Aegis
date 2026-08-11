"use client";

import { useTheme } from "next-themes";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { user } from "@/data/dummy";

function Row({ label, description, control }: { label: string; description?: string; control: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div>
        <p className="text-[13px] font-medium">{label}</p>
        {description && <p className="text-[12px] text-muted">{description}</p>}
      </div>
      {control}
    </div>
  );
}

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <PageShell title="Settings">
      <div className="mx-auto max-w-3xl space-y-6 animate-fade-up">
        <Tabs defaultValue="profile">
          <TabsList className="flex-wrap">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="ai">AI Settings</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="devices">Devices</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Profile</CardTitle>
                <CardDescription>Your personal information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5 pt-0">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 text-lg">
                    <AvatarFallback>MW</AvatarFallback>
                  </Avatar>
                  <Button variant="outline" size="sm">Change photo</Button>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Full name</Label>
                    <Input defaultValue={user.name} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Email</Label>
                    <Input defaultValue={user.email} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Timezone</Label>
                    <Input defaultValue={user.timezone} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Plan</Label>
                    <Input defaultValue={user.plan} disabled />
                  </div>
                </div>
                <Button variant="accent" size="sm">Save changes</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="appearance">
            <Card>
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>How Aegis looks on your devices</CardDescription>
              </CardHeader>
              <CardContent className="divide-y divide-border-subtle pt-0">
                <Row
                  label="Dark mode"
                  description="Aegis defaults to dark for a calmer, focused feel"
                  control={<Switch checked={theme === "dark"} onCheckedChange={(v) => setTheme(v ? "dark" : "light")} />}
                />
                <Row label="Reduce motion" description="Minimize animations across the app" control={<Switch />} />
                <Row label="Compact sidebar" description="Show icons only by default" control={<Switch />} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Choose what Aegis notifies you about</CardDescription>
              </CardHeader>
              <CardContent className="divide-y divide-border-subtle pt-0">
                <Row label="Bill reminders" description="3 days before a bill is due" control={<Switch defaultChecked />} />
                <Row label="Health check-ins" description="Weekly summary every Sunday" control={<Switch defaultChecked />} />
                <Row label="AI suggestions" description="Proactive nudges from Aegis" control={<Switch defaultChecked />} />
                <Row label="Document activity" description="When someone views a shared file" control={<Switch />} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai">
            <Card>
              <CardHeader>
                <CardTitle>AI Settings</CardTitle>
                <CardDescription>Control what Aegis remembers and accesses</CardDescription>
              </CardHeader>
              <CardContent className="divide-y divide-border-subtle pt-0">
                <Row label="Long-term memory" description="Let Aegis recall past conversations" control={<Switch defaultChecked />} />
                <Row label="Access finance data" description="Required for money-related answers" control={<Switch defaultChecked />} />
                <Row label="Access health data" description="Required for health-related answers" control={<Switch defaultChecked />} />
                <Row label="Proactive suggestions" description="Dashboard nudges based on patterns" control={<Switch defaultChecked />} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle>Security Center</CardTitle>
                <CardDescription>Keep your vault protected</CardDescription>
              </CardHeader>
              <CardContent className="divide-y divide-border-subtle pt-0">
                <Row label="Two-factor authentication" description="Enabled via authenticator app" control={<Switch defaultChecked />} />
                <Row label="Biometric unlock" description="Face ID / Touch ID on this device" control={<Switch defaultChecked />} />
                <Row label="Login alerts" description="Email me on new device sign-in" control={<Switch defaultChecked />} />
              </CardContent>
              <Separator />
              <CardContent className="pt-4">
                <Button variant="outline" size="sm">Change password</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="devices">
            <Card>
              <CardHeader>
                <CardTitle>Devices</CardTitle>
                <CardDescription>Signed in on 3 devices</CardDescription>
              </CardHeader>
              <CardContent className="divide-y divide-border-subtle pt-0">
                <Row label="MacBook Pro — Bengaluru" description="Active now" control={<span className="text-[12px] text-emerald-500">This device</span>} />
                <Row label="iPhone 16 Pro" description="Last active 2h ago" control={<Button variant="ghost" size="sm">Sign out</Button>} />
                <Row label="iPad Air" description="Last active 3 days ago" control={<Button variant="ghost" size="sm">Sign out</Button>} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </PageShell>
  );
}
