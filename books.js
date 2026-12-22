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
    readTime: '약 45분 (전 6장 + 핵심 발췌·부록)',
    addedDate: '2026-12-22',
    sourceTier: 'original',
    visualMotif: 'prism',
    badge: '원문 기반 · 의역 심층판',
    featuredQuote:
      '백 번 싸워 백 번 이기는 것이 최선이 아니다. 칼을 뽑기 전에 차갑게 계산하고 먼저 정보를 손에 쥐어, 싸우지 않고도 상대가 물러서게 만드는 것이 최선이다.',
    summary:
      '전쟁을 부추기는 책이 아니라 헛된 죽음을 막으려는 전략 원전이다. 오왕 합려의 궁녀 시험과 은작산 죽간 출토에서 출발해 오사 칠계, 천 리 원정의 20대 1 군량 경제학, 클라우제비츠·마키아벨리 비교, 다섯 첩자(오간) 정보전까지 번역투 없는 우리말 의역으로 깊이 있게 풀어냈다.',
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
    readTime: '약 50분 (전 6장 + 핵심 발췌·부록)',
    addedDate: '2026-12-22',
    sourceTier: 'oss',
    visualMotif: 'waves',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '인간이 비합리적이라는 사실 자체는 새롭지 않다. 정말 중요한 발견은 우리의 오류가 우연이 아니라, 놀랄 만큼 체계적이고 예측 가능한 규칙을 따른다는 점이다.',
    summary:
      '우리는 스스로를 냉철한 계산기라 믿지만, 결정 대부분은 성급한 직관(시스템 1)이 먼저 내리고 게으른 이성(시스템 2)은 뒤늦게 변명을 덧붙일 뿐이다. 방망이와 공 문제, 린다의 결합 오류, 전망 이론 4분면, 두 자아의 갈등과 2011년 이후 심리학 재현성 검증까지 차분하고 명쾌한 의역 문체로 파고들었다.',
    tags: ['인지편향', '행동경제학', '전망이론', '의사결정', '심리학']
  },
  {
    slug: 'origin-of-species',
    path: './origin-of-species/',
    number: '004',
    title: '종의 기원',
    subtitle: 'On the Origin of Species (1859 First Edition)',
    author: '찰스 다윈 (Charles Darwin)',
    year: '1859',
    categoryId: 'science',
    category: '자연과학 · 우주 · 뇌',
    readTime: '약 45분 (전 6장 + 핵심 발췌·부록)',
    addedDate: '2026-12-22',
    sourceTier: 'original',
    visualMotif: 'helix',
    badge: '원문 기반 · 의역 심층판',
    featuredQuote:
      '그토록 단순한 시작에서 이토록 가장 아름답고 가장 경이로운 끝없는 형태들이 진화해 왔고 지금도 진화하고 있다는 이 생명관에는 장엄함이 깃들어 있다.',
    summary:
      '지구 위의 모든 생명은 따로따로 빚어져 내려온 고정된 조각품이 아니라, 작은 변이와 생존 경쟁, 유구한 시간이 맞물려 한 뿌리에서 뻗어 나온 생명의 나무다. 바위비둘기 논증과 코끼리 1,500만 마리 계산, 인간의 눈 반론 돌파, 멘델·DNA 현대 종합설까지 1859년 초판 원문을 유시민식 의역 문어체로 풀어냈다.',
    tags: ['진화론', '자연선택', '생물학', '과학고전', '유전학']
  }
];
