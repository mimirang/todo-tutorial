export type Priority = "high" | "medium" | "low"

export type Todo = {
  id: string
  text: string
  completed: boolean
  priority: Priority
}
