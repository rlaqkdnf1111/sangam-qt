---
version: alpha
name: ammi-qt-design-system
brand: 암미Q.T (상암교회)
theme: light-warm-editorial
tokens:
  colors:
    canvas: "#FAF8F4"
    surface: "#FFFFFF"
    surface-soft: "#F4EFE6"
    border: "#E8E1D5"
    border-strong: "#D8CEBD"
    text-primary: "#1F2421"
    text-secondary: "#515A54"
    text-muted: "#7C847E"
    brand-primary: "#2F4F42"
    brand-hover: "#243F34"
    brand-soft: "#EBF2EE"
    accent-gold: "#C59B47"
    accent-gold-ink: "#6B572E"
    accent-soft: "#FAF2DF"
  typography:
    font-sans: "Pretendard, Noto Sans KR, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    font-serif: "Noto Serif KR, Batang, Georgia, serif"
    reading-default: "17.5px"
    reading-line-height: "1.96"
  layout:
    max-width: "780px"
    mobile-breakpoint: "560px"
---

# DESIGN.md: 암미Q.T (상암교회)

## 1. Visual Theme and Atmosphere

암미Q.T는 매일 성경 본문을 차분하게 읽고 기록하는 상암교회 묵상 웹앱을 위한 따뜻한 편집형(Warm Editorial Devotional) 디자인 시스템이다. 차가운 순백 배경 대신 한지 결을 닮은 아이보리 캔버스(`#FAF8F4`) 위에 짙은 숲녹색(`#2F4F42`)과 차분한 앤티크 골드(`#C59B47`)를 절제해 사용한다. 정보 밀도는 낮고 호흡은 넉넉하게 유지하며, 한 화면에 여러 중첩 박스를 쌓지 않고 단일 본문 시트 중심으로 시선을 모은다.

## 2. Color Palette and Roles

### 기본 표면과 브랜드 토큰

| Semantic Name | Hex Value | Functional Role |
| :--- | :--- | :--- |
| `--bg` | `#FAF8F4` | 앱 전역 기본 배경 캔버스 |
| `--surface` | `#FFFFFF` | 카드, 묵상 시트, 입력창 기본 배경 |
| `--surface-soft` | `#F4EFE6` | 보조 영역, 비활성 탭, 접힌 목록 배경 |
| `--border` | `#E8E1D5` | 카드 및 섹션 구분선 |
| `--border-strong` | `#D8CEBD` | 버튼 외곽선, 입력창 기본 테두리 |
| `--text` | `#1F2421` | 본문 및 제목 기본 잉크 (배경 대비 14.8:1) |
| `--text-secondary` | `#515A54` | 부제, 메타 정보, 보조 설명 (배경 대비 6.8:1) |
| `--text-muted` | `#7C847E` | 날짜 보조 표기, 힌트 텍스트 |
| `--brand` | `#2F4F42` | 주요 CTA 버튼, 활성 탭, 브랜드 강조 (흰 글자 대비 8.9:1) |
| `--brand-hover` | `#243F34` | 주요 CTA hover 및 active 상태 |
| `--brand-soft` | `#EBF2EE` | 선택 상태 배경, 보조 버튼 hover 틴트 |
| `--accent` | `#C59B47` | 장식선, 엠블럼 포인트, 배지 테두리 |
| `--accent-ink` | `#6B572E` | 골드 계열 텍스트 전용 잉크 (WCAG AA 4.5:1 이상 확보) |
| `--accent-soft` | `#FAF2DF` | 안내 리본 및 강조 배지 배경 |

> 접근성 기준: `--accent`(`#C59B47`)는 밝은 배경 위 일반 본문 텍스트에 사용하면 WCAG 2.1 AA 대비(4.5:1)에 미달하므로 아이콘, 구분선, 배지 테두리에만 쓰고, 텍스트는 반드시 `--accent-ink`(`#6B572E`) 또는 `--commentary-accent`(`#8F601A`)를 사용한다.

### 5단계 묵상 섹션 전용 팔레트

| 단계 | Background | Border | Accent Ink | Badge Fill |
| :--- | :--- | :--- | :--- | :--- |
| 1. 흐름 (`flow`) | `#F1F8EE` | `#D4E8CD` | `#366D3E` | `#E0F1DA` |
| 2. 본문 (`scripture`) | `#EEF6FC` | `#CCE2F4` | `#24618D` | `#DCECF9` |
| 3. 해설 (`commentary`) | `#FDF8EC` | `#EFE0BA` | `#8F601A` | `#F7EBCC` |
| 4. 질문 (`question`) | `#F5F1FB` | `#DFD2F2` | `#634492` | `#EAE0F9` |
| 5. 기도 (`prayer`) | `#F9F5EE` | `#E8DCC7` | `#2F4F42` | `#EBF2EE` |

## 3. Typography Rules

