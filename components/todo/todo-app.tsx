"use client"

import * as React from "react"

import type { FilterStatus, SortBy } from "@/lib/types"
import { filterTodos } from "@/lib/todo-filters"
import { sortTodos } from "@/lib/todo-sort"
import { useTodos } from "@/hooks/use-todos"
import { TodoInput } from "@/components/todo/todo-input"
import { TodoFilter } from "@/components/todo/todo-filter"
import { TodoSort } from "@/components/todo/todo-sort"
import { TodoList } from "@/components/todo/todo-list"

export function TodoApp() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo } = useTodos()
  const [filter, setFilter] = React.useState<FilterStatus>("all")
  const [sortBy, setSortBy] = React.useState<SortBy>("created")
  const visibleTodos = React.useMemo(() => {
    const byStatus = filterTodos(todos, filter)
    return sortTodos(byStatus, sortBy)
  }, [todos, filter, sortBy])

  return (
    <div className="flex flex-col gap-4">
      <TodoInput onAdd={addTodo} />
      <div className="flex items-center justify-between gap-2">
        <TodoFilter value={filter} onChange={setFilter} />
        <TodoSort value={sortBy} onChange={setSortBy} />
      </div>
      <TodoList
        todos={visibleTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </div>
  )
}
