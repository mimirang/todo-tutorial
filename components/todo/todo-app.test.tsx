import { beforeEach, describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import { TodoApp } from "@/components/todo/todo-app"

function getInput() {
  return screen.getByRole("textbox", { name: "새 할 일" })
}

describe("TodoApp", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it("1. 입력 필드에 텍스트를 입력하고 Enter를 누르면 목록에 추가된다", async () => {
    const user = userEvent.setup()
    render(<TodoApp />)

    await user.type(getInput(), "장보기{Enter}")

    expect(screen.getByText("장보기")).toBeInTheDocument()
  })

  it("2. 빈 입력 상태에서 Enter를 눌러도 Todo가 추가되지 않는다", async () => {
    const user = userEvent.setup()
    render(<TodoApp />)

    await user.click(getInput())
    await user.keyboard("{Enter}")

    expect(screen.queryAllByRole("listitem")).toHaveLength(0)
  })

  it("3. 체크박스를 클릭하면 완료 상태로 표시된다(취소선)", async () => {
    const user = userEvent.setup()
    render(<TodoApp />)

    await user.type(getInput(), "장보기{Enter}")
    const checkbox = screen.getByRole("checkbox", { name: '"장보기" 완료로 표시' })
    await user.click(checkbox)

    expect(screen.getByText("장보기")).toHaveClass("line-through")
    expect(
      screen.getByRole("checkbox", { name: "완료 취소" })
    ).toBeInTheDocument()
  })

  it("4. 삭제 버튼을 클릭하면 해당 항목이 제거된다", async () => {
    const user = userEvent.setup()
    render(<TodoApp />)

    await user.type(getInput(), "장보기{Enter}")
    expect(screen.getByText("장보기")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: '"장보기" 삭제' }))

    expect(screen.queryByText("장보기")).not.toBeInTheDocument()
    expect(screen.queryAllByRole("listitem")).toHaveLength(0)
  })

  it("5. 새로고침(리마운트) 후에도 목록이 유지된다", async () => {
    const user = userEvent.setup()
    const { unmount } = render(<TodoApp />)

    await user.type(getInput(), "장보기{Enter}")
    expect(screen.getByText("장보기")).toBeInTheDocument()

    // 페이지 새로고침을 시뮬레이션: 컴포넌트를 언마운트 후 다시 렌더링해도
    // localStorage에 저장된 상태로부터 동일한 목록이 복원되어야 한다.
    unmount()
    render(<TodoApp />)

    expect(await screen.findByText("장보기")).toBeInTheDocument()
  })
})
