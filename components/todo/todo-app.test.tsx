import { beforeEach, describe, expect, it } from "vitest"
import { fireEvent, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import { TodoApp } from "@/components/todo/todo-app"

function getInput() {
  return screen.getByRole("textbox", { name: "새 할 일" })
}

function filterGroup() {
  return screen.getByRole("group", { name: "필터" })
}

function categoryGroup() {
  return screen.getByRole("group", { name: "카테고리" })
}

function seedTodos(
  items: {
    text: string
    completed: boolean
    createdAt?: number
    dueDate?: string
    category?: string
  }[]
) {
  window.localStorage.setItem(
    "todos",
    JSON.stringify(
      items.map((item, i) => ({
        id: `seed-${i}`,
        priority: "medium",
        createdAt: i,
        category: "personal",
        ...item,
      }))
    )
  )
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

  it("6. 새 Todo 추가 시 기본 우선순위(보통)가 목록에 표시된다", async () => {
    const user = userEvent.setup()
    render(<TodoApp />)

    await user.type(getInput(), "장보기{Enter}")

    const item = screen.getByText("장보기").closest("li")
    expect(item).not.toBeNull()
    expect(within(item as HTMLElement).getByText("보통")).toBeInTheDocument()
  })

  it("7. 우선순위를 '높음'으로 선택해 추가하면 목록에 '높음'으로 표시된다", async () => {
    const user = userEvent.setup()
    render(<TodoApp />)

    await user.click(screen.getByRole("combobox", { name: "우선순위" }))
    await user.click(await screen.findByRole("option", { name: "높음" }))
    await user.type(getInput(), "중요한 회의{Enter}")

    const item = screen.getByText("중요한 회의").closest("li")
    expect(item).not.toBeNull()
    expect(within(item as HTMLElement).getByText("높음")).toBeInTheDocument()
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

describe("Todo 필터링", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it("필터 버튼(전체/진행중/완료)이 보이고 기본값 '전체'에서는 모든 항목이 표시된다", () => {
    seedTodos([
      { text: "활성1", completed: false },
      { text: "활성2", completed: false },
      { text: "활성3", completed: false },
      { text: "완료1", completed: true },
      { text: "완료2", completed: true },
    ])
    render(<TodoApp />)

    expect(
      within(filterGroup()).getByRole("button", { name: "전체" })
    ).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "진행중" })).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "완료" })).toBeInTheDocument()
    expect(screen.getAllByRole("listitem")).toHaveLength(5)
  })

  it("'진행중' 필터 선택 시 미완료 항목만 표시된다", async () => {
    const user = userEvent.setup()
    seedTodos([
      { text: "활성1", completed: false },
      { text: "활성2", completed: false },
      { text: "활성3", completed: false },
      { text: "완료1", completed: true },
      { text: "완료2", completed: true },
    ])
    render(<TodoApp />)

    await user.click(screen.getByRole("button", { name: "진행중" }))

    expect(screen.getAllByRole("listitem")).toHaveLength(3)
    expect(screen.getByText("활성1")).toBeInTheDocument()
    expect(screen.getByText("활성2")).toBeInTheDocument()
    expect(screen.getByText("활성3")).toBeInTheDocument()
    expect(screen.queryByText("완료1")).not.toBeInTheDocument()
    expect(screen.queryByText("완료2")).not.toBeInTheDocument()
  })

  it("'완료' 필터 선택 시 완료 항목만 표시된다", async () => {
    const user = userEvent.setup()
    seedTodos([
      { text: "활성1", completed: false },
      { text: "활성2", completed: false },
      { text: "활성3", completed: false },
      { text: "완료1", completed: true },
      { text: "완료2", completed: true },
    ])
    render(<TodoApp />)

    await user.click(screen.getByRole("button", { name: "완료" }))

    expect(screen.getAllByRole("listitem")).toHaveLength(2)
    expect(screen.getByText("완료1")).toBeInTheDocument()
    expect(screen.getByText("완료2")).toBeInTheDocument()
    expect(screen.queryByText("활성1")).not.toBeInTheDocument()
    expect(screen.queryByText("활성2")).not.toBeInTheDocument()
    expect(screen.queryByText("활성3")).not.toBeInTheDocument()
  })

  it("Todo가 0개일 때 '진행중' 필터를 선택하면 빈 목록 메시지가 표시된다", async () => {
    const user = userEvent.setup()
    render(<TodoApp />)

    await user.click(screen.getByRole("button", { name: "진행중" }))

    expect(screen.getByText("할 일이 없습니다. 위에서 새 할 일을 추가해보세요.")).toBeInTheDocument()
    expect(screen.queryAllByRole("listitem")).toHaveLength(0)
  })

  it("'완료' 필터 선택 중 항목을 미완료로 변경하면 목록에서 사라진다", async () => {
    const user = userEvent.setup()
    seedTodos([
      { text: "완료된 할 일", completed: true },
      { text: "활성 할 일", completed: false },
    ])
    render(<TodoApp />)

    await user.click(screen.getByRole("button", { name: "완료" }))
    expect(screen.getByText("완료된 할 일")).toBeInTheDocument()

    const item = screen.getByText("완료된 할 일").closest("li")
    expect(item).not.toBeNull()
    await user.click(within(item as HTMLElement).getByRole("checkbox"))

    expect(screen.queryByText("완료된 할 일")).not.toBeInTheDocument()
    expect(screen.queryAllByRole("listitem")).toHaveLength(0)
  })

  it("현재 선택된 필터 버튼이 시각적으로 구분된다(aria-pressed)", async () => {
    const user = userEvent.setup()
    render(<TodoApp />)

    const allButton = within(filterGroup()).getByRole("button", {
      name: "전체",
    })
    const activeButton = screen.getByRole("button", { name: "진행중" })
    const completedButton = screen.getByRole("button", { name: "완료" })

    expect(allButton).toHaveAttribute("aria-pressed", "true")
    expect(activeButton).toHaveAttribute("aria-pressed", "false")
    expect(completedButton).toHaveAttribute("aria-pressed", "false")

    await user.click(activeButton)

    expect(allButton).toHaveAttribute("aria-pressed", "false")
    expect(activeButton).toHaveAttribute("aria-pressed", "true")
    expect(completedButton).toHaveAttribute("aria-pressed", "false")
  })
})

