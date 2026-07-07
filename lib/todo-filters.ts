import type { FilterStatus, Todo } from "@/lib/types"

export function filterTodos(todos: Todo[], status: FilterStatus): Todo[] {
  if (status === "active") {
    return todos.filter((todo) => !todo.completed)
  }
  if (status === "completed") {
    return todos.filter((todo) => todo.completed)
  }
  return todos
}
