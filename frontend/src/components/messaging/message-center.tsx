"use client";

import { ImagePlus, Mic, Paperclip, Search, Send } from "lucide-react";
import { messages } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const conversations = [
  { name: "Care Team", status: "online", unread: 2 },
  { name: "Dr. Sofia Patel", status: "typing", unread: 0 },
  { name: "Support Admin", status: "offline", unread: 1 },
];

export function MessageCenter() {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>Realtime messaging</CardTitle>
          <p className="mt-1 text-xs text-zinc-500">Presence, typing indicators, receipts, attachments, and voice notes.</p>
        </div>
        <Badge>Socket.IO ready</Badge>
      </CardHeader>
      <CardContent className="grid gap-4 p-0 md:grid-cols-[260px_1fr]">
        <aside className="border-b border-zinc-100 p-4 dark:border-zinc-900 md:border-b-0 md:border-r">
          <div className="relative mb-4">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-zinc-400" />
            <Input className="pl-9" placeholder="Search conversations" />
          </div>
          <div className="space-y-2">
            {conversations.map((conversation) => (
              <button key={conversation.name} className="flex w-full items-center gap-3 rounded-lg p-3 text-left hover:bg-zinc-50 dark:hover:bg-zinc-900">
                <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-xs font-semibold dark:bg-zinc-900">
                  {conversation.name.slice(0, 2)}
                  <span className={cn("absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-zinc-950", conversation.status === "online" ? "bg-emerald-500" : conversation.status === "typing" ? "bg-amber-500" : "bg-zinc-300")} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{conversation.name}</span>
                  <span className="block text-xs capitalize text-zinc-500">{conversation.status}</span>
                </span>
                {conversation.unread > 0 && <Badge>{conversation.unread}</Badge>}
              </button>
            ))}
          </div>
        </aside>
        <section className="flex min-h-[420px] flex-col">
          <div className="flex flex-1 flex-col gap-3 p-4">
            {messages.map((message) => (
              <div key={`${message.from}-${message.time}`} className={cn("max-w-[85%] rounded-lg px-3 py-2 text-sm", message.mine ? "ml-auto bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" : "bg-zinc-100 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-100")}>
                <p>{message.text}</p>
                <p className={cn("mt-1 text-[11px]", message.mine ? "text-zinc-300 dark:text-zinc-600" : "text-zinc-500")}>{message.time} · read</p>
              </div>
            ))}
            <p className="text-xs text-zinc-500">Dr. Sofia Patel is typing...</p>
          </div>
          <div className="border-t border-zinc-100 p-3 dark:border-zinc-900">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" aria-label="Attach file">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Attach image">
                <ImagePlus className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Record voice note">
                <Mic className="h-4 w-4" />
              </Button>
              <Input placeholder="Write a secure message..." />
              <Button variant="primary" size="icon" aria-label="Send message">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
      </CardContent>
    </Card>
  );
}