describe("Todo 마감일", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it("마감일 없이 추가하면 정상 추가되고 마감일이 표시되지 않는다", async () => {
    const user = userEvent.setup()
    render(<TodoApp />)

    await user.type(getInput(), "마감일 없는 할 일{Enter}")

    const item = screen.getByText("마감일 없는 할 일").closest("li")
    expect(item).not.toBeNull()
    expect(
      within(item as HTMLElement).queryByText(/\d{4}-\d{2}-\d{2}/)
    ).not.toBeInTheDocument()
  })

  it("마감일을 지정해 추가하면 목록에 마감일이 표시된다", async () => {
    const user = userEvent.setup()
    render(<TodoApp />)

    fireEvent.change(screen.getByLabelText("마감일"), {
      target: { value: "2026-08-01" },
    })
    await user.type(getInput(), "마감일 있는 할 일{Enter}")

    const item = screen.getByText("마감일 있는 할 일").closest("li")
    expect(item).not.toBeNull()
    expect(within(item as HTMLElement).getByText("2026-08-01")).toBeInTheDocument()
  })
})

describe("Todo 정렬", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it("5개 항목에서 '이름순' 선택 시 가나다순으로 정렬된다", async () => {
    const user = userEvent.setup()
    seedTodos([
      { text: "다람쥐", completed: false, createdAt: 1 },
      { text: "가나다", completed: false, createdAt: 2 },
      { text: "마늘", completed: false, createdAt: 3 },
      { text: "나비", completed: false, createdAt: 4 },
      { text: "바나나", completed: false, createdAt: 5 },
    ])
    render(<TodoApp />)

    await user.click(screen.getByRole("combobox", { name: "정렬" }))
    await user.click(await screen.findByRole("option", { name: "이름순" }))

    const items = screen.getAllByRole("listitem")
    expect(items.map((item) => item.textContent)).toEqual([
      expect.stringContaining("가나다"),
      expect.stringContaining("나비"),
      expect.stringContaining("다람쥐"),
      expect.stringContaining("마늘"),
      expect.stringContaining("바나나"),
    ])
  })

  it("5개 항목에서 '생성일순' 선택 시 최신 생성 항목부터 표시된다", async () => {
    const user = userEvent.setup()
    seedTodos([
      { text: "첫번째", completed: false, createdAt: 1 },
      { text: "두번째", completed: false, createdAt: 2 },
      { text: "세번째", completed: false, createdAt: 3 },
      { text: "네번째", completed: false, createdAt: 4 },
      { text: "다섯번째", completed: false, createdAt: 5 },
    ])
    render(<TodoApp />)

    await user.click(screen.getByRole("combobox", { name: "정렬" }))
    await user.click(await screen.findByRole("option", { name: "생성일순" }))

    const items = screen.getAllByRole("listitem")
    expect(items.map((item) => item.textContent)).toEqual([
      expect.stringContaining("다섯번째"),
      expect.stringContaining("네번째"),
      expect.stringContaining("세번째"),
      expect.stringContaining("두번째"),
      expect.stringContaining("첫번째"),
    ])
  })
})

describe("Todo 마감일순 정렬", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it("'마감일순' 선택 시 마감일이 가까운 항목부터 표시되고 없는 항목은 맨 뒤에 온다", async () => {
    const user = userEvent.setup()
    seedTodos([
      { text: "마감없음1", completed: false, createdAt: 1 },
      { text: "마감8월10일", completed: false, createdAt: 2, dueDate: "2026-08-10" },
      { text: "마감없음2", completed: false, createdAt: 3 },
      { text: "마감8월1일", completed: false, createdAt: 4, dueDate: "2026-08-01" },
      { text: "마감8월5일", completed: false, createdAt: 5, dueDate: "2026-08-05" },
    ])
    render(<TodoApp />)

    await user.click(screen.getByRole("combobox", { name: "정렬" }))
    await user.click(await screen.findByRole("option", { name: "마감일순" }))

    const texts = screen.getAllByRole("listitem").map((item) => item.textContent)
    expect(texts[0]).toEqual(expect.stringContaining("마감8월1일"))
    expect(texts[1]).toEqual(expect.stringContaining("마감8월5일"))
    expect(texts[2]).toEqual(expect.stringContaining("마감8월10일"))
    expect(texts[3]).toEqual(expect.stringContaining("마감없음"))
    expect(texts[4]).toEqual(expect.stringContaining("마감없음"))
  })
})

