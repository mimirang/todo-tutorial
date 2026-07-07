import { describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import { TodoInput } from "@/components/todo/todo-input"

describe("TodoInput", () => {
  it("Enter를 누르면 입력한 텍스트로 onAdd를 호출하고 입력창을 비운다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)

    const input = screen.getByRole("textbox", { name: "새 할 일" })
    await user.type(input, "새로운 할 일{Enter}")

    expect(onAdd).toHaveBeenCalledWith("새로운 할 일")
    expect(input).toHaveValue("")
  })

  it("빈 입력으로 Enter를 눌러도 onAdd가 빈 문자열로 호출된다", async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoInput onAdd={onAdd} />)

    const input = screen.getByRole("textbox", { name: "새 할 일" })
    await user.type(input, "{Enter}")

    expect(onAdd).toHaveBeenCalledWith("")
  })
})
