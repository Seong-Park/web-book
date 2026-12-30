# 성경 66권 다중 해석 아카이브 인수인계서 (`docs/BIBLE_66_HANDOFF.md`)

이 문서는 `Seong-Park/web-book` 저장소의 **성경 66권 다중 해석 아카이브(`/bible/`)**를 다른 머신·다른 에이전트가 끊김 없이 이어받아 전 66권을 완간하기 위한 공식 인수인계 가이드입니다.

---

## 1. 현재 진행 현황 (2026-12-30 기준)

- **아키텍처 · 디자인 시스템 · 검증기**: **100% 구축 및 배포 완료**
  - [`bible/index.html`](../bible/index.html) — 구약 39권 · 신약 27권 66권 정경 허브
  - [`bible/bible-catalog.js`](../bible/bible-catalog.js) — 66권 메타데이터 + 6개 해석 렌즈(`neutral`, `reformed`, `catholic`, `critical`, `protestant-sub`, `compare`) 정의
  - [`bible/bible-reader.js`](../bible/bible-reader.js) — Sticky 해석 렌즈 스위처, `localStorage` 자동 저장, 안전한 인라인 형광펜 렌더러(`safeRich`), 3초 요약 대조표 + 2×2 구조화 카드, 히브리어·헬라어 원어 키워드 블록, 이전/다음 성경 권 네비게이션
  - [`bible/bible.css`](../bible/bible.css) — `reader/reader.css` & `library.css` 네이티브 디자인 토큰 100% 통일 (라이트 · 세피아 · 다크 3종 테마 호환)
  - [`scripts/validate.mjs`](../scripts/validate.mjs) — 일반 서재 + 성경 66권 아카이브(구조화 `perspectives`, `keyTerms`, `glossary` `term`/`def`, 제로 이미지) 통합 자동 검증
- **HTML 셸(`/bible/<slug>/index.html`)**: **66/66 전권 사전 생성 완료!**
  - 남은 55권은 **오직 `/bible/<slug>/content.js`만 작성**하고, `bible/bible-catalog.js`에서 해당 권의 `status: 'planned'` → `'published'`(+ `readTime`)로 바꾸면 즉시 라이브 연동됩니다.
- **발간 완료 도서 (11 / 66권 — 모두 `audit-prose` Hard 0건 & `validate.mjs` PASS)**:
  - 구약(10권): `01 genesis`, `02 exodus`, `04 numbers`, `05 deuteronomy`, `06 joshua`, `07 judges`, `08 ruth`, `09 1-samuel`, `10 2-samuel`, `18 job`
  - 신약(1권): `45 romans`

---

## 2. 남은 작업 목록 (총 55권 · 권장 웨이브)

권장 진행 방식: **웨이브 단위(8~11권)로 병렬 제작 → `audit-prose` 0건 검증 → `bible-catalog.js` `status: 'published'` 전환 → `node scripts/validate.mjs` 통과 → 즉시 커밋 & `git push origin main`**.

### Wave A — 레위기 + 후기 역사서 완성 (8권)
- `03 leviticus` (레위기, 27장 · 모세오경 완성!)
- `11 1-kings` (열왕기상, 22장)
- `12 2-kings` (열왕기하, 25장)
- `13 1-chronicles` (역대상, 29장)
- `14 2-chronicles` (역대하, 36장)
- `15 ezra` (에스라, 10장)
- `16 nehemiah` (느헤미야, 13장)
- `17 esther` (에스더, 10장 · 구약 역사서 12/12 완성!)

### Wave B — 시가서 완성 + 대선지서 5권 완성 (9권)
- `19 psalms` (시편, 150편)
- `20 proverbs` (잠언, 31장)
- `21 ecclesiastes` (전도서, 12장)
- `22 song-of-songs` (아가, 8장 · 시가서 5/5 완성!)
- `23 isaiah` (이사야, 66장)
- `24 jeremiah` (예레미야, 52장)
- `25 lamentations` (예레미야애가, 5장)
- `26 ezekiel` (에스겔, 48장)
- `27 daniel` (다니엘, 12장 · 대선지서 5/5 완성!)

### Wave C — 소선지서 12권 완성 (구약 39/39 전권 완간!)
- `28 hosea` (호세아, 14장), `29 joel` (요엘, 3장), `30 amos` (아모스, 9장), `31 obadiah` (오바댜, 1장), `32 jonah` (요나, 4장), `33 micah` (미가, 7장)
- `34 nahum` (나훔, 3장), `35 habakkuk` (하박국, 3장), `36 zephaniah` (스바냐, 3장), `37 haggai` (학개, 2장), `38 zechariah` (스가랴, 14장), `39 malachi` (말라기, 4장)

### Wave D — 4복음서 + 사도행전 완성 (5권)
- `40 matthew` (마태복음, 28장), `41 mark` (마가복음, 16장), `42 luke` (누가복음, 24장), `43 john` (요한복음, 21장), `44 acts` (사도행전, 28장)

### Wave E — 바울서신 나머지 12권 완성 (바울서신 13/13 완성!)
- `46 1-corinthians` (고린도전서, 16장), `47 2-corinthians` (고린도후서, 13장), `48 galatians` (갈라디아서, 6장), `49 ephesians` (에베소서, 6장), `50 philippians` (빌립보서, 4장), `51 colossians` (골로새서, 4장)
- `52 1-thessalonians` (데살로니가전서, 5장), `53 2-thessalonians` (데살로니가후서, 3장), `54 1-timothy` (디모데전서, 6장), `55 2-timothy` (디모데후서, 4장), `56 titus` (디도서, 3장), `57 philemon` (빌레몬서, 1장)

