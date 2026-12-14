# 마침내 특이점이 시작된다 — 누구나 쉽게 읽는 인터랙티브 웹북

레이 커즈와일(Ray Kurzweil)의 2024년 저서 ***The Singularity Is Nearer: When We Merge with AI*** (국내 번역서: 《마침내 특이점이 시작된다》)의 핵심 내용을 쉬운 단어와 친근한 구어체, 그리고 **Nano Banana 3 개념 일러스트**로 풀어낸 정적 웹북입니다.

## 주요 특징
- **쉬운 구어체 해설**: 프롤로그부터 8장(카산드라와의 대화), 부록(쉬운 용어 사전 & 참고 자료)까지 전 챕터를 누구나 편하게 읽을 수 있는 구어체로 구성했습니다.
- **Nano Banana 3 개념 일러스트**: 표지 및 핵심 개념(기하급수·6단계 진화, 신피질-클라우드 연결, 패턴주의, 의료용 나노봇, 위험과 희망의 균형)을 시각적으로 쉽게 이해할 수 있도록 제작했습니다.
- **인터랙티브 체험 위젯**:
  - 30걸음의 마법 (선형 vs 기하급수 시뮬레이터)
  - 우주 진화의 6단계 탐험기
  - 수명 탈출 속도(LEV)를 향한 4개의 다리(Bridge 1~4)
- **편안한 독서 UX**: 라이트 / 세피아 / 다크 테마, 글자 크기 조절, 독서 진행률 바, 챕터별 완독 체크(`localStorage`), 키보드 좌우 화살표 이동, 이미지 확대(Lightbox) 지원.

## Cloudflare Pages 배포 방법
별도의 빌드 도구가 필요 없는 순수 정적 웹북이므로 Cloudflare Pages에 바로 연결해 배포할 수 있습니다.

1. Cloudflare 대시보드 → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. GitHub 저장소 `Seong-Park/web-book` 선택
3. 빌드 설정:
   - **Production branch**: `main`
   - **Build command**: *(비워 두기)*
   - **Build output directory**: `/` (또는 `.`)
4. **Save and Deploy** 클릭하면 즉시 배포됩니다!

## 참고 및 저작권 안내
원서 *The Singularity Is Nearer*(Viking / Penguin Books)는 저작권이 있는 상업 출판물이므로 전문을 복제하지 않았으며, 공개된 서지·목차·리뷰 및 연구 자료를 바탕으로 독자적으로 재구성한 교육·요약용 웹북입니다.
