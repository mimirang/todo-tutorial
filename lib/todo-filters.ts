import type { CategoryFilter, FilterStatus, Todo } from "@/lib/types"

export function filterTodos(todos: Todo[], status: FilterStatus): Todo[] {
  if (status === "active") {
    return todos.filter((todo) => !todo.completed)
  }
  if (status === "completed") {
    return todos.filter((todo) => todo.completed)
  }
  return todos
}

export function filterByCategory(
  todos: Todo[],
  category: CategoryFilter
): Todo[] {
  if (category === "all") return todos
  return todos.filter((todo) => todo.category === category)
}
