# 일일 11권+ 지식 웹북 자동 제작 파이프라인 가이드 (`docs/BOOK_PIPELINE.md`)

이 문서는 `Seong-Park/web-book` 서재에 매일 오전 5시(KST) **11대 정보전달 분야별 최소 1권씩(총 11권+)** 신규 웹북을 제작·검증·배포할 때 반드시 따라야 하는 표준 규칙입니다.

---

## 0. 스케줄러 자동 실행 시 100% 완전 자율 원스톱 원칙 (Zero Turn-Yielding)

매일 오전 5시(KST) 스케줄러에 의해 본 파이프라인이 가동될 때는 사용자가 부재중인 무인 환경입니다:
- **턴 중단 절대 금지**: 스킬 조회나 중간 단계 완료 후 사용자에게 질문하거나 턴을 끝마치지 않는다.
- **원스톱 완결**: 스킬 확인 → 11권 병렬 집필 → 산문 감사(`audit-prose`) → `books.js` 반영 → `validate.mjs` 검증 → `git commit` → **`git push origin main`** → `Gmail` 보고서 전송까지 단 한 번의 중단 없이 100% 자율 완결해야 한다. 사용자의 "이어해"나 "push해" 지시를 기다리면 파이프라인 실패로 간주한다.

---

## 1. 11대 정보전달 카테고리 (`categoryId`)

매일 실행 시 아래 **11개 카테고리 각각 최소 1권 이상**을 균형 있게 추가합니다(이미 `books.js`에 등록된 책과 중복 금지).

| `categoryId` | `category` (표기명) | 대표 주제 |
|---|---|---|
| `tech-ai` | `AI · 테크 · 미래학` | AI, 컴퓨터과학, 기술사, 디지털 문명 |
| `science` | `자연과학 · 우주 · 뇌` | 물리, 천문, 진화생물학, 뇌과학, 기후·환경 |
| `psychology` | `심리 · 인지 · 행동` | 인지편향, 의사결정, 습관, 학습과학, 행동심리 |
| `economics` | `경제 · 금융 · 자본` | 거시경제, 투자 원리, 행동경제학, 화폐·금융사 |
| `business` | `비즈니스 · 전략 · 혁신` | 경영 전략, 창업, 조직문화, 협상·마케팅 |
| `history` | `역사 · 지정학 · 문명` | 세계사, 지정학, 제국·무역, 인류학 |
| `philosophy` | `철학 · 사상 · 사회` | 고전 철학, 윤리학, 사회학, 논리·비판적 사고 |
| `health` | `건강 · 의학 · 생명` | 수면, 영양, 운동생리학, 노화, 의학사 |
| `engineering` | `소프트웨어 · 시스템 · 수학` | 시스템 사고, 알고리즘·CS, 통계·확률, 아키텍처 |
| `culture-design` | `디자인 · 건축 · 미디어` | UX/제품 디자인, 건축·도시학, 글쓰기·미디어 이론 |
| `theology` | `신학 · 종교 · 영성` | 조직신학, 교부·종교개혁 고전, 성서해석학, 비교종교·영성사 |

---

## 2. 원문 우선 → 오픈소스 교차 검증 (3단계 소스 원칙)

정보전달이 목적이므로 정확성과 근거가 최우선입니다.

1. **1순위 — 합법적 원문 직접 확보 (`sourceTier: 'original'`)**
   - 퍼블릭 도메인·오픈 액세스·저자 무료 공개 도서를 우선 탐색합니다.
   - 주요 소스: Project Gutenberg (`gutenberg.org`), Standard Ebooks, OpenStax / LibreTexts, MIT Press Open, 저자 공식 무료 공개 웹북/GitHub 원서(예: *Think Stats*, *Crafting Interpreters*, *The Wealth of Nations*, *On the Origin of Species*, *The Art of War*, *Meditations*, *How to Solve It* 공개본 등).
   - 원문을 직접 조회·분석하여 실제 장 구성, 핵심 논지, 인용과 사례를 충실히 반영합니다.
2. **2순위 — 오픈소스 요약 저장소 + 공개 자료 교차 검증 (`sourceTier: 'oss'`)**
   - 저작권이 있는 현대 명저·베스트셀러는 **원문 전문을 복제하지 않고**, 아래 공개 자료 중 **최소 3개 이상의 독립 출처**를 교차 검증합니다.
   - GitHub 오픈소스 도서 요약/스터디 리포지토리(`gh search repos "<book title>"`), 위키피디아, 저자 공식 강연(TED, Authors@Google), 공개 목차·심층 서평.
3. **3순위 — 검증 불가 시 탈락 및 교체**
   - 원문도 없고 신뢰할 만한 오픈소스/공개 챕터 자료도 부족한 책은 즉시 건너뛰고 검증 가능한 다른 도서를 선정합니다.

