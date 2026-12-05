# TodoList 퍼블리싱

## 프로젝트

- 정적 HTML/CSS/JS, 빌드 도구 없음
- index.html, css/style.css, js/main.js

## 확인 방법

- VS Code Live Server로 브라우저 확인

## 기본 규칙

- 버튼은 button 태그
- 클래스는 BEM (block\_\_element--modifier)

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
