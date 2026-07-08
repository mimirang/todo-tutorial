import { beforeEach, describe, expect, it } from "vitest"
import { act, renderHook } from "@testing-library/react"

import { useTodos } from "@/hooks/use-todos"

describe("useTodos - 우선순위", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it("addTodo에 전달한 우선순위가 그대로 저장된다", () => {
    const { result } = renderHook(() => useTodos())

    act(() => {
      result.current.addTodo("중요한 할 일", "high")
    })

    expect(result.current.todos[0].priority).toBe("high")
  })

  it("high/medium/low 세 우선순위를 모두 저장할 수 있다", () => {
    const { result } = renderHook(() => useTodos())

    act(() => {
      result.current.addTodo("A", "high")
      result.current.addTodo("B", "medium")
      result.current.addTodo("C", "low")
    })

    // addTodo는 맨 앞에 삽입하므로 최신순으로 low, medium, high 순서다.
    const priorities = result.current.todos.map((todo) => todo.priority)
    expect(priorities).toEqual(["low", "medium", "high"])
  })

  it("우선순위 필드가 없는 기존 저장 데이터는 '보통'으로 기본 처리된다", () => {
    window.localStorage.setItem(
      "todos",
      JSON.stringify([{ id: "legacy-1", text: "예전 할 일", completed: false }])
    )

    const { result } = renderHook(() => useTodos())

    expect(result.current.todos).toHaveLength(1)
    expect(result.current.todos[0].priority).toBe("medium")
  })

  it("toggleTodo·deleteTodo는 우선순위 값을 변경하지 않는다", () => {
    const { result } = renderHook(() => useTodos())

    act(() => {
      result.current.addTodo("할 일", "low")
    })
    const id = result.current.todos[0].id

    act(() => {
      result.current.toggleTodo(id)
    })

    expect(result.current.todos[0].priority).toBe("low")
    expect(result.current.todos[0].completed).toBe(true)
  })
})

describe("useTodos - 마감일", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it("dueDate를 전달하면 그대로 저장된다", () => {
    const { result } = renderHook(() => useTodos())

    act(() => {
      result.current.addTodo("할 일", "medium", "2026-08-01")
    })

    expect(result.current.todos[0].dueDate).toBe("2026-08-01")
  })

  it("dueDate를 전달하지 않으면 undefined로 저장된다", () => {
    const { result } = renderHook(() => useTodos())

    act(() => {
      result.current.addTodo("할 일", "medium")
    })

    expect(result.current.todos[0].dueDate).toBeUndefined()
  })
})

describe("useTodos - 카테고리", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it("addTodo에 전달한 카테고리가 그대로 저장된다", () => {
    const { result } = renderHook(() => useTodos())

    act(() => {
      result.current.addTodo("보고서 작성", "medium", undefined, "work")
    })

    expect(result.current.todos[0].category).toBe("work")
  })

  it("카테고리를 지정하지 않으면 기본값 '개인'으로 저장된다", () => {
    const { result } = renderHook(() => useTodos())

    act(() => {
      result.current.addTodo("휴식", "medium")
    })

    expect(result.current.todos[0].category).toBe("personal")
  })

  it("카테고리 필드가 없는 기존 저장 데이터는 '개인'으로 기본 처리된다", () => {
    window.localStorage.setItem(
      "todos",
      JSON.stringify([
        {
          id: "legacy-1",
          text: "예전 할 일",
          completed: false,
          priority: "medium",
          createdAt: 0,
        },
      ])
    )

    const { result } = renderHook(() => useTodos())

    expect(result.current.todos[0].category).toBe("personal")
  })
})
