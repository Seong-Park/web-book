/* ==========================================================================
   웹북 서재 카탈로그 (books.js)
   새 책을 추가할 때:
   1) 새 폴더 생성 (예: /book-2/)
   2) 아래 BOOKS 배열에 객체 1개만 추가하면 서재에 자동 표시됩니다!
   ========================================================================== */

window.LIBRARY_BOOKS = [
  {
    slug: 'singularity',
    path: './singularity/',
    number: '01',
    title: '마침내 특이점이 시작된다',
    subtitle: 'The Singularity Is Nearer: When We Merge with AI',
    author: '레이 커즈와일 (Ray Kurzweil)',
    category: 'AI · 미래학',
    readTime: '약 45분 (전 8장 + 부록)',
    cover: './singularity/assets/images/cover.jpg',
    badge: 'Nano Banana 3 일러스트 · 인터랙티브',
    summary:
      'AI가 인간을 지배하는 게 아니라 우리와 하나로 합쳐진다면? 수확 가속의 법칙, 2029 AGI, 2045 특이점, 혈관 속 나노봇과 수명 탈출 속도까지 누구나 이해할 수 있는 쉬운 구어체로 풀어낸 첫 번째 웹북입니다.',
    tags: ['AI', '특이점', '미래학', '나노봇', '수명연장']
  }
];
