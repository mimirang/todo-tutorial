"use client"

import type { FilterStatus } from "@/lib/types"
import { Button } from "@/components/ui/button"

const FILTER_OPTIONS: { value: FilterStatus; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "active", label: "진행중" },
  { value: "completed", label: "완료" },
]

type TodoFilterProps = {
  value: FilterStatus
  onChange: (status: FilterStatus) => void
}

export function TodoFilter({ value, onChange }: TodoFilterProps) {
  return (
    <div role="group" aria-label="필터" className="flex gap-2">
      {FILTER_OPTIONS.map((option) => (
        <Button
          key={option.value}
          type="button"
          size="sm"
          variant={value === option.value ? "default" : "outline"}
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </Button>
      ))}
    </div>
  )
}