---

## 3. 표지 아트워크(`cover.webp`) + 본문 제로 래스터 시각화 규칙

- **표지 (`/<slug>/cover.webp` — 필수 1장, `400×600px`, `<= 65 KB`)**:
  - `generate_image`로 책의 주제에 맞는 **글자 없는(Text-free) 2:3 에디토리얼 일러스트**를 생성한 뒤 `400×600px` 초경량 WebP(`<= 65 KB`)로 저장한다.
  - `books.js`에 `cover: "./<slug>/cover.webp"`를 등록하면 `reader/visuals.js`가 일러스트 배경 위에 은은한 상하단 그라데이션, 책등 입체감, 그리고 **책 제목(`Noto Serif KR`)과 저자명만** 깔끔하게 자동 합성한다.
- **본문 시각화 (제로 래스터 유지 — 권당 최소 4개 이상, 최소 3종 이상의 서로 다른 위젯 타입 사용 권장)**:
  - 본문에는 래스터 이미지를 일절 넣지 않고, 공용 엔진(`/reader/widgets.js`)의 **코드 기반 선언형 위젯**을 적극 활용한다:
  1. `flow`: 인과관계·단계·피드백 루프 개념 도식 (`layout: 'horizontal' | 'vertical'`, `cycleNote`)
  2. `chart`: 책의 핵심 통계·실험 수치를 보여주는 가로 막대 데이터 차트 (`items: [{ label, value, display, tone, note }]`, `caption`)
  3. `quadrant`: 2×2 전략·개념 사분면 매트릭스 (`yTop`, `yBottom`, `xLeft`, `xRight`, `cells` 4개)
  4. `stepper`: 단계·시대·모델을 탭으로 탐색하는 인터랙티브 스텝퍼 (`steps: [{ tab, title, desc }]`)
  5. `myth-fact`: 흔한 오해 vs 과학적/역사적 근거 플립 카드 (`cards: [{ myth, fact }]`)
  6. `slider-sim`: 수치 변화(복리·기하급수·비율·구간 데이터)를 직접 만져보는 시뮬레이터 (`preset: 'compound'|'exponential'|'habit1pct'|'ratio'` 또는 `points` 배열)
  7. `compare`: 핵심 이론·개념·사례 비교표 (`columns`, `rows`)
  8. `checklist`: 실전 적용 자가진단 체크리스트 (`id`, `items: [{ title, desc }]`, `feedbackLow/Mid/High`)
  9. `dialogue`: 저자 vs 비평가/반론 Q&A 토론 카드 (`turns: [{ role: 'critic'|'author', speaker, text }]`)
  10. `quiz`: 부록 1분 이해도 자가진단 퀴즈 (4~5문항, `appendix.quiz`에 자동 생성)

본문 `html` 문자열 안에서 원하는 위치에 `{{WIDGET_0}}`, `{{WIDGET_1}}` 플레이스홀더를 넣으면 해당 위치에 위젯이 정확히 삽입됩니다.

---

## 4. 파일 구성 (권당 단 2개 파일!)

### 4-1. `/<slug>/index.html` (경량 셸 템플릿)
```html
<!DOCTYPE html>
<html lang="ko" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>책 제목 — 누구나 쉽게 읽는 웹북</title>
  <meta name="description" content="한 줄 소개" />
  <meta property="og:title" content="책 제목 — 누구나 쉽게 읽는 웹북" />
  <meta property="og:description" content="한 줄 소개" />
  <meta property="og:type" content="website" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230f766e'/%3E%3Cpath d='M18 18h20a8 8 0 0 1 8 8v20H26a8 8 0 0 0-8 8V18z' fill='%23faf8f4'/%3E%3Ccircle cx='34' cy='31' r='5' fill='%23d97706'/%3E%3C/svg%3E" />
  <link rel="manifest" href="../manifest.json" />
  <meta name="theme-color" content="#1e40af" />
  <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../reader/reader.css" />
</head>
<body>
  <script src="../books.js"></script>
  <script src="content.js"></script>
  <script src="../reader/motion.js"></script>
  <script src="../reader/features.js"></script>
  <script src="../reader/visuals.js"></script>
  <script src="../reader/widgets.js"></script>
  <script src="../reader/reader.js"></script>
</body>
</html>
```

