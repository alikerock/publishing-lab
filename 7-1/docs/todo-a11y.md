# TodoList 접근성 개선 전후 비교표

> 5-4에서 기존 강의의 TodoList(todo/ 폴더)를 점검하고 고친 결과입니다. 내레이터(Ctrl+Win+Enter)로 들은 내용입니다.

## Claude Code가 찾은 문제

| 문제 | 위치 | 고친 방법 |
|---|---|---|
| 입력창에 이름이 없음 (placeholder만) | input.inp | `label for="todo-input"` 연결 |
| 추가 버튼이 div | div.add | `button type="submit"`, form으로 감싸 Enter로도 추가 |
| 오류가 빨간 테두리로만 표시 | addTodo() | 오류 문장 `#todo-error`를 `aria-describedby`로 연결, `aria-invalid` |
| 추가·삭제해도 알림 없음 | draw() | `aria-live="polite"` 영역 `#todo-status`에 결과 문장 |
| 완료 상태가 색과 줄긋기뿐 | span.check | 진짜 `input type="checkbox"` + `label` |
| 삭제 버튼 이름이 "X" | span.del | `button`, `aria-label="장보기 삭제"` |
| 필터가 span (키보드로 못 씀) | .tabs span | `button`, 선택 상태는 `aria-pressed` |
| 고정 너비 500px | .wrap | 최대 폭 35rem, 모바일 우선 |

## 스크린리더로 들어 보면

| 상황 | 개선 전 | 개선 후 |
|---|---|---|
| 입력창 이동 | "편집, 입력" | "할 일, 편집, 입력" |
| 빈 칸으로 추가 | 아무 말 없음 (테두리만 빨개짐) | "할 일을 입력해 주세요" |
| 항목 추가 | 아무 말 없음 | "장보기 항목을 추가했습니다" |
| 완료 표시 | (선택할 수 없음) | "장보기, 확인란, 선택됨" |
| 삭제 버튼 | (Tab으로 갈 수 없음) | "장보기 삭제, 버튼" |
| 필터 | (Tab으로 갈 수 없음) | "완료, 전환 버튼, 누름" |

## 검사 결과

- 자동 접근성 검사(axe): 개선 전 4건 → 개선 후 0건
- Figma 「04 TodoList」 시안의 기본·입력 오류·빈 목록 세 상태를 모두 구현
