# TodoList 퍼블리싱

## 프로젝트

- 정적 HTML/CSS/JS, 빌드 도구 없음
- 폴더 구조는 아래 "폴더 구조"를 따름

## 확인 방법

- VS Code Live Server로 브라우저 확인

## 마크업 규칙

- 영역: header, nav, main, footer 사용
- 제목: 페이지당 h1 1개, 단계 건너뛰지 않기
- 목록 형태는 ul/ol + li
- 클릭 요소는 a(이동) 또는 button(동작)
- 의미 있는 이미지는 alt에 내용,
  장식 이미지는 alt=""
- 입력 요소는 label과 for/id로 연결
- 인라인 style 속성 금지

## CSS 규칙

- 클래스는 BEM (block\_\_element--modifier)
- 색·간격·글꼴은 css/tokens.css의 변수만
- 글꼴 크기는 rem, 높이는 고정하지 않기
- 모바일 우선, min-width 미디어쿼리
- 기준점: 768px, 1280px
- !important, ID 선택자 금지

## 폴더 구조

```
index.html
css/
  tokens.css   디자인 변수
  base.css     리셋, 기본 요소
  style.css    컴포넌트
js/main.js
images/        소문자-하이픈.png
```

새 파일을 만들기 전에 이 구조를 확인할 것

## 접근성 기준

- 색 대비: 본문 4.5:1 이상, 큰 글자(24px 이상 또는 18.66px 굵게) 3:1 이상 (WCAG AA)
- 키보드: Tab으로 모든 기능을 쓸 수 있어야 하고, 포커스 표시(outline)를 없애지 않기
- 건너뛰기 링크: 여러 영역이 있는 페이지는 "본문 바로가기"를 첫 요소로
- aria는 필요할 때만: HTML 기본 요소로 되면 aria를 쓰지 않기

## 완료 조건

작업이 끝났다고 말하기 전에:

1. HTML 유효성 검사 통과
2. 자동 접근성 검사 위반 0건
3. 360 / 768 / 1280px에서 화면 확인
4. Tab 키로 새 기능을 조작해 봄
5. 확인한 결과를 요약해 보고
