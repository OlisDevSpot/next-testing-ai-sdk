"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { useState } from "react"
import { useForm } from "react-hook-form"
import z from "zod/v4"

import { Button } from "@/components/ui/button"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Textarea } from "@/components/ui/textarea"

export const askAIFormSchema = z.object({
  question: z.string(),
})

export type AskAIFormSchema = z.infer<typeof askAIFormSchema>

export default function Home() {
  const [value, setValue] = useState("")
  const mutation = useMutation({
    mutationFn: async (input: AskAIFormSchema) => {
      const res = await fetch("/api/stream", {
        method: "POST",
        body: JSON.stringify(input),
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!res.ok) 
        throw new Error(await res.text())

      const reader = res.body!.getReader()
      const decoder = new TextDecoder()
      let done = false
      while (!done) {
        const { value, done: rdone } = await reader.read()
        done = rdone
        if (value) {
          const chunk = decoder.decode(value, { stream: true })
          setValue(prev => prev + chunk)
          // onChunk(chunk) // append to UI progressively
        }
      }
    },
    onMutate: () => {
      setValue("")
    }
  })
  
  const form = useForm<AskAIFormSchema>({
    resolver: zodResolver(askAIFormSchema),
    defaultValues: {
      question: "",
    },
    disabled: mutation.isPending
  })

  function onSubmit(data: AskAIFormSchema) {
    mutation.mutate(data);
  }

  return (
    <main className="w-full h-full flex items-center justify-center flex-col gap-8">
      My Next AI SDK app
      <Form {...form}>
        <form className="flex flex-col gap-4 max-w-2xl w-full " onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="question"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Question</FormLabel>
                <FormControl>
                  <Textarea {...field} className="min-h-32" placeholder="Ask your question here" />
                </FormControl>
                <FormDescription>Ask a question</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button disabled={mutation.isPending}>Ask question</Button>
        </form>
      </Form>
      <p>{value}</p>
    </main>
  )
}