describe("Todo 검색", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it("'회의' 검색 시 '회의'를 포함한 항목만 표시된다", async () => {
    const user = userEvent.setup()
    seedTodos([
      { text: "회의 준비", completed: false },
      { text: "장보기", completed: false },
      { text: "팀 회의록 작성", completed: false },
    ])
    render(<TodoApp />)

    await user.type(screen.getByRole("textbox", { name: "검색" }), "회의")

    expect(screen.getByText("회의 준비")).toBeInTheDocument()
    expect(screen.getByText("팀 회의록 작성")).toBeInTheDocument()
    expect(screen.queryByText("장보기")).not.toBeInTheDocument()
  })

  it("검색어를 지우면 전체 목록이 복원된다", async () => {
    const user = userEvent.setup()
    seedTodos([
      { text: "회의 준비", completed: false },
      { text: "장보기", completed: false },
    ])
    render(<TodoApp />)

    const searchInput = screen.getByRole("textbox", { name: "검색" })
    await user.type(searchInput, "회의")
    expect(screen.queryByText("장보기")).not.toBeInTheDocument()

    await user.clear(searchInput)

    expect(screen.getByText("회의 준비")).toBeInTheDocument()
    expect(screen.getByText("장보기")).toBeInTheDocument()
  })
})

describe("Todo 카테고리 태그", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it("'업무' 태그를 지정해 추가하면 목록에 '업무'로 표시된다", async () => {
    const user = userEvent.setup()
    render(<TodoApp />)

    await user.click(screen.getByRole("combobox", { name: "카테고리" }))
    await user.click(await screen.findByRole("option", { name: "업무" }))
    await user.type(getInput(), "보고서 작성{Enter}")

    const item = screen.getByText("보고서 작성").closest("li")
    expect(item).not.toBeNull()
    expect(within(item as HTMLElement).getByText("업무")).toBeInTheDocument()
  })

  it("카테고리를 지정하지 않으면 기본값 '개인'으로 표시된다", async () => {
    const user = userEvent.setup()
    render(<TodoApp />)

    await user.type(getInput(), "휴식{Enter}")

    const item = screen.getByText("휴식").closest("li")
    expect(item).not.toBeNull()
    expect(within(item as HTMLElement).getByText("개인")).toBeInTheDocument()
  })
})

describe("Todo 카테고리 필터", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it("카테고리 필터 버튼(전체/업무/개인/쇼핑)이 보인다", () => {
    render(<TodoApp />)

    const group = categoryGroup()
    expect(
      within(group).getByRole("button", { name: "전체" })
    ).toBeInTheDocument()
    expect(
      within(group).getByRole("button", { name: "업무" })
    ).toBeInTheDocument()
    expect(
      within(group).getByRole("button", { name: "개인" })
    ).toBeInTheDocument()
    expect(
      within(group).getByRole("button", { name: "쇼핑" })
    ).toBeInTheDocument()
  })

  it("'업무' 필터 선택 시 업무 태그 항목만 표시된다", async () => {
    const user = userEvent.setup()
    seedTodos([
      { text: "보고서", completed: false, category: "work" },
      { text: "장보기", completed: false, category: "shopping" },
      { text: "회의준비", completed: false, category: "work" },
      { text: "운동", completed: false, category: "personal" },
    ])
    render(<TodoApp />)

    await user.click(
      within(categoryGroup()).getByRole("button", { name: "업무" })
    )

    expect(screen.getAllByRole("listitem")).toHaveLength(2)
    expect(screen.getByText("보고서")).toBeInTheDocument()
    expect(screen.getByText("회의준비")).toBeInTheDocument()
    expect(screen.queryByText("장보기")).not.toBeInTheDocument()
    expect(screen.queryByText("운동")).not.toBeInTheDocument()
  })

  it("'전체' 선택 시 카테고리 필터가 해제되어 전체 목록이 표시된다", async () => {
    const user = userEvent.setup()
    seedTodos([
      { text: "보고서", completed: false, category: "work" },
      { text: "장보기", completed: false, category: "shopping" },
    ])
    render(<TodoApp />)

    await user.click(
      within(categoryGroup()).getByRole("button", { name: "업무" })
    )
    expect(screen.queryByText("장보기")).not.toBeInTheDocument()

    await user.click(
      within(categoryGroup()).getByRole("button", { name: "전체" })
    )

    expect(screen.getByText("보고서")).toBeInTheDocument()
    expect(screen.getByText("장보기")).toBeInTheDocument()
  })
})
