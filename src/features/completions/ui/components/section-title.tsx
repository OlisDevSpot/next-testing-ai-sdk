import { usePathname, useRouter } from "next/navigation";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function SectionTitle() {
  const pathname = usePathname();
  const router = useRouter();
  
  return (
    <div className="flex items-center justify-between gap-8">
      <h1 className="min-w-max">Completion Type</h1>
      <Select
        defaultValue={`${pathname.split("/")[1]}`}
        onValueChange={(value) => {
          router.push(`/${value}`)
        }}
      >
        <SelectTrigger className="w-[150px]">
          <SelectValue placeholder="Select a model" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="manual">Manual</SelectItem>
          <SelectItem value="sdk">useChat</SelectItem>
          <SelectItem value="describe-image">useCompletion</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
