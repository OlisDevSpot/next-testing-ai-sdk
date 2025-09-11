"use client";

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form";
import { useHotkeys } from "react-hotkeys-hook";

import type { AskAIFormSchema } from "@/features/completions/schemas";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { askAIFormSchema } from "@/features/completions/schemas";

interface Props {
  disabled?: boolean;
  onSubmit: (data: AskAIFormSchema) => void;
}

export function QuestionForm({ disabled, onSubmit }: Props) {
  const form = useForm<AskAIFormSchema>({
    resolver: zodResolver(askAIFormSchema),
  })

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && event.ctrlKey) {
      event.preventDefault();
      form.handleSubmit(onSubmit)();
    }
  }

  useHotkeys("ctrl+enter", () => {
    form.handleSubmit(onSubmit)();
  });
  
  return (
    <Form {...form}>
      <form className="flex flex-col gap-4 w-full " onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="question"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Question</FormLabel>
              <FormControl>
                <Textarea {...field} className="min-h-32" placeholder="Ask your question here" onKeyDown={handleKeyDown} />
              </FormControl>
              <FormDescription>Ask a question</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button disabled={disabled}>Ask question</Button>
      </form>
    </Form>
  )
}
