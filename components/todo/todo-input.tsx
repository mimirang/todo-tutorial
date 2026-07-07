"use client"

import * as React from "react"

import { Input } from "@/components/ui/input"

type TodoInputProps = {
  onAdd: (text: string) => void
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = React.useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onAdd(text)
    setText("")
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="할 일을 입력하고 Enter를 누르세요"
        aria-label="새 할 일"
      />
    </form>
  )
}
