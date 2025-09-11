"use client"

import { useChat } from "@ai-sdk/react";
import Link from "next/link"

import type { AskAIFormSchema } from "@/features/completions/schemas";

import { Button } from "@/components/ui/button"
import { LeftPanel } from "@/features/completions/ui/components/left-panel"
import { QuestionForm } from "@/features/completions/ui/components/question-form";
import { SectionTitle } from "@/features/completions/ui/components/section-title";

export default function SDKCompletionPage() {
  const { messages, status, sendMessage } = useChat()

  function onSubmit(data: AskAIFormSchema) {
    sendMessage({ text: data.question });
  }
  
  return (
    <main className="h-full flex">
      <LeftPanel>
        <SectionTitle title="useChat Completion">
          <Button size="sm" asChild>
            <Link href="/manual">Manual completion</Link>
          </Button>
        </SectionTitle>
        <QuestionForm disabled={status !== "ready"} onSubmit={onSubmit} />
      </LeftPanel>
      <div className="w-full h-full flex items-center justify-center flex-col overflow-y-auto p-4">
        <div className="h-full w-full">
          {messages.map(message => (
            <div key={message.id}>
              {message.role === "user" ? "User: " : "AI: "}
              {message.parts.map((part, index) =>
                part.type === "text" ? <span key={index}>{part.text}</span> : null,
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
