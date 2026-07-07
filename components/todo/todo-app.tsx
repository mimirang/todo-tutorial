"use client"

import * as React from "react"

import type { FilterStatus } from "@/lib/types"
import { filterTodos } from "@/lib/todo-filters"
import { useTodos } from "@/hooks/use-todos"
import { TodoInput } from "@/components/todo/todo-input"
import { TodoFilter } from "@/components/todo/todo-filter"
import { TodoList } from "@/components/todo/todo-list"

export function TodoApp() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo } = useTodos()
  const [filter, setFilter] = React.useState<FilterStatus>("all")
  const visibleTodos = React.useMemo(
    () => filterTodos(todos, filter),
    [todos, filter]
  )

  return (
    <div className="flex flex-col gap-4">
      <TodoInput onAdd={addTodo} />
      <TodoFilter value={filter} onChange={setFilter} />
      <TodoList
        todos={visibleTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </div>
  )
}
