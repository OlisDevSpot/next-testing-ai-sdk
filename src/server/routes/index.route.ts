import type { UIMessage } from "ai";

import { openai } from "@ai-sdk/openai";
import { zValidator } from "@hono/zod-validator"
import { convertToModelMessages, generateText, streamText } from "ai"
import { stream } from "hono/streaming"
import { readFile } from "node:fs/promises";
import path from "node:path";
import z from "zod/v4"

import { createRouter } from "@/server/lib/create-app"

const model = openai("gpt-3.5-turbo")
const visionModel = openai("gpt-4o-mini")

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
    const result = streamText({
      model,
      system: "You are a helpful assistant.",
      messages: convertToModelMessages(messages),
    })

    return result.toUIMessageStreamResponse();
  })
  .get("/image/*", async (c) => {
    const relativePath = c.req.path.replace("/api/image/", "")
    const imagePath = path.join(process.cwd(), "public/images", relativePath)

    const imageAsUint8Array = await readFile(imagePath)

    return new Response(imageAsUint8Array, {
      headers: {
        "Content-Type": "image/png"
      }
    })
  })
  .post("/describe-image", async (c) => {
    const { prompt } = await c.req.json();
    console.log({ prompt })
    const imagePath = path.join(process.cwd(), "public/images", prompt)

    const imageAsUint8Array = await readFile(imagePath)
    
    const result = streamText({
      model: visionModel,
      system: "Describe the image in 3 sentences",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              image: imageAsUint8Array
            }
          ]
        }
      ]
    })

    return result.toUIMessageStreamResponse()
  })

export default indexRoute
