import { z } from "zod/v4"

export const askAIFormSchema = z.object({
  question: z.string(),
})

export type AskAIFormSchema = z.infer<typeof askAIFormSchema>
