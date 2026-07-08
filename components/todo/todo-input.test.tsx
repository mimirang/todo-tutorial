import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import { TodoInput } from "@/components/todo/todo-input"

describe("TodoInput", () => {
  it("Enter를 누르면 입력한 텍스트와 기본 우선순위(보통)로 onAdd를 호출하고 입력창을 비운다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)

    const input = screen.getByRole("textbox", { name: "새 할 일" })
    await user.type(input, "새로운 할 일{Enter}")

    expect(onAdd).toHaveBeenCalledWith(
      "새로운 할 일",
      "medium",
      undefined,
      "personal"
    )
    expect(input).toHaveValue("")
  })

  it("빈 입력으로 Enter를 눌러도 onAdd가 빈 문자열로 호출된다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)

    const input = screen.getByRole("textbox", { name: "새 할 일" })
    await user.type(input, "{Enter}")

    expect(onAdd).toHaveBeenCalledWith("", "medium", undefined, "personal")
  })

  it("우선순위를 '높음'으로 선택하면 해당 우선순위로 onAdd가 호출된다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)

    await user.click(screen.getByRole("combobox", { name: "우선순위" }))
    await user.click(await screen.findByRole("option", { name: "높음" }))

    const input = screen.getByRole("textbox", { name: "새 할 일" })
    await user.type(input, "중요한 할 일{Enter}")

    expect(onAdd).toHaveBeenCalledWith(
      "중요한 할 일",
      "high",
      undefined,
      "personal"
    )
  })

  it("우선순위를 '낮음'으로 선택하면 해당 우선순위로 onAdd가 호출된다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)

    await user.click(screen.getByRole("combobox", { name: "우선순위" }))
    await user.click(await screen.findByRole("option", { name: "낮음" }))

    const input = screen.getByRole("textbox", { name: "새 할 일" })
    await user.type(input, "여유로운 할 일{Enter}")

    expect(onAdd).toHaveBeenCalledWith(
      "여유로운 할 일",
      "low",
      undefined,
      "personal"
    )
  })

  it("마감일을 입력하면 onAdd에 마감일이 함께 전달된다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)

    fireEvent.change(screen.getByLabelText("마감일"), {
      target: { value: "2026-08-01" },
    })
    const input = screen.getByRole("textbox", { name: "새 할 일" })
    await user.type(input, "마감일 있는 할 일{Enter}")

    expect(onAdd).toHaveBeenCalledWith(
      "마감일 있는 할 일",
      "medium",
      "2026-08-01",
      "personal"
    )
  })

  it("마감일을 입력하지 않으면 onAdd에 undefined가 전달된다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)

    const input = screen.getByRole("textbox", { name: "새 할 일" })
    await user.type(input, "마감일 없는 할 일{Enter}")

    expect(onAdd).toHaveBeenCalledWith(
      "마감일 없는 할 일",
      "medium",
      undefined,
      "personal"
    )
  })

  it("카테고리를 '업무'로 선택하면 해당 카테고리로 onAdd가 호출된다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)

    await user.click(screen.getByRole("combobox", { name: "카테고리" }))
    await user.click(await screen.findByRole("option", { name: "업무" }))

    const input = screen.getByRole("textbox", { name: "새 할 일" })
    await user.type(input, "보고서 작성{Enter}")

    expect(onAdd).toHaveBeenCalledWith(
      "보고서 작성",
      "medium",
      undefined,
      "work"
    )
  })

  it("카테고리를 지정하지 않으면 기본값 '개인'으로 onAdd가 호출된다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)

    const input = screen.getByRole("textbox", { name: "새 할 일" })
    await user.type(input, "휴식{Enter}")

    expect(onAdd).toHaveBeenCalledWith("휴식", "medium", undefined, "personal")
  })
})
