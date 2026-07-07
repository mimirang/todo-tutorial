"use client"

import type { Todo } from "@/lib/types"
import { TodoItem } from "@/components/todo/todo-item"

type TodoListProps = {
  todos: Todo[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, text: string) => void
}

export function TodoList({ todos, onToggle, onDelete, onEdit }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <p className="py-6 text-center text-sm text-muted-foreground">
        할 일이 없습니다. 위에서 새 할 일을 추가해보세요.
      </p>
    )
  }

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}
