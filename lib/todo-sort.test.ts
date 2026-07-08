import { describe, expect, it } from "vitest"

import { sortTodos } from "@/lib/todo-sort"
import type { Todo } from "@/lib/types"

const todos: Todo[] = [
  { id: "1", text: "다람쥐", completed: false, priority: "medium", createdAt: 100, category: "personal" },
  { id: "2", text: "가나다", completed: false, priority: "medium", createdAt: 300, category: "personal" },
  { id: "3", text: "나비", completed: false, priority: "medium", createdAt: 200, category: "personal" },
]

describe("sortTodos", () => {
  it("'name'이면 가나다순으로 정렬한다", () => {
    const result = sortTodos(todos, "name")
    expect(result.map((t) => t.text)).toEqual(["가나다", "나비", "다람쥐"])
  })

  it("'created'이면 생성일 최신순(내림차순)으로 정렬한다", () => {
    const result = sortTodos(todos, "created")
    expect(result.map((t) => t.id)).toEqual(["2", "3", "1"])
  })

  it("원본 배열을 변경하지 않는다", () => {
    const original = [...todos]
    sortTodos(todos, "name")
    expect(todos).toEqual(original)
  })

  it("'dueDate'면 마감일 가까운 순으로 정렬하고, 없는 항목은 맨 뒤에 둔다", () => {
    const todosWithDue: Todo[] = [
      { id: "1", text: "A", completed: false, priority: "medium", createdAt: 1, dueDate: "2026-08-10", category: "personal" },
      { id: "2", text: "B", completed: false, priority: "medium", createdAt: 2, category: "personal" },
      { id: "3", text: "C", completed: false, priority: "medium", createdAt: 3, dueDate: "2026-08-01", category: "personal" },
      { id: "4", text: "D", completed: false, priority: "medium", createdAt: 4, category: "personal" },
      { id: "5", text: "E", completed: false, priority: "medium", createdAt: 5, dueDate: "2026-08-05", category: "personal" },
    ]

    const result = sortTodos(todosWithDue, "dueDate")

    expect(result.map((t) => t.id)).toEqual(["3", "5", "1", "2", "4"])
  })
})
