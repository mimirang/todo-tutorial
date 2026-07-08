"use client"

import * as React from "react"

import type { Category, Priority, Todo } from "@/lib/types"

const STORAGE_KEY = "todos"

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback)
  return () => window.removeEventListener("storage", callback)
}

function getSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY)
}

function getServerSnapshot() {
  return null
}

function parseTodos(raw: string | null): Todo[] {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    // 우선순위·생성일·카테고리 도입 이전에 저장된 항목을 위한 기본값 보정
    return (parsed as Todo[]).map((todo) => ({
      ...todo,
      priority: todo.priority ?? "medium",
      createdAt: typeof todo.createdAt === "number" ? todo.createdAt : 0,
      category: todo.category ?? "personal",
    }))
  } catch {
    return []
  }
}

export function useTodos() {
  // localStorage를 외부 스토어로 구독. 서버/최초 렌더에서는 빈 목록을 반환해
  // 하이드레이션 불일치 없이, 클라이언트에서 동기적으로 실제 값과 동기화된다.
  const raw = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )
  const todos = React.useMemo(() => parseTodos(raw), [raw])

  const persist = React.useCallback((next: Todo[]) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    // 같은 탭에서의 변경은 storage 이벤트를 발생시키지 않으므로 수동으로 알린다.
    window.dispatchEvent(new StorageEvent("storage"))
  }, [])

  const addTodo = React.useCallback(
    (
      text: string,
      priority: Priority,
      dueDate?: string,
      category: Category = "personal"
    ) => {
      const trimmed = text.trim()
      if (!trimmed) return
      const newTodo: Todo = {
        id: crypto.randomUUID(),
        text: trimmed,
        completed: false,
        priority,
        dueDate,
        createdAt: Date.now(),
        category,
      }
      persist([newTodo, ...parseTodos(getSnapshot())])
    },
    [persist]
  )

  const toggleTodo = React.useCallback(
    (id: string) => {
      const current = parseTodos(getSnapshot())
      persist(
        current.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      )
    },
    [persist]
  )

  const deleteTodo = React.useCallback(
    (id: string) => {
      persist(parseTodos(getSnapshot()).filter((todo) => todo.id !== id))
    },
    [persist]
  )

  const editTodo = React.useCallback(
    (id: string, text: string) => {
      const trimmed = text.trim()
      const current = parseTodos(getSnapshot())
      if (!trimmed) {
        persist(current.filter((todo) => todo.id !== id))
        return
      }
      persist(
        current.map((todo) =>
          todo.id === id ? { ...todo, text: trimmed } : todo
        )
      )
    },
    [persist]
  )

  return { todos, addTodo, toggleTodo, deleteTodo, editTodo }
}
