import type { UIMessage } from "ai";

import { openai } from "@ai-sdk/openai";
import { zValidator } from "@hono/zod-validator"
import { convertToModelMessages, generateText, streamText } from "ai"
import { stream } from "hono/streaming"
import z from "zod/v4"

import { createRouter } from "@/server/lib/create-app"

const model = openai("gpt-3.5-turbo")

const indexRoute = createRouter()
  .get("/", (c) => {
    return c.json("Hello from Users API!")
  })
  .post("/stream", async (c) => {
    const { question } = await c.req.json();

    const result = streamText({
      model,
      system: "You are a helpful assistant.",
      prompt: question,
    })

    return stream(c, async (s) => {
      await s.pipe(result.textStream) // Type cast if TS complains
    })
  })
  .post("/ask", zValidator(
    "json", 
    z.object({ 
      question: z.string()
    }),
  ), async (c) => {
    const { question } = c.req.valid("json")

    const answer = await generateText({
      model,
      messages: [
        { role: "user", content: question },
      ],
    })
    return c.json({ question, answer })
  })
  .post("/chat", async (c) => {
    const { messages }: { messages: UIMessage[] } = await c.req.json()
    console.dir({ messages }, { depth: null })
    const result = streamText({
      model,
      system: "You are a helpful assistant.",
      messages: convertToModelMessages(messages),
    })

    return result.toUIMessageStreamResponse();
  })

export default indexRoute
