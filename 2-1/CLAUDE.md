# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 개요

바닐라 HTML/CSS/JS로 만드는 할 일 목록 퍼블리싱 실습 프로젝트다. 문서, 주석, UI 문구는 한국어로 쓴다.

빌드, 패키지 매니저, 린트, 테스트가 없다. `index.html`을 브라우저로 열어 확인한다. 외부 의존성은 Google Fonts(Noto Sans KR)뿐이다.

`D:\publishing-lab`이 git 루트이고, 이 폴더(`2-1`)는 `1-3`, `1-4` 같은 차시 폴더 중 하나다.

## 파일의 역할

- `index.html`, `css/style.css`, `js/main.js`: 현재 작업 대상
- `todo.png`: 목표 시안 (데스크톱 화면)
- `v1/index.html`: "HTML 한 파일로"라고만 요청한 결과물로, 비교용 예시다. `div` 남용, 고정 너비, `innerHTML` 문자열 조립 등이 들어 있으므로 참고하거나 고치지 않는다.
- `메모.md`: `v1`과 현재 버전의 차이, 요청문 5요소(대상, 구조, 규칙, 범위, 확인 방법)

## 구조

`index.html`에는 제목, 입력 폼, 빈 `ul.todo__list`만 있고 항목은 `js/main.js`가 만든다.

- 상태는 `todos` 배열(`{ id, text, done }`), `nextId`, `filter`(`'all' | 'active' | 'done'`)이며 저장하지 않는다.
- 필터 버튼은 `.todo__filter`에 클릭을 위임하고, 선택 상태는 `aria-pressed`로 표시한다. `render()`는 `getVisibleTodos()`의 결과만 그린다.
- 상태를 바꾼 뒤 `render()`로 목록 전체를 다시 그린다. 항목은 `createElement`와 `textContent`로 만든다.
- 항목 이벤트는 `.todo__list`에 위임하고, `li`의 `data-id`로 대상을 찾는다.
- 다시 그리면 포커스가 사라지므로, 조작한 요소(`#todo-{id}`)에 포커스를 되돌린다. 필터 때문에 항목이 사라졌으면 선택된 필터 버튼으로 옮긴다.

`css/style.css`에는 아직 마크업에서 쓰지 않는 `.todo__empty`, `.todo__empty-desc`, `.blind`가 미리 정의되어 있다. 해당 기능을 추가할 때 이 클래스를 먼저 사용한다. 시안의 "완료 항목 숨기기" 토글, 삭제 버튼, 남은 할 일 개수는 아직 구현되지 않았다. 필터 버튼은 제목 아래(입력 폼 위)에 있어 시안의 위치(입력 폼 아래)와 다르다.

## 마크업·스타일 규칙

- 시맨틱 태그를 쓴다. 동작 요소는 `button`, 입력 요소에는 `label`을 연결한다. 폼은 `submit` 이벤트로 처리해 Enter 키가 동작하게 한다.
- 클래스명은 BEM(`todo__item--done`). 공용 버튼은 `.btn`에 `.btn--primary` 같은 변형을 붙인다.
- 모바일 우선으로 작성하고 `@media (min-width: 768px)`에서 확장한다. 너비는 고정하지 않고 `max-width`만 지정한다.
- 색: `#c2410c`(주 버튼, 포커스 링), `#f15a2b`(제목, 체크박스), `#1f1f1f`(본문), `#6b6b6b`(보조 텍스트), `#e0e0e0`(테두리)
- 버튼은 button 태그, 페이지도 이동은 a 태그
- 디자인을 참조하여 최대한 일치 시킨다.
