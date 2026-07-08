import { describe, expect, it } from "vitest"

import { sortTodos } from "@/lib/todo-sort"
import type { Todo } from "@/lib/types"

const todos: Todo[] = [
  { id: "1", text: "다람쥐", completed: false, priority: "medium", createdAt: 100 },
  { id: "2", text: "가나다", completed: false, priority: "medium", createdAt: 300 },
  { id: "3", text: "나비", completed: false, priority: "medium", createdAt: 200 },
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
})
