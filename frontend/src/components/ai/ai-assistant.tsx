"use client";

import { useState } from "react";
import { Bot, Send, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useAppStore } from "@/store/use-app-store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const prompts = {
  patient: ["How can I improve sleep quality?", "Explain BMI", "What causes high blood pressure?"],
  provider: ["Explain blood pressure patterns", "Give wellness guidance", "Help navigate patient flags"],
  admin: ["Explain analytics metrics", "How should I schedule a broadcast?", "Summarize RBAC permissions"],
};

type ChatMessage = { role: "user" | "assistant"; content: string };

export function AiAssistant() {
  const { role, user, accessToken } = useAppStore();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  async function submit(content = input) {
    if (!user) {
      toast.error("Login before using the AI assistant.");
      return;
    }
    if (!content.trim()) return;
    setMessages((current) => [...current, { role: "user", content }]);
    setInput("");
    setLoading(true);
    try {
      const data = await api.aiChat(content, accessToken);
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "AI request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>AI Assistant</CardTitle>
          <p className="mt-1 text-xs text-zinc-500">Only AI feature; responses come from `/api/ai/chat`.</p>
        </div>
        <Badge>
          <Sparkles className="mr-1 h-3.5 w-3.5" />
          OpenAI
        </Badge>
      </CardHeader>
      <CardContent className="flex min-h-[420px] flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {prompts[role].map((prompt) => (
            <Button key={prompt} variant="secondary" size="sm" onClick={() => submit(prompt)} disabled={!user}>
              {prompt}
            </Button>
          ))}
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto rounded-lg border border-zinc-100 bg-zinc-50 p-3 dark:border-zinc-900 dark:bg-black">
          {!user && <p className="text-sm text-zinc-500">Login to send prompts to the backend AI endpoint.</p>}
          {user && messages.length === 0 && <p className="text-sm text-zinc-500">No AI conversation history stored in this session yet.</p>}
          {messages.map((message, index) => (
            <motion.div
              key={`${message.role}-${index}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={message.role === "user" ? "ml-auto max-w-[85%] rounded-lg bg-zinc-950 px-3 py-2 text-sm text-white dark:bg-white dark:text-zinc-950" : "max-w-[85%] rounded-lg bg-white px-3 py-2 text-sm text-zinc-700 shadow-sm dark:bg-zinc-950 dark:text-zinc-200"}
            >
              {message.role === "assistant" && <Bot className="mb-2 h-4 w-4 text-zinc-400" />}
              {message.content}
            </motion.div>
          ))}
          {loading && <p className="text-xs text-zinc-500">Assistant is typing...</p>}
        </div>
        <div className="flex gap-2">
          <Input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask the assistant..." onKeyDown={(event) => event.key === "Enter" && submit()} disabled={!user} />
          <Button variant="primary" size="icon" onClick={() => submit()} aria-label="Send AI prompt" disabled={!user}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
