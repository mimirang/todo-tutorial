"use client"

import * as React from "react"
import { Trash2 } from "lucide-react"

import { cn } from "@/lib/utils"
import type { Category, Priority, Todo } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { TextAnimate } from "@/components/ui/text-animate"

const PRIORITY_LABEL: Record<Priority, string> = {
  high: "높음",
  medium: "보통",
  low: "낮음",
}

const PRIORITY_BADGE_CLASS: Record<Priority, string> = {
  high: "bg-destructive/15 text-destructive",
  medium: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  low: "bg-muted text-muted-foreground",
}

const CATEGORY_LABEL: Record<Category, string> = {
  work: "업무",
  personal: "개인",
  shopping: "쇼핑",
}

const CATEGORY_BADGE_CLASS: Record<Category, string> = {
  work: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  personal: "bg-violet-500/15 text-violet-600 dark:text-violet-400",
  shopping: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
}

type TodoItemProps = {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, text: string) => void
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = React.useState(false)
  const [draft, setDraft] = React.useState(todo.text)

  function startEditing() {
    setDraft(todo.text)
    setIsEditing(true)
  }

  function commitEdit() {
    onEdit(todo.id, draft)
    setIsEditing(false)
  }

  function cancelEdit() {
    setDraft(todo.text)
    setIsEditing(false)
  }

  return (
    <li className="group flex items-center gap-3 border-b border-border py-2 last:border-b-0">
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
        aria-label={
          todo.completed ? "완료 취소" : `"${todo.text}" 완료로 표시`
        }
      />

      <span
        className={cn(
          "shrink-0 rounded-full px-2 py-0.5 text-xs font-medium",
          PRIORITY_BADGE_CLASS[todo.priority]
        )}
      >
        {PRIORITY_LABEL[todo.priority]}
      </span>

      <span
        className={cn(
          "shrink-0 rounded-full px-2 py-0.5 text-xs font-medium",
          CATEGORY_BADGE_CLASS[todo.category]
        )}
      >
        {CATEGORY_LABEL[todo.category]}
      </span>

      {isEditing ? (
        <Input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={(e) => {
            if (e.key === "Enter") commitEdit()
            if (e.key === "Escape") cancelEdit()
          }}
          className="flex-1"
        />
      ) : (
        <span
          onDoubleClick={startEditing}
          className="flex-1 cursor-text truncate text-sm"
        >
          <TextAnimate
            key={todo.text}
            as="span"
            by="text"
            animation="blurIn"
            duration={0.25}
            startOnView={false}
            accessible={false}
            className="whitespace-nowrap"
            segmentClassName={cn(
              todo.completed && "text-muted-foreground line-through"
            )}
          >
            {todo.text}
          </TextAnimate>
        </span>
      )}

      {todo.dueDate && (
        <span className="shrink-0 text-xs text-muted-foreground">
          {todo.dueDate}
        </span>
      )}

      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={`"${todo.text}" 삭제`}
        onClick={() => onDelete(todo.id)}
      >
        <Trash2 />
      </Button>
    </li>
  )
}
