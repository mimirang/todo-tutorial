---
name: commit
description: Conventional Commits 형식(feat/fix/refactor/test/docs/chore)으로 git 변경사항을 커밋합니다. 사용자가 "커밋해줘", "변경사항 정리해줘", "커밋 메시지 작성해줘"라고 요청하거나 코드 수정을 마친 뒤 커밋을 원하는 것으로 보일 때 반드시 이 Skill을 사용하세요. 단, 사용자가 git 명령어 자체에 대한 설명이나 사용법을 물어보는 경우에는 사용하지 않습니다.
---

# Commit Skill

git 변경사항을 분석해 Conventional Commits 형식의 메시지로 커밋합니다. 커밋 메시지는 나중에 변경 이력을 훑어보는 사람(팀원, 미래의 자신, 릴리스 노트 생성기)이 "무엇이 왜 바뀌었는지"를 diff를 열지 않고도 파악할 수 있어야 합니다. 그래서 형식을 맞추는 것보다 변경 의도를 정확히 요약하는 것이 더 중요합니다.

## 절차

1. `git status`와 `git diff --staged`로 이미 스테이징된 변경이 있는지 확인합니다.
2. 스테이징된 변경이 없다면 `git diff`와 `git status`로 수정된 파일과 untracked 파일을 확인하고, 이번 커밋과 관련된 파일을 `git add`로 스테이징합니다.
   - 관련 없는 변경(다른 작업 중이던 파일 등)이 섞여 있다면 스테이징에서 제외하고 사용자에게 알려주세요.
3. 스테이징된 diff 전체를 읽고 실제로 어떤 목적의 변경인지 파악한 뒤, 아래 규칙에 따라 메시지를 작성해 커밋합니다.
4. 커밋 후 결과를 간단히 알려줍니다.

## 커밋 메시지 규칙

- 형식: `<type>(<scope>): <description>`
- **type**: 변경의 성격을 나타냅니다.
  - `feat`: 새 기능 추가
  - `fix`: 버그 수정
  - `refactor`: 동작 변화 없는 코드 구조 개선
  - `test`: 테스트 추가/수정
  - `docs`: 문서 변경
  - `chore`: 빌드/설정/도구 등 그 외 잡무
- **scope**: 변경이 집중된 모듈이나 컴포넌트 이름 (예: `todo`, `todo-item`, `auth`). 여러 모듈에 걸친 광범위한 변경이면 생략해도 됩니다.
- **description**: 영어, 소문자로 시작, 현재형 동사(add, fix, remove 등), 50자 이내. "무엇을 했는지"를 명확히 쓰고, diff를 보지 않고는 알 수 없는 이유가 있다면 본문(커밋 메시지 두 번째 줄 이후)에 짧게 덧붙입니다.

## 예시

- `feat(todo): add filter tabs for completion status`
- `fix(todo-item): resolve checkbox toggle not persisting`
- `refactor(api): extract shared fetch error handling`
- `chore(claude): move commit command to skill`

## 여러 목적이 섞인 변경일 때

스테이징된 변경이 서로 무관한 여러 목적(예: 버그 수정 + 새 기능)을 포함한다면, 하나의 커밋 메시지에 욱여넣지 말고 사용자에게 나눠서 커밋할지 물어보세요. 억지로 하나의 type/description으로 뭉뚱그리면 이력이 흐려집니다.
