import type { SortBy, Todo } from "@/lib/types"

export function sortTodos(todos: Todo[], sortBy: SortBy): Todo[] {
  const copy = [...todos]
  if (sortBy === "name") {
    return copy.sort((a, b) => a.text.localeCompare(b.text, "ko"))
  }
  // "created": 생성일 최신순(내림차순)
  return copy.sort((a, b) => b.createdAt - a.createdAt)
}
