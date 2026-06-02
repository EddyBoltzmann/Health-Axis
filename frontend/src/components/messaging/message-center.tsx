"use client";

import { useEffect, useMemo, useState } from "react";
import { ImagePlus, Mic, Paperclip, Search, Send } from "lucide-react";
import { api, type Conversation, type Message } from "@/lib/api";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/use-app-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function MessageCenter() {
  const { user, accessToken } = useAppStore();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [body, setBody] = useState("");
  const [filter, setFilter] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setConversations([]);
      setSelectedId(null);
      setMessages([]);
      return;
    }
    api
      .conversations(accessToken)
      .then((items) => {
        setConversations(items);
        setSelectedId(items[0]?.id ?? null);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Could not load conversations"));
  }, [accessToken, user]);

  useEffect(() => {
    if (!selectedId) {
      setMessages([]);
      return;
    }
    api
      .messages(selectedId, accessToken)
      .then(setMessages)
      .catch((err) => setError(err instanceof Error ? err.message : "Could not load messages"));
  }, [accessToken, selectedId]);

  const visibleConversations = useMemo(
    () =>
      conversations.filter((conversation) =>
        (conversation.title ?? conversation.id).toLowerCase().includes(filter.toLowerCase()),
      ),
    [conversations, filter],
  );

  async function send() {
    if (!selectedId || !body.trim()) return;
    try {
      const message = await api.sendMessage(selectedId, body, accessToken);
      setMessages((current) => [...current, message]);
      setBody("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send message");
    }
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>Realtime messaging</CardTitle>
          <p className="mt-1 text-xs text-zinc-500">Conversations and messages are loaded from the backend.</p>
        </div>
        <Badge>Socket.IO ready</Badge>
      </CardHeader>
      <CardContent className="grid gap-4 p-0 md:grid-cols-[260px_1fr]">
        <aside className="border-b border-zinc-100 p-4 dark:border-zinc-900 md:border-b-0 md:border-r">
          <div className="relative mb-4">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-zinc-400" />
            <Input className="pl-9" value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Search conversations" />
          </div>
          <div className="space-y-2">
            {!user && <p className="text-sm text-zinc-500">Login to load conversations.</p>}
            {user && visibleConversations.length === 0 && <p className="text-sm text-zinc-500">No conversations in the database yet.</p>}
            {visibleConversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => setSelectedId(conversation.id)}
                className={cn("flex w-full items-center gap-3 rounded-lg p-3 text-left hover:bg-zinc-50 dark:hover:bg-zinc-900", selectedId === conversation.id && "bg-zinc-100 dark:bg-zinc-900")}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-xs font-semibold dark:bg-zinc-900">
                  {(conversation.title ?? "CT").slice(0, 2).toUpperCase()}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{conversation.title ?? conversation.id}</span>
                  <span className="block text-xs text-zinc-500">{conversation.messages?.[0]?.body ?? "No messages"}</span>
                </span>
              </button>
            ))}
          </div>
        </aside>
        <section className="flex min-h-[420px] flex-col">
          <div className="flex flex-1 flex-col gap-3 p-4">
            {error && <p className="text-sm text-amber-700 dark:text-amber-200">{error}</p>}
            {selectedId && messages.length === 0 && <p className="text-sm text-zinc-500">No messages stored for this conversation.</p>}
            {messages.map((message) => {
              const mine = message.senderId === user?.id;
              return (
                <div key={message.id} className={cn("max-w-[85%] rounded-lg px-3 py-2 text-sm", mine ? "ml-auto bg-zinc-950 text-white dark:bg-white dark:text-zinc-950" : "bg-zinc-100 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-100")}>
                  <p>{message.body}</p>
                  <p className={cn("mt-1 text-[11px]", mine ? "text-zinc-300 dark:text-zinc-600" : "text-zinc-500")}>{new Date(message.createdAt).toLocaleString()}</p>
                </div>
              );
            })}
          </div>
          <div className="border-t border-zinc-100 p-3 dark:border-zinc-900">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" aria-label="Attach file" disabled={!selectedId}>
                <Paperclip className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Attach image" disabled={!selectedId}>
                <ImagePlus className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Record voice note" disabled={!selectedId}>
                <Mic className="h-4 w-4" />
              </Button>
              <Input value={body} onChange={(event) => setBody(event.target.value)} placeholder={selectedId ? "Write a secure message..." : "Select a conversation"} disabled={!selectedId} />
              <Button variant="primary" size="icon" aria-label="Send message" onClick={send} disabled={!selectedId}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
      </CardContent>
    </Card>
  );
}
