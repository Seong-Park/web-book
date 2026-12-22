# 내 웹북 서재 (Multi-Book Knowledge Web Library)

하나의 **Cloudflare Pages** 프로젝트 안에서 **10대 정보전달 분야**의 핵심 명저를 초경량 인터랙티브 웹북으로 수천 권까지 확장할 수 있도록 설계된 오픈 웹북 서재입니다.

## 핵심 특징
- **제로 이미지(Zero-Image) 경량 아키텍처**: 무거운 래스터 일러스트 대신 **생성형 SVG 에디토리얼 표지**와 **10종 데이터 시각화·인터랙티브 위젯**(개념 흐름도, 데이터 막대 차트, 2×2 사분면 매트릭스, 단계별 탐험기, 오해 vs 근거 플립 카드, 수치 시뮬레이터, 비교표, 실전 체크리스트, 핵심 문답, 자가진단 퀴즈)으로 권당 ~30KB 수준을 유지합니다.
- **원문 우선 → 오픈소스 교차 검증**: 퍼블릭 도메인·오픈 액세스 원문을 최우선으로 읽고, 저작권 보호 도서는 GitHub 오픈소스 요약 저장소와 공개 자료를 교차 검증해 한국어 구어체로 재구성합니다.
- **공용 리더 엔진(`/reader/`)**: 모든 신규 웹북이 하나의 공용 엔진과 스타일을 공유하며, 책별로 독립된 완독률(`localStorage`)과 라이트·세피아·다크 모드를 제공합니다.

## 폴더 구조
```text
web-book/
├── index.html              # 10대 주제 필터 · 검색 · 진행률 표시 서재 허브
├── library.css             # 서재 스타일
├── books.js                # 10대 카테고리 정의 및 전체 도서 카탈로그
├── _headers                # Cloudflare Pages 보안·캐시 헤더
├── reader/                 # 전 권 공용 리더 엔진 & 제로-이미지 시각화 모듈
│   ├── reader.css
│   ├── visuals.js          # 10대 분야별 생성형 SVG 에디토리얼 표지
│   ├── widgets.js          # 10종 선언형 데이터 시각화·인터랙티브 위젯
│   └── reader.js           # 공용 리더 컨트롤러
├── scripts/
│   └── validate.mjs        # 푸시 전 자동 검증 스크립트
├── docs/
│   └── BOOK_PIPELINE.md    # 10대 분야 일일 웹북 제작·시각화 가이드
├── singularity/            # BOOK 001 (초기 에디션)
└── <book-slug>/            # 신규 웹북 (index.html + content.js 단 2개 파일!)
```

## 새 웹북 추가 방법
1. [docs/BOOK_PIPELINE.md](./docs/BOOK_PIPELINE.md) 규칙에 따라 `/<slug>/index.html`과 `/<slug>/content.js` 작성
2. 루트 `books.js`의 `window.LIBRARY_BOOKS`에 메타데이터 추가
3. `node scripts/validate.mjs` 통과 확인 후 `git push origin main` → Cloudflare Pages 자동 배포

## 라이브 주소
- **서재 메인:** https://web-book-aud.pages.dev/