- **Sans-Serif (기본 UI 및 해설)**: `"Pretendard", "Noto Sans KR", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif`
- **Serif (성경 본문, 기도문, 읽기 모드 선택 시)**: `"Noto Serif KR", "Batang", Georgia, serif`
- **한국어 줄바꿈 규칙**: 모든 본문과 제목에 `word-break: keep-all`과 `overflow-wrap: break-word`를 적용해 어절 중간 끊김을 방지한다. 자간은 한글 가독성을 해치지 않도록 `0`에서 `-0.02em` 이내로 제한한다.

| Role | Size | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- |
| 브랜드 로고 타이틀 | `15px` | `800` | `1.25` | `-0.02em` |
| 소속 교회 상단 라벨 | `11px` | `700` | `1.15` | `0.04em` |
| 페이지 및 날짜 제목 | `20px–24px` | `700` | `1.35` | `-0.01em` |
| 섹션 소제목 | `16px–18px` | `700` | `1.45` | `-0.01em` |
| 묵상 본문 (기본 `font-md`) | `17.5px` | `400` | `1.96` | `0` |
| 묵상 본문 (작게 `font-sm`) | `16px` | `400` | `1.88` | `0` |
| 묵상 본문 (크게 `font-lg`) | `20px` | `400` | `2.04` | `0` |
| 버튼 및 탭 라벨 | `13px–14px` | `600–700` | `1.3` | `0` |
| 보조 메타 및 캡션 | `12px–13px` | `500` | `1.4` | `0` |

## 4. Component Stylings

### Buttons

- **Primary Button**: 배경 `#2F4F42`, 텍스트 `#FFFFFF`, 반경 `999px`(필 형태) 또는 `12px`(폼 액션), 최소 높이 `44px`.
  - `hover`: 배경 `#243F34`.
  - `active`: `transform: translateY(1px)`, 배경 `#1D332A`.
  - `disabled`: 투명도 `0.45`, `cursor: not-allowed`, 호버 변화 없음.
- **Secondary / Pill Button**: 배경 `#FFFFFF`, 테두리 `1px solid #D8CEBD`, 텍스트 `#1F2421`, 반경 `999px`, 최소 높이 `36px–44px`.
  - `hover`: 테두리 `#2F4F42`, 배경 `#EBF2EE`, 텍스트 `#2F4F42`.
  - `focus-visible`: `2px solid #2F4F42`, `outline-offset: 2px`.
- **Floating Quick-Jump Pill**: `4.질문`과 `2.본문`/`3.해설` 간 빠른 왕복 버튼. 하단 고정, `--shadow-md` 적용, 반경 `999px`, 배경 `#2F4F42`, 텍스트 `#FFFFFF`.

### Cards and Reading Sheets

- **단일 본문 시트**: 배경 `#FFFFFF`, 테두리 `1px solid #E8E1D5`, 반경 `22px`(`--radius-lg`), 내부 패딩 `24px`(모바일 `18px`). 카드 안에 또 다른 테두리 카드를 중첩하지 않는다.
- **묵상노트 접이식 행**: 기본 상태는 날짜와 본문 제목만 표시하며 배경 `#FFFFFF`, 테두리 `1px solid #E8E1D5`, 반경 `16px`. 펼쳤을 때만 묵상 답변, 복사 버튼, `수정·이어쓰기` 액션이 나타난다.

### Inputs and Textareas

- **묵상 기록 입력창**: 배경 `#FFFFFF`, 테두리 `1px solid #D8CEBD`, 반경 `12px`, 내부 패딩 `14px 16px`, 본문 크기 `16px` 이상(iOS 자동 확대 방지).
  - `focus`: 테두리 `#2F4F42`, 외곽 링 `0 0 0 3px rgba(47, 79, 66, 0.14)`.
  - `placeholder`: `#7C847E`.

### Navigation

- **상단 고정 헤더 (`.site-header`)**: `position: sticky; top: 0; z-index: 50`, 반투명 배경 `rgba(250, 248, 244, 0.88)`, `backdrop-filter: blur(14px)`, 하단 구분선 `1px solid rgba(232, 225, 213, 0.8)`.
- **5단계 고정 탭 바**: 스크롤 시 헤더 바로 아래 고정되며 `1.흐름`, `2.본문`, `3.해설`, `4.질문`, `5.기도` 5개 탭을 한 줄에 배치한다. 활성 탭은 해당 섹션의 Accent Ink와 Badge Fill로 강조한다.

## 5. Layout Principles

- **간격 스케일**: `4px` 기본 단위 (`8px`, `12px`, `16px`, `20px`, `24px`, `32px`).
- **최대 너비**:
  - 헤더 및 기본 컨테이너: `780px` 중앙 정렬 (`padding: 0 18px`).
  - 묵상 본문 읽기 영역: `720px` 이내로 줄 길이를 제한해 장문 성경 읽기의 피로를 줄인다.
  - 모달 및 안내 카드: `420px–560px`.