### 4-2. `/<slug>/content.js` (`window.BOOK_DATA` 스키마 — 유시민식 의역 문어체 기준)
- **문체 & 의역 규율 (필독: `docs/STYLE_GUIDE.md`)**:
  - **번역투를 완전히 배제한 '유시민식 의역 문어체(`~한다 / ~이다 / ~셈이다 / ~까닭이다 / ~않겠는가?`)'**를 일관되게 사용한다. 구어체(`~해요 / ~죠`)나 직역체·보고서체를 쓰지 않는다.
  - **번역투 8대 오염원 금지**: 무생물 주어 + 타동사("이 책은 ~을 보여준다"), 일본식 조사 겹침(`~에서의`, `~에 대한`, `~을 통해`), 영어식 피동·이중피동(`~되어지다`, `~보여지다`), 무생물 복수(`방법들`, `요인들`), 서양식 과거완료(`~했었다`), 직역 대명사(`그것`, `당신`), 명사화 남발, 공허한 수식어(`매우`, `엄청난`, `획기적인`)를 제거하고 **사람 주어와 살아 있는 한국어 동사**로 의역한다.
  - **호흡과 통섭**: 긴 설명 뒤에 짧은 단문으로 핵심을 툭 찍고, 인문·역사·과학·일상을 넘나드는 비유와 논증 3원칙(사실·주장·취향 구별, 근거 논증, 반론 검토)으로 읽는 재미와 깊이를 함께 높인다.
  - 각 챕터의 핵심 논지와 반드시 기억해야 할 문장에는 `<mark class="hl">...</mark>`(형광펜 강조)와 `<mark class="hl-key">...</mark>`(핵심 개념 강조)를 장당 3~4곳 적절히 배치한다.
  - UI 제목·배지·체크리스트에 이모지를 남용하지 않는다.
- **필수 섹션 & 알찬 분량 기준 (장당 4층 구조: 장면 열기 → 원리 해부 → 구체적 증거 → 비판적 성찰)**:
  - `cover`: `thesis` (한 문장 핵심 테제), `takeaways` (3가지 인사이트), `highlights` (4개 핵심 프레임워크/구성 카드)
  - `chapters` (최소 7개 이상 — 읽는 맛이 있는 깊이 있는 장문 에세이, 각 장 최소 4~6개 충실한 문단 + 생생한 사례/근거):
    - `prologue`: 저자·시대적 맥락·책이 탄생한 결정적 일화와 현대적 의의
    - `ch-1` ~ `ch-5` (또는 `ch-6`): 책의 실제 핵심 논지 + **구체적 실험 수치·통계·역사적 사례·자연스러운 의역 인용(`<blockquote>`)·핵심 하이라이트(`<mark class="hl">`)** 필수 포함 + 비판적 시각/학계 반론/재현성 검증
    - `playbook`: 오늘 바로 적용할 수 있는 실전 프레임워크와 점검표 (`checklist` 위젯 포함)
  - `excerpts` (필수 — **반드시 읽어야 할 핵심 발췌 4~5개**, 리더가 `playbook` 직전에 전용 섹션으로 자동 렌더링):
    - 항목 스키마: `{ location, quote, original, why, sourceNote }`
    - `original` 등급 도서는 퍼블릭 도메인·오픈 원문의 정확한 장·절 원문과 자연스러운 한국어 의역 발췌
    - `oss` 등급(저작권 보호) 도서는 원문 무단 복제 없이 공정 이용 범위의 짧은 핵심 명문장 또는 저자 공개 강연·논문 원문 + **원서에서 반드시 펼쳐 읽어야 할 챕터 위치**와 필독 해설 제공
  - `appendix`:
    - `glossary`: 핵심 용어 8~10개
    - `quiz`: 이해도 점검 4~5문항
    - `copyrightNote`: 원문/오픈소스 활용 및 저작권 안내
    - `references`: 실제 조사한 원문·오픈소스·공개 자료 출처 최소 3건 이상 (URL 포함)

### 4-3. 루트 `books.js` 등록 형식
```js
{
  slug: 'book-slug',
  path: './book-slug/',
  number: '004', // 직전 최대 번호 + 1 (3자리 0패딩)
  title: '한국어 제목',
  subtitle: 'Original English Title',
  author: '저자명 (Original Name)',
  year: '출간연도',
  categoryId: 'psychology', // 11대 카테고리 ID 중 하나
  category: '심리 · 인지 · 행동',
  readTime: '약 35분 (전 6장 + 실전·부록)',
  addedDate: 'YYYY-MM-DD', // KST 기준 오늘 날짜
  sourceTier: 'original', // 'original' 또는 'oss'
  badge: '데이터 시각화 · 인터랙티브',
  featuredQuote: 'SNS 인용 피드와 오늘의 문장에 노출될 이 책의 핵심 한 문장',
  summary: '독자의 호기심을 끄는 2~3문장 핵심 요약',
  tags: ['태그1', '태그2', '태그3', '태그4']
}
```

---

## 5. 배포 전 필수 검증

```bash
node scripts/validate.mjs
```
모든 검증을 통과한 뒤에만 `main` 브랜치에 커밋·푸시합니다.
