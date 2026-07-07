"use client"

import { useTodos } from "@/hooks/use-todos"
import { TodoInput } from "@/components/todo/todo-input"
import { TodoList } from "@/components/todo/todo-list"

export function TodoApp() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo } = useTodos()

  return (
    <div className="flex flex-col gap-4">
      <TodoInput onAdd={addTodo} />
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </div>
  )
}
