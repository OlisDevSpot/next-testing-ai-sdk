"use client"

import { useChat } from "@ai-sdk/react";

import type { AskAIFormSchema } from "@/features/completions/schemas";

import { LeftPanel } from "@/features/completions/ui/components/left-panel"
import { QuestionForm } from "@/features/completions/ui/components/question-form";

export default function SDKCompletionPage() {
  const { messages, status, sendMessage } = useChat()

  function onSubmit(data: AskAIFormSchema) {
    sendMessage({ text: data.question });
  }
  
  return (
    <main className="h-full flex">
      <LeftPanel>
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
