import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { MessagesSquare, Megaphone, FileText, Repeat } from "lucide-react";

export default function MessagesPage() {
  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
            Communication Center
          </p>
          <h1 className="text-headline-xl">Messages</h1>
        </div>
        <Button>New conversation</Button>
      </header>

      <Tabs defaultValue="conversations">
        <TabsList>
          <TabsTrigger value="conversations">
            <MessagesSquare className="h-3.5 w-3.5" /> Conversations
          </TabsTrigger>
          <TabsTrigger value="announcements">
            <Megaphone className="h-3.5 w-3.5" /> Announcements
          </TabsTrigger>
          <TabsTrigger value="templates">
            <FileText className="h-3.5 w-3.5" /> Templates
          </TabsTrigger>
          <TabsTrigger value="automations">
            <Repeat className="h-3.5 w-3.5" /> Automations
          </TabsTrigger>
        </TabsList>

        <TabsContent value="conversations">
          <Card>
            <CardContent className="p-10 text-center text-sm text-on-surface-variant">
              Inbox is empty. Start a new conversation with another user or with support.
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="announcements">
          <Card>
            <CardContent className="p-10 text-center text-sm text-on-surface-variant">
              No announcements yet. Admins broadcast to any role / group / segment.
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="templates">
          <Card>
            <CardContent className="p-10 text-center text-sm text-on-surface-variant">
              Templates power reusable messages across channels. Manage them in Admin → Communications.
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="automations">
          <Card>
            <CardContent className="p-10 text-center text-sm text-on-surface-variant">
              Automations fire on events (payment.failed, booking.created, etc.).
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
