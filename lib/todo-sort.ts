import type { SortBy, Todo } from "@/lib/types"

export function sortTodos(todos: Todo[], sortBy: SortBy): Todo[] {
  const copy = [...todos]
  if (sortBy === "name") {
    return copy.sort((a, b) => a.text.localeCompare(b.text, "ko"))
  }
  if (sortBy === "dueDate") {
    return copy.sort((a, b) => {
      if (!a.dueDate && !b.dueDate) return 0
      if (!a.dueDate) return 1
      if (!b.dueDate) return -1
      return a.dueDate.localeCompare(b.dueDate)
    })
  }
  // "created": 생성일 최신순(내림차순)
  return copy.sort((a, b) => b.createdAt - a.createdAt)
}
