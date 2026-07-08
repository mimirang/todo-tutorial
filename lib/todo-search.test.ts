import { describe, expect, it } from "vitest"

import { searchTodos } from "@/lib/todo-search"
import type { Todo } from "@/lib/types"

const todos: Todo[] = [
  { id: "1", text: "회의 준비", completed: false, priority: "medium", createdAt: 1, category: "work" },
  { id: "2", text: "장보기", completed: false, priority: "medium", createdAt: 2, category: "shopping" },
  { id: "3", text: "팀 회의록 작성", completed: false, priority: "medium", createdAt: 3, category: "work" },
]

describe("searchTodos", () => {
  it("검색어를 포함하는 항목만 반환한다", () => {
    const result = searchTodos(todos, "회의")
    expect(result.map((t) => t.id)).toEqual(["1", "3"])
  })

  it("빈 검색어면 전체를 반환한다", () => {
    expect(searchTodos(todos, "")).toEqual(todos)
  })

  it("대소문자를 구분하지 않는다", () => {
    const englishTodos: Todo[] = [
      {
        id: "1",
        text: "Meeting Notes",
        completed: false,
        priority: "medium",
        createdAt: 1,
        category: "work",
      },
    ]
    expect(searchTodos(englishTodos, "meeting")).toEqual(englishTodos)
  })
})
