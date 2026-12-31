---
name: verify
description: 'End-to-end self-verification gate for Seong-Park/web-book: runs schema validation, zero-raster checks, security static scan (XSS/secrets), anti-translationese prose audit, and optional browser E2E check before commit or deploy.'
---
# Web-Book Self-Verification Skill (`verify`)

> **에이전틱 엔지니어링 4번 계명**: "에이전트가 자신의 작업 결과를 처음부터 끝까지 직접 검증할 수 있도록 한다."

## When to Use
- 신규 웹북을 작성하거나 기존 `content.js` / `books.js` / `reader/*` 파일을 수정한 직후
- `main` 브랜치에 커밋·푸시하기 전 최종 품질 게이트로 사용

## Verification Procedure

### 1. 통합 정적·문체·보안 검증 실행
```bash
# 최근 11권 + 전체 스키마 + 보안 정적 스캔 일괄 검증
node scripts/verify-all.mjs

# 특정 도서만 정밀 검증할 때
node scripts/verify-all.mjs --slug <book-slug>
```

검증 항목:
1. **스키마 및 제로 이미지 (`scripts/validate.mjs`)**: 전권 `BOOK_DATA`, 위젯 플레이스홀더 매핑, 퀴즈/용어사전/출처, 래스터 이미지 0개 확인
2. **보안 정적 스캔 (`docs/SECURITY.md`)**: `<script>`, `javascript:`, 인라인 이벤트 핸들러(XSS) 및 API 키/토큰 유출 패턴 0건 확인
3. **문체 및 번역투 감사 (`audit-prose`)**: `hard_translationese_count == 0`, `pass == true` 확인

### 2. 성능 기준선 점검 (UI/엔진 수정 시)
```bash
node scripts/perf-audit.mjs
```
- 공유 엔진(`reader/reader.css`, `reader/*.js`) 및 `books.js` 용량이 예산 내에 있는지 확인한다.

### 3. 브라우저 E2E 시각 검증 (선택 — UI/위젯 변경 시)
- `python3 -m http.server 8090 --bind 127.0.0.1`을 백그라운드 데몬으로 실행
- `browser` 서브에이전트로 `/` 및 `/<slug>/`에 접속하여 콘솔 에러 0건, 2:3 SVG 표지 렌더링, 위젯 인터랙션, 다크모드 전환을 확인한 뒤 서버 종료
