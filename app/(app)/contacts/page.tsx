import { Plus, Phone, ShieldAlert } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { contacts, emergencyContacts } from "@/data/dummy";

export default function ContactsPage() {
  return (
    <PageShell title="Contacts">
      <div className="mx-auto max-w-5xl space-y-6 animate-fade-up">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Contacts</h2>
            <p className="text-[13px] text-muted">{contacts.length} people</p>
          </div>
          <Button variant="accent" size="sm">
            <Plus className="h-4 w-4" /> Add contact
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="space-y-2 lg:col-span-2">
            {contacts.map((c) => (
              <Card key={c.id} className="flex items-center gap-3.5 p-4">
                <Avatar className="h-10 w-10">
                  <AvatarFallback>{c.initials}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium">{c.name}</p>
                  <p className="truncate text-[12px] text-muted">{c.role}</p>
                </div>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-accent" /> Emergency contacts
              </CardTitle>
              <CardDescription>Always accessible, even offline</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {emergencyContacts.map((e) => (
                <div key={e.id} className="rounded-xl border border-border-subtle p-3.5">
                  <p className="text-[13px] font-medium">{e.name}</p>
                  <p className="text-[12px] text-muted">{e.relation}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-[12px] text-muted">
                    <Phone className="h-3.5 w-3.5" /> {e.phone}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
