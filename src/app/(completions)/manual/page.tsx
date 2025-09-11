"use client"

import Link from "next/link"
import { useState } from "react"

import type { AskAIFormSchema } from "@/features/completions/schemas"

import { Button } from "@/components/ui/button"
import { usePostQuestion } from "@/features/completions/data/mutations/post-question"
import { LeftPanel } from "@/features/completions/ui/components/left-panel"
import { QuestionForm } from "@/features/completions/ui/components/question-form"
import { SectionTitle } from "@/features/completions/ui/components/section-title"

export default function ManualCompletionPage() {
  const [value, setValue] = useState("")
  const mutation = usePostQuestion({
    onSuccess: async (reader) => {
      const decoder = new TextDecoder()
      let done = false
      while (!done) {
        const { value, done: rdone } = await reader.read()
        done = rdone
        if (value) {
          const chunk = decoder.decode(value, { stream: true })
          setValue(prev => prev + chunk)
        }
      }
    },
  })

  function onSubmit(data: AskAIFormSchema) {
    mutation.mutate(data);
  }

  return (
    <main className="h-full flex">
      <LeftPanel>
        <SectionTitle title="Messages">
          <Button size="sm" asChild>
            <Link href="/sdk">useChat completion</Link>
          </Button>
        </SectionTitle>
        <QuestionForm disabled={mutation.isPending} onSubmit={onSubmit} />
      </LeftPanel>
      <div className="w-full h-full flex items-center justify-center flex-col overflow-y-auto p-4">
        <div className="h-full w-full">
          <p>{value}</p>
        </div>
      </div>
    </main>
  )
}
