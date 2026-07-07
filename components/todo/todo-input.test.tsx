import { describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import { TodoInput } from "@/components/todo/todo-input"

describe("TodoInput", () => {
  it("Enter를 누르면 입력한 텍스트와 기본 우선순위(보통)로 onAdd를 호출하고 입력창을 비운다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)

    const input = screen.getByRole("textbox", { name: "새 할 일" })
    await user.type(input, "새로운 할 일{Enter}")

    expect(onAdd).toHaveBeenCalledWith("새로운 할 일", "medium")
    expect(input).toHaveValue("")
  })

  it("빈 입력으로 Enter를 눌러도 onAdd가 빈 문자열로 호출된다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)

    const input = screen.getByRole("textbox", { name: "새 할 일" })
    await user.type(input, "{Enter}")

    expect(onAdd).toHaveBeenCalledWith("", "medium")
  })

  it("우선순위를 '높음'으로 선택하면 해당 우선순위로 onAdd가 호출된다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)

    await user.click(screen.getByRole("combobox", { name: "우선순위" }))
    await user.click(await screen.findByRole("option", { name: "높음" }))

    const input = screen.getByRole("textbox", { name: "새 할 일" })
    await user.type(input, "중요한 할 일{Enter}")

    expect(onAdd).toHaveBeenCalledWith("중요한 할 일", "high")
  })

  it("우선순위를 '낮음'으로 선택하면 해당 우선순위로 onAdd가 호출된다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)

    await user.click(screen.getByRole("combobox", { name: "우선순위" }))
    await user.click(await screen.findByRole("option", { name: "낮음" }))

    const input = screen.getByRole("textbox", { name: "새 할 일" })
    await user.type(input, "여유로운 할 일{Enter}")

    expect(onAdd).toHaveBeenCalledWith("여유로운 할 일", "low")
  })
})
