import { describe, expect, it } from "vitest"

import { filterByCategory, filterTodos } from "@/lib/todo-filters"
import type { Todo } from "@/lib/types"

const todos: Todo[] = [
  { id: "1", text: "활성1", completed: false, priority: "medium", createdAt: 1, category: "work" },
  { id: "2", text: "완료1", completed: true, priority: "medium", createdAt: 2, category: "personal" },
  { id: "3", text: "활성2", completed: false, priority: "high", createdAt: 3, category: "work" },
  { id: "4", text: "완료2", completed: true, priority: "low", createdAt: 4, category: "shopping" },
]

describe("filterTodos", () => {
  it("'all'이면 모든 항목을 그대로 반환한다", () => {
    expect(filterTodos(todos, "all")).toEqual(todos)
  })

  it("'active'면 미완료 항목만 반환한다", () => {
    const result = filterTodos(todos, "active")
    expect(result.map((todo) => todo.id)).toEqual(["1", "3"])
    expect(result.every((todo) => !todo.completed)).toBe(true)
  })

  it("'completed'면 완료 항목만 반환한다", () => {
    const result = filterTodos(todos, "completed")
    expect(result.map((todo) => todo.id)).toEqual(["2", "4"])
    expect(result.every((todo) => todo.completed)).toBe(true)
  })

  it("빈 배열에 어떤 필터를 적용해도 빈 배열을 반환한다", () => {
    expect(filterTodos([], "all")).toEqual([])
    expect(filterTodos([], "active")).toEqual([])
    expect(filterTodos([], "completed")).toEqual([])
  })
})

describe("filterByCategory", () => {
  it("'work'면 업무 카테고리 항목만 반환한다", () => {
    const result = filterByCategory(todos, "work")
    expect(result.map((todo) => todo.id)).toEqual(["1", "3"])
  })

  it("'all'이면 모든 항목을 반환한다", () => {
    expect(filterByCategory(todos, "all")).toEqual(todos)
  })

  it("빈 배열에 필터를 적용하면 빈 배열을 반환한다", () => {
    expect(filterByCategory([], "work")).toEqual([])
  })
})