- **모서리 반경 스케일**:
  - `--radius-sm`: `10px` (엠블럼, 소형 입력창)
  - `--radius-md`: `16px` (목록 카드, 묵상노트 행)
  - `--radius-lg`: `22px` (메인 본문 시트, 배너)
  - `--radius-xl`: `28px` (히어로 카드)
  - `999px` (날짜 칩, 필터 필, 플로팅 이동 버튼)

## 6. Depth and Elevation

암미Q.T는 과한 입체감 대신 종이 질감의 표면 대비와 미세한 테두리(`1px solid #E8E1D5`)로 위계를 만든다.

- **Level 0 (Canvas)**: `#FAF8F4`, 그림자 없음.
- **Level 1 (Card / Sheet)**: `#FFFFFF`, `border: 1px solid #E8E1D5`, `box-shadow: 0 2px 8px rgba(31, 36, 33, 0.04)` (`--shadow-sm`).
- **Level 2 (Floating Bar / Sticky Pill)**: `box-shadow: 0 8px 28px rgba(31, 36, 33, 0.07)` (`--shadow-md`).
- **Level 3 (Modal / Overlay)**: `box-shadow: 0 18px 46px rgba(31, 36, 33, 0.12)` (`--shadow-lg`).

## 7. Do's and Don'ts

### Do

- 성경 본문과 해설은 `word-break: keep-all`과 넉넉한 행간(`1.9` 이상)을 유지한다.
- 5단계(흐름, 본문, 해설, 질문, 기도)의 색상은 각 섹션 전용 틴트 토큰으로만 구분한다.
- 모든 날짜의 질문 영역에 고정 3번 질문(`"오늘 말씀 가운데 주신 생각이나 은혜가 있다면 무엇인가요?"`)이 자연스럽게 이어지도록 동일한 입력 폼 규격을 유지한다.
- `@media (prefers-reduced-motion: reduce)` 환경에서는 책 넘김 및 전환 애니메이션을 즉시 비활성화한다.

### Don't

- 본문 시트 내부에 테두리 카드를 2중, 3중으로 중첩해 화면을 답답하게 만들지 않는다.
- 기본 브라우저 파란색(`#0000FF`, `#2563EB`)이나 차가운 회색(`#F3F4F6`)을 임의로 섞지 않는다.
- 밝은 배경 위 작은 텍스트에 `--accent`(`#C59B47`)를 직접 적용해 대비를 떨어뜨리지 않는다.
- 성도용 앱과 관리자용 앱에 불필요한 대시보드 위젯이나 장식성 그라데이션을 추가하지 않는다.

## 8. Responsive Behavior

- **주요 중단점**: `@media (max-width: 560px)`를 기준으로 모바일 레이아웃을 최적화한다.
- **터치 타깃**: 모든 버튼, 날짜 칩, 탭 항목은 최소 `44px` 높이 또는 충분한 터치 패딩을 확보한다.
- **모바일 적응 규칙**:
  - `560px` 이하에서는 좌우 여백을 `14px–16px`로 조정하고, 2열 카드 그리드는 1열로 전환한다.
  - 상단 5단계 탭은 줄바꿈 없이 한 줄에서 균등 분배되거나 가로 스크롤로 깨짐 없이 유지한다.
  - 입력창 글자 크기는 `16px` 이상으로 고정해 모바일 사파리 포커스 시 화면이 강제 확대되지 않도록 한다.

## 9. Agent Prompt Guide

### Quick Reference

```text
Theme: Warm Editorial Devotional (Light-first)
Canvas: #FAF8F4 | Surface: #FFFFFF | Border: #E8E1D5
Ink: #1F2421 (primary), #515A54 (secondary), #7C847E (muted)
Brand: #2F4F42 (primary), #243F34 (hover), #EBF2EE (soft)
Accent: #C59B47 (decorative), #6B572E (accessible text)
Sections: Flow #366D3E | Scripture #24618D | Commentary #8F601A | Question #634492 | Prayer #2F4F42
Fonts: Pretendard / Noto Sans KR (UI), Noto Serif KR (Scripture/Prayer)
Reading Default: 17.5px / line-height 1.96 / word-break: keep-all
Max Width: 780px | Mobile Breakpoint: 560px
```

### Ready-to-Use Prompt

```text
프로젝트 루트의 DESIGN.md를 시각 언어의 단일 기준으로 사용해 주세요.
1. 색상은 Color Palette and Roles의 CSS 변수와 5단계 섹션 전용 팔레트만 사용하세요.
2. 한글 본문은 기본 17.5px, 행간 1.96, word-break: keep-all을 지키고 중첩 카드를 만들지 마세요.
3. 버튼과 입력창은 Component Stylings의 default, hover, active, disabled 상태를 모두 구현하세요.
4. 560px 이하 모바일 화면과 prefers-reduced-motion 설정을 반드시 대응하세요.
```
