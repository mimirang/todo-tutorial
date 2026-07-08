"use client"

import type { CategoryFilter } from "@/lib/types"
import { Button } from "@/components/ui/button"

const CATEGORY_FILTER_OPTIONS: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "work", label: "업무" },
  { value: "personal", label: "개인" },
  { value: "shopping", label: "쇼핑" },
]

type TodoCategoryFilterProps = {
  value: CategoryFilter
  onChange: (category: CategoryFilter) => void
}

export function TodoCategoryFilter({
  value,
  onChange,
}: TodoCategoryFilterProps) {
  return (
    <div role="group" aria-label="카테고리" className="flex gap-2">
      {CATEGORY_FILTER_OPTIONS.map((option) => (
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
