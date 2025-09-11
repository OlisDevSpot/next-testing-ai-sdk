"use client"

import { useCompletion } from "@ai-sdk/react";
import { useState } from "react";

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input";
import { LeftPanel } from "@/features/completions/ui/components/left-panel"

export default function DescribeImageCompletionPage() {
  const [image, setImage] = useState<string | null>(null);
  const { completion, input, setInput, handleSubmit, isLoading } = useCompletion({
    api: "/api/describe-image",
  });
  
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    handleSubmit(e);
    const res = await fetch(`/api/image/${input}`, {
      method: "GET",
    })

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    setImage(url);
  }
  
  return (
    <main className="h-full flex">
      <LeftPanel>
        <form onSubmit={onSubmit} className="space-y-4">
          <Input disabled={isLoading} placeholder="Image URL" value={input} onChange={e => setInput(e.target.value)} />
          <Button disabled={isLoading}>Submit</Button>
        </form>
      </LeftPanel>
      <div className="w-full h-full flex items-center justify-center flex-col overflow-y-auto p-4">
        <div className="h-full w-full flex gap-4">
          {image && (
            <div className="h-full w-1/3">
              <img src={image} className="rounded-lg" />
            </div>
          )}
          {completion && <p className="w-full text-left flex-[2]">{completion}</p>}
        </div>
      </div>
    </main>
  )
}
