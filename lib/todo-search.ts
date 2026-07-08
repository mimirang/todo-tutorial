import type { Todo } from "@/lib/types"

export function searchTodos(todos: Todo[], query: string): Todo[] {
  const trimmed = query.trim().toLowerCase()
  if (!trimmed) return todos
  return todos.filter((todo) => todo.text.toLowerCase().includes(trimmed))
}