### Wave F — 공동서신 8권 + 요한계시록 (9권 · 66/66 전권 완간!)
- `58 hebrews` (히브리서, 13장), `59 james` (야고보서, 5장), `60 1-peter` (베드로전서, 5장), `61 2-peter` (베드로후서, 3장)
- `62 1-john` (요한일서, 5장), `63 2-john` (요한이서, 1장), `64 3-john` (요한삼서, 1장), `65 jude` (유다서, 1장), `66 revelation` (요한계시록, 22장)

> **66권 완간 후 마무리**: `index.html`의 `.bible-promo-desc` 문구를 `(구약 39권 · 신약 27권 전 66권 완간)`으로 갱신하고, `bible/index.html`의 `"지금 읽을 수 있는 성경 웹북 (파일럿 · 심층판)"` 헤딩도 `"대표 성경 웹북"` 또는 `"전체 66권"`으로 자연스럽게 정리해 주세요.

---

## 3. `/bible/<slug>/content.js` 필수 규격 (반드시 준수)

기준 샘플 파일:
- 구약 표준: [`bible/genesis/content.js`](../bible/genesis/content.js) / [`bible/exodus/content.js`](../bible/exodus/content.js)
- 신약 표준: [`bible/romans/content.js`](../bible/romans/content.js)

1. **최상위 메타데이터 (`window.BOOK_DATA`)**:
   - `slug: 'bible-<slug>'`, `bibleSlug: '<slug>'`, `isBibleBook: true`, `number: '<2자리>'` (`bible-catalog.js`와 일치)
   - `categoryId`: 구약 `'bible-ot'` / 신약 `'bible-nt'`
   - `sourceTier: 'original'`, `visualMotif`: `bible-catalog.js`의 `visualMotif` 값과 일치 (`scroll`, `arch`, `waves`, `compass`, `codex`, `rosewindow`)
2. **문체 · 저작권 원칙**:
   - 유시민식 의역 문어체(`~한다 / ~이다 / ~셈이다`). 구어체(`~해요 / ~네요`), 이중피동(`되어지 / 이루어지 / 만들어지`), 일본식 조사 겹침(`에 있어서 / 에서의 / 으로의 / 로부터의`) 금지.
   - 성경 직접 인용은 **저작권 만료 본문(개역한글 1961 · 영문 WEB/KJV)**만 사용하며, 현대어 의역과 **히브리어/헬라어 원어 키워드**를 병기한다.
   - **주의**: 개역한글 구절에 `"에 있어서"` 등이 들어가면 `audit-prose`에 걸리므로, 본문 인용 시 자연스럽게 의역하거나 해당 패턴이 없는 구절을 사용한다.
3. **챕터 구성 (권당 최소 6장: `prologue` + 핵심 4~5장 + `playbook`)**:
   - 각 핵심 장 본문(`html`)은 **객관적 역사·문학 요약** 4문단 이상 + `<mark class="hl">` / `<mark class="hl-key">` 3~4곳 + `{{WIDGET_0}}` (권당 최소 5종 이상 서로 다른 위젯 타입: `stepper`, `compare`, `flow`, `myth-fact`, `quadrant`, `dialogue`, `checklist`).
   - 각 핵심 장(`playbook` 제외)에 **`keyTerms` (히브리어/헬라어 2~3개)** 필수:
     ```js
     keyTerms: [{ original: '...', translit: '...', meaning: '...' }]
     ```
   - 각 핵심 장(`playbook` 제외)에 **구조화된 4대 학파·종파 `perspectives`** 필수 (`reformed`, `catholic`, `critical`, `'protestant-sub'` — 구 `body` 필드 사용 금지!):
     ```js
     reformed: {
       anchor: '대표 문헌 · 신학자',
       title: '한 줄 핵심 입장 타이틀',
       summary: '1문장 리드 요약 (<mark class="hl">핵심 문구 하이라이트</mark> 포함)',
       points: [
         { label: '짧은 라벨(3~6자)', text: '1~2문장 명쾌한 해설 (<mark class="hl-key">핵심 개념</mark> 포함)' },
         { label: '짧은 라벨', text: '...' },
         { label: '짧은 라벨', text: '...' }
       ],
       keyPoint: '한 줄 핵심 쟁점 결론 (전체 비교 대조표에 그대로 표시됨, <mark class="hl"> 활용)'
     }
     ```
4. **발췌 및 부록**:
   - `excerpts`: 4~5선 (`{ location, quote, original, why, sourceNote }`)
   - `appendix.glossary`: 8~10개 (**반드시 `{ term, def }` 키 사용**, `desc` 금지!)
   - `appendix.quiz`: 4~5문항, `appendix.references`: 3~4개 공개 출처 URL
5. **래스터 이미지 0개** (절대 이미지 파일 추가 금지).

---

## 4. 작업 완료 후 필수 검증 명령어

```bash
# 1. 신규 작성한 모든 권의 번역투·문체 자동 감사 (전권 hard_translationese_count == 0, pass == true 필수)
uv run .agents/skills/web-book-publisher/scripts/webbook_cli.py audit-prose \
  --file ./bible/<slug>/content.js --output /tmp/audit_<slug>.json

# 2. 전체 서재 + 성경 66권 아카이브 통합 스키마 검증 (exit 0 필수)
node scripts/validate.mjs

# 3. 웨이브 완료 즉시 커밋 & 푸시 (Cloudflare Pages 자동 배포)
git add bible/ index.html
git commit -m "feat(bible): publish Wave X (... books, N/66 complete)"
git push origin main
```
