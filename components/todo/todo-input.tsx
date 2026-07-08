"use client"

import * as React from "react"

import type { Priority } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const PRIORITY_OPTIONS: { value: Priority; label: string }[] = [
  { value: "high", label: "높음" },
  { value: "medium", label: "보통" },
  { value: "low", label: "낮음" },
]

type TodoInputProps = {
  onAdd: (text: string, priority: Priority, dueDate?: string) => void
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = React.useState("")
  const [priority, setPriority] = React.useState<Priority>("medium")
  const [dueDate, setDueDate] = React.useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onAdd(text, priority, dueDate || undefined)
    setText("")
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="할 일을 입력하고 Enter를 누르세요"
        aria-label="새 할 일"
        className="flex-1"
      />
      <Input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        aria-label="마감일"
        className="w-40"
      />
      <Select
        value={priority}
        onValueChange={(value) => setPriority(value as Priority)}
      >
        <SelectTrigger aria-label="우선순위">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {PRIORITY_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button type="submit">추가</Button>
    </form>
  )
}
