/* ==========================================================================
   웹북 서재 카탈로그 (books.js)
   - 10대 정보전달 논픽션 카테고리 (window.LIBRARY_CATEGORIES)
   - 전체 웹북 목록 (window.LIBRARY_BOOKS)
   새 책 추가 시:
   1) /<slug>/index.html, /<slug>/content.js 생성 (공용 /reader/ 엔진 사용, 이미지 불필요)
   2) 아래 LIBRARY_BOOKS 배열에 객체 1개 추가
   3) node scripts/validate.mjs 검증 후 git push origin main
   ========================================================================== */

window.LIBRARY_CATEGORIES = [
  { id: 'tech-ai', name: 'AI · 테크 · 미래학', short: 'AI·테크' },
  { id: 'science', name: '자연과학 · 우주 · 뇌', short: '자연과학' },
  { id: 'psychology', name: '심리 · 인지 · 행동', short: '심리·인지' },
  { id: 'economics', name: '경제 · 금융 · 자본', short: '경제·금융' },
  { id: 'business', name: '비즈니스 · 전략 · 혁신', short: '비즈니스' },
  { id: 'history', name: '역사 · 지정학 · 문명', short: '역사·문명' },
  { id: 'philosophy', name: '철학 · 사상 · 사회', short: '철학·사회' },
  { id: 'health', name: '건강 · 의학 · 생명', short: '건강·의학' },
  { id: 'engineering', name: '소프트웨어 · 시스템 · 수학', short: '시스템·수학' },
  { id: 'culture-design', name: '디자인 · 건축 · 미디어', short: '디자인·미디어' }
];

window.LIBRARY_BOOKS = [
  {
    slug: 'singularity',
    path: './singularity/',
    number: '001',
    title: '마침내 특이점이 시작된다',
    subtitle: 'The Singularity Is Nearer: When We Merge with AI',
    author: '레이 커즈와일 (Ray Kurzweil)',
    year: '2024',
    categoryId: 'tech-ai',
    category: 'AI · 테크 · 미래학',
    readTime: '약 45분 (전 8장 + 부록)',
    addedDate: '2026-12-21',
    sourceTier: 'oss',
    cover: './singularity/assets/images/cover.jpg',
    badge: '초기 에디션 · 인터랙티브',
    summary:
      'AI가 인간을 지배하는 게 아니라 우리와 하나로 합쳐진다면? 수확 가속의 법칙, 2029 AGI, 2045 특이점, 혈관 속 나노봇과 수명 탈출 속도까지 누구나 이해할 수 있는 쉬운 구어체로 풀어낸 첫 번째 웹북입니다.',
    tags: ['AI', '특이점', '미래학', '나노봇', '수명연장']
  },
  {
    slug: 'art-of-war',
    path: './art-of-war/',
    number: '002',
    title: '손자병법',
    subtitle: 'The Art of War (13 Chapters)',
    author: '손무 (Sun Tzu)',
    year: '기원전 5세기경',
    categoryId: 'business',
    category: '비즈니스 · 전략 · 혁신',
    readTime: '약 25분 (전 5장 + 실전·부록)',
    addedDate: '2026-12-22',
    sourceTier: 'original',
    visualMotif: 'prism',
    badge: '원문 기반 · 데이터 시각화',
    summary:
      '백 번 싸워 백 번 이기는 게 아니라 "싸우지 않고 이기는" 전략의 원전. 5사 7계, 장기전의 경제학, 지피지기 2×2 매트릭스, 허실과 정보전까지 퍼블릭 도메인 원문을 8종 시각화로 풀어냈습니다.',
    tags: ['전략', '의사결정', '리스크관리', '정보전', '고전']
  },
  {
    slug: 'thinking-fast-and-slow',
    path: './thinking-fast-and-slow/',
    number: '003',
    title: '생각에 관한 생각',
    subtitle: 'Thinking, Fast and Slow',
    author: '대니얼 카너먼 (Daniel Kahneman)',
    year: '2011',
    categoryId: 'psychology',
    category: '심리 · 인지 · 행동',
    readTime: '약 28분 (전 5장 + 실전·부록)',
    addedDate: '2026-12-22',
    sourceTier: 'oss',
    visualMotif: 'waves',
    badge: '오픈소스 검증 · 데이터 시각화',
    summary:
      '빠른 직관(시스템 1)과 게으른 이성(시스템 2)은 어떻게 우리를 속일까? 닻 내림·린다 문제·전망 이론 4분면 매트릭스·손실 회피 시뮬레이터부터 출간 후 심리학 재현성 검증 성적표까지 한눈에 정리했습니다.',
    tags: ['인지편향', '행동경제학', '전망이론', '의사결정', '심리학']
  }
];
