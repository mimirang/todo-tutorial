export type Priority = "high" | "medium" | "low"

export type Category = "work" | "personal" | "shopping"

export type Todo = {
  id: string
  text: string
  completed: boolean
  priority: Priority
  dueDate?: string
  createdAt: number
  category: Category
}

export type FilterStatus = "all" | "active" | "completed"

export type CategoryFilter = Category | "all"

export type SortBy = "created" | "name" | "dueDate"
