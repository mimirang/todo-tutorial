"use client"

import { Input } from "@/components/ui/input"

type TodoSearchProps = {
  value: string
  onChange: (value: string) => void
}

export function TodoSearch({ value, onChange }: TodoSearchProps) {
  return (
    <Input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="제목으로 검색"
      aria-label="검색"
    />
  )
}
