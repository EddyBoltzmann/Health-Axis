"use client";

import { useState } from "react";
import { Bot, Send, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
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
  const { role } = useAppStore();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: "I can answer general healthcare engagement questions and help you navigate this workspace." },
  ]);

  async function submit(content = input) {
    if (!content.trim()) return;
    const nextMessages = [...messages, { role: "user" as const, content }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) throw new Error("NEXT_PUBLIC_API_URL is not configured");
      const response = await fetch(`${apiUrl}/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, message: content, history: nextMessages }),
      });
      if (!response.ok) throw new Error("AI service unavailable");
      const data = (await response.json()) as { reply: string };
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch {
      const fallback = `Role-aware demo response for ${role}: ${content} This assistant is wired to the backend /ai/chat endpoint and will use OpenAI when OPENAI_API_KEY is configured.`;
      setMessages((current) => [...current, { role: "assistant", content: fallback }]);
      toast.info("Using local AI fallback until API env vars are configured.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>AI Assistant</CardTitle>
          <p className="mt-1 text-xs text-zinc-500">Only AI feature: streaming-ready chatbot with role-aware prompts.</p>
        </div>
        <Badge>
          <Sparkles className="mr-1 h-3.5 w-3.5" />
          OpenAI
        </Badge>
      </CardHeader>
      <CardContent className="flex min-h-[420px] flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {prompts[role].map((prompt) => (
            <Button key={prompt} variant="secondary" size="sm" onClick={() => submit(prompt)}>
              {prompt}
            </Button>
          ))}
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto rounded-lg border border-zinc-100 bg-zinc-50 p-3 dark:border-zinc-900 dark:bg-black">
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
          <Input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask the assistant..." onKeyDown={(event) => event.key === "Enter" && submit()} />
          <Button variant="primary" size="icon" onClick={() => submit()} aria-label="Send AI prompt">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
