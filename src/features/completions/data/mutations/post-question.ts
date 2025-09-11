import type { UseMutationOptions } from "@tanstack/react-query";

import { useMutation } from "@tanstack/react-query"

import type { AskAIFormSchema } from "@/features/completions/schemas"

export function usePostQuestion(options: Omit<UseMutationOptions<ReadableStreamDefaultReader<Uint8Array<ArrayBuffer>>, Error, AskAIFormSchema>, "mutationFn"> = {}) {
  return useMutation({
    ...options,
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

      if (!res.body) {
        throw new Error("No body")
      }

      const reader = res.body!.getReader()
      return reader;
    }
  })
}
