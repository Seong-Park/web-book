# 웹북 제로-이미지 UI/UX · 28종 모션 · 9대 플랫폼 기능 기준 (Reference)

## 1. 제로-이미지 아키텍처 (Zero Raster Images)
- 신규 웹북 폴더(`/<slug>/`)에는 **오직 2개 파일**만 생성한다: `index.html`, `content.js`.
- 래스터 이미지(`.jpg`, `.png`, `.webp`, `.gif` 등)를 일절 추가하지 않는다.
- `books.js`에서 `cover` 속성을 생략하고 `visualMotif` (`'prism' | 'waves' | 'orbit' | 'grid' | 'helix' | 'layers'`)를 지정하면 `reader/visuals.js`가 2:3 하드커버 SVG 표지를 자동 생성한다.

## 2. 본문 시각화 위젯 (권당 최소 4개, 최소 3종 이상)
`{{WIDGET_0}}`, `{{WIDGET_1}}` 플레이스홀더로 본문 정확한 위치에 삽입한다:
- `flow` (인과/단계 흐름도), `chart` (가로 막대 데이터 차트 — 스크롤 시 좌→우 스윕), `quadrant` (2×2 매트릭스), `stepper` (탭 단계 탐험 — 블러 슬라이드 전환), `myth-fact` (오해 vs 근거 3D 플립 카드), `slider-sim` (인터랙티브 수치 시뮬레이터), `compare` (핵심 비교표), `checklist` (실전 자가점검표 — 스프링 바운스), `dialogue` (저자 vs 비평가 Q&A 토론), `quiz` (부록 4~5문항 퀴즈 — 오답 셰이크/정답 버스트/만점 컨페티).

## 3. 자동 연동되는 UI/UX, 28종 모션 & 9대 기능
`scripts/webbook_cli.py scaffold`로 생성한 `index.html`은 아래 엔진을 자동 로드한다:
- **무한 스크롤 단일 스트림 + Liquid Glass 플로팅 리모컨** (`reader/reader.js`, `reader/reader.css`)
- **28종 모션 시스템** (`reader/motion.css`, `reader/motion.js`): 다이내믹 아일랜드 챕터 필, 원형 테마 전환, SVG 원형 진행률 링, 형광펜 드로잉, 상단 바 자동 숨김, 리모컨 스프링 툴팁, 3D 표지 틸트 등
- **9대 플랫폼 기능** (`reader/features.js`, `reader/features.css`, `manifest.json`, `sw.js`):
  1. 이어 읽기 자동 복원 배너 & 서재 캐러셀
  2. 독자 직접 형광펜·한 줄 메모 팝오버 & 독서 노트
  3. 귀로 듣는 TTS 오디오북 모드 + 이퀄라이저 바
  4. SNS 인용구 PNG 이미지 카드 생성기 (페이퍼·미드나잇·코발트 / 4:5·1:1)
  5. 완독 후 연관 도서 자동 추천
  6. 통합 커맨드 팔레트 (`Cmd/Ctrl + K` 또는 `/`)
  7. 연속 독서 스트릭 · 28일 잔디 히트맵 · 10대 분야 지식 레이더
  8. SNS 인용 피드 스와이프 카드 덱
  9. PWA 앱 설치 & 오프라인 읽기

## 4. 콘텐츠·UI 품질 체크리스트
- UI 제목·배지·위젯에 이모지 남용 금지
- 장당 `<mark class="hl">` / `<mark class="hl-key">` 3~4곳 배치
- `excerpts` (반드시 읽어야 할 핵심 발췌) 4~5선 필수 포함
- 배포 전 `node scripts/validate.mjs` 통과 + 브라우저 콘솔·페이지 오류 0건 필수
