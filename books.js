/* ==========================================================================
   웹북 서재 카탈로그 (books.js)
   - 10대 정보전달 논픽션 카테고리 (window.LIBRARY_CATEGORIES)
   - 전체 웹북 목록 (window.LIBRARY_BOOKS)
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
    featuredQuote:
      'AI는 인간을 대체하는 침략자가 아니라, 우리 뇌와 하나로 연결되어 인간의 지능과 수명을 수백만 배로 확장하는 다음 진화 단계다.',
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
    readTime: '약 35분 (전 6장 + 실전·부록)',
    addedDate: '2026-12-22',
    sourceTier: 'original',
    visualMotif: 'prism',
    badge: '원문 기반 · 데이터 시각화',
    featuredQuote:
      '백 번 싸워 백 번 이기는 것이 최선이 아니다. 싸우지 않고 상대의 저항 의지를 꺾는 것이야말로 최선 중의 최선이다.',
    summary:
      '싸워서 이기는 기술이 아니라 "이기고 나서 싸우는" 전략의 원전이다. 사마천 《사기》의 궁녀 훈련 일화, 오사 칠계, 장기전의 경제학, 지피지기 2×2 매트릭스, 장수오위, 구지(九地)의 심리학, 정보전까지 퍼블릭 도메인 원문을 심층 해설했다.',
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
    readTime: '약 45분 (전 6장 + 실전·부록)',
    addedDate: '2026-12-22',
    sourceTier: 'oss',
    visualMotif: 'waves',
    badge: '오픈소스 검증 · 데이터 시각화',
    featuredQuote:
      '우리의 뇌는 빠진 증거를 묻지 않는다. 눈앞에 보이는 몇 조각만으로 완벽한 이야기를 지어내고 그 확신에 취한다.',
    summary:
      '빠른 직관(시스템 1)과 게으른 이성(시스템 2)은 어떻게 인간을 속이는가. 택시 기저율·아시아 질병 프레이밍·머그컵 보유 효과·내시경 기억 실험·전망 이론 4분면과 출간 후 심리학 재현성 검증 성적표까지 깊이 있게 정리했다.',
    tags: ['인지편향', '행동경제학', '전망이론', '의사결정', '심리학']
  }
];
