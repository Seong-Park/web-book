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
  },
  {
    slug: 'superintelligence',
    path: './superintelligence/',
    number: '005',
    title: '슈퍼인텔리전스',
    subtitle: 'Superintelligence: Paths, Dangers, Strategies (2014)',
    author: '닉 보스트롬 (Nick Bostrom)',
    year: '2014',
    categoryId: 'tech-ai',
    category: 'AI · 테크 · 미래학',
    readTime: '약 50분 (전 7장 + 핵심 발췌·부록)',
    addedDate: '2026-12-23',
    sourceTier: 'oss',
    visualMotif: 'circuit',
    badge: 'FHI 연구 검증 · 의역 심층판',
    featuredQuote:
      '지능 폭발이라는 전망 앞에서 우리 인간은 마치 폭탄을 손에 쥐고 장난치는 어린아이와 같다. 올빼미를 길들이는 지혜 없이 초지능을 깨우는 일은 인류 문명의 마지막 도박이 될 것이다.',
    summary:
      '인공지능이 인간의 지능을 아득히 뛰어넘는 날 인류는 어떻게 통제권을 지킬 것인가? 지능과 도덕의 무관함을 밝힌 직교성 명제, 종이클립의 악몽을 부르는 도구적 수렴 가설, 배신의 전환과 싱글턴 시나리오까지 옥스퍼드 FHI 닉 보스트롬의 명저를 유시민식 의역 문어체로 깊이 있게 풀어냈다.',
    tags: ['인공지능', '초지능', 'AI정렬', '실존적위험', '미래학']
  },
  {
    slug: 'relativity-einstein',
    path: './relativity-einstein/',
    number: '006',
    title: '상대성 이론: 특수 상대성 이론과 일반 상대성 이론',
    subtitle: 'Relativity: The Special and General Theory (1916)',
    author: '알베르트 아인슈타인 (Albert Einstein)',
    year: '1916',
    categoryId: 'science',
    category: '자연과학 · 우주 · 뇌',
    readTime: '약 45분 (전 6장 + 실전·부록)',
    addedDate: '2026-12-23',
    sourceTier: 'original',
    visualMotif: 'orbits',
    badge: '원문 기반 · 의역 심층판',
    featuredQuote:
      '선로 둑을 기준으로 삼을 때 동시에 일어난 두 사건은 기차를 기준으로 삼을 때는 동시가 아니며, 그 반대도 마찬가지다. 이것이 바로 동시성의 상대성이다. 모든 기준계는 저마다 고유한 시간을 지닌다.',
    summary:
      '빛의 속도가 누구에게나 일정하다면 절대 시간과 동시성은 무너진다. 베른 특허국 3등 기사의 기차와 벼락 사고실험, 시간 지연과 E=mc², 자유낙하하는 상자의 등가 원리와 1919년 에딩턴 개기일식 관측, 그리고 현대 우주론의 블랙홀과 중력파까지 아인슈타인이 직접 쓴 대중 해설서를 유시민식 의역 문어체로 깊이 있게 풀어냈다.',
    tags: ['상대성이론', '아인슈타인', '시공간', '물리학', '천문학']
  },
  {
    slug: 'influence-cialdini',
    path: './influence-cialdini/',
    number: '007',
    title: '설득의 심리학',
    subtitle: 'Influence: The Psychology of Persuasion (1984)',
    author: '로버트 치알디니 (Robert Cialdini)',
    year: '1984',
    categoryId: 'psychology',
    category: '심리 · 인지 · 행동',
    readTime: '약 45분 (전 6장 + 실전·부록)',
    addedDate: '2026-12-23',
    sourceTier: 'oss',
    visualMotif: 'waves',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '상호성의 빚진 마음, 굳어진 선택을 지키려는 일관성, 불안할 때 남의 눈치를 보는 사회적 증거까지—우리는 생각보다 훨씬 더 기계적인 신호에 휘둘리며 살아간다.',
    summary:
      '사람의 마음을 움직이는 6가지 보편적 법칙. 세일즈맨과 사이비 종교, 자선 모금과 중고차 매매 현장에 3년간 잠입 취재하며 밝혀낸 승낙의 심리학을 칠면조 박제 실험, 복사기 연구, 밀그램의 복종 실험과 함께 유시민식 의역 문어체로 깊이 있게 읽는다.',
    tags: ['설득', '심리학', '사회심리학', '행동과학', '의사결정']
  },
  {
    slug: 'wealth-of-nations',
    path: './wealth-of-nations/',
    number: '008',
    title: '국부론',
    subtitle: 'An Inquiry into the Nature and Causes of the Wealth of Nations (1776)',
    author: '애덤 스미스 (Adam Smith)',
    year: '1776',
    categoryId: 'economics',
    category: '경제 · 금융 · 자본',
    readTime: '약 50분 (전 6장 + 핵심 발췌·부록)',
    addedDate: '2026-12-23',
    sourceTier: 'original',
    visualMotif: 'scales',
    badge: '원문 기반 · 의역 심층판',
    featuredQuote:
      '국부의 원천은 금은보화가 아니라 국민의 연간 노동생산물이다. 우리가 저녁을 기대할 수 있는 것은 푸줏간 주인의 자비심 때문이 아니라 그들의 정당한 이익 추구 덕분이다.',
    summary:
      '1인 20개에서 10인 4만 8,000개로 치솟는 핀 공장의 기적과 인간의 교환 성향, 자연가격과 시장가격의 중력 법칙, 절약과 생산적 자본 축적, 그리고 책 전체에서 단 한 번 등장하는 보이지 않는 손의 진짜 진실과 국가의 3대 책무까지 1776년 원전을 유시민식 의역 문어체로 깊이 있게 풀어냈다.',
    tags: ['국부론', '애덤스미스', '분업', '보이지않는손', '경제학고전']
  },
  {
    slug: 'innovators-dilemma',
    path: './innovators-dilemma/',
    number: '009',
    title: '혁신 기업의 딜레마',
    subtitle: "The Innovator's Dilemma: When New Technologies Cause Great Firms to Fail (1997)",
    author: '클레이튼 크리스텐슨 (Clayton M. Christensen)',
    year: '1997',
    categoryId: 'business',
    category: '비즈니스 · 전략 · 혁신',
    readTime: '약 45분 (전 6장 + 핵심 발췌·부록)',
    addedDate: '2026-12-23',
    sourceTier: 'oss',
    visualMotif: 'prism',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '위대한 기업을 몰락으로 이끈 의사결정들은 당시 경영진이 내릴 수 있었던 가장 합리적이고 모범적인 결정들이었다. 그들은 잘못 경영해서 망한 게 아니라, 너무나 훌륭하게 경영했기 때문에 망했다.',
    summary:
      '고객의 목소리를 경청하고 가장 높은 수익률을 안겨 주는 제품에 자원을 집중하는 모범 경영이 왜 치명적인 몰락의 덫이 되는가? 14인치에서 3.5인치로 이어진 디스크 드라이브 산업의 격변과 뉴코어 철강사의 미니밀 진격 데이터를 바탕으로, 존속적 기술과 파괴적 기술의 궤적 차이 및 RPV 조직 분리 해법을 유시민식 의역 문어체로 깊이 있게 풀어냈다.',
    tags: ['파괴적혁신', '경영전략', '혁신기업의딜레마', '크리스텐슨', '조직역량']
  },
  {
    slug: 'guns-germs-and-steel',
    path: './guns-germs-and-steel/',
    number: '010',
    title: '총, 균, 쇠',
    subtitle: 'Guns, Germs, and Steel: The Fates of Human Societies (1997)',
    author: '재러드 다이아몬드 (Jared Diamond)',
    year: '1997',
    categoryId: 'history',
    category: '역사 · 지정학 · 문명',
    readTime: '약 45분 (전 6장 + 핵심 발췌·부록)',
    addedDate: '2026-12-23',
    sourceTier: 'oss',
    visualMotif: 'compass',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '민족마다 역사의 궤적이 서로 다르게 펼쳐진 까닭은 그들이 타고난 생물학적 차이 때문이 아니라, 그들이 살아간 환경의 차이 때문이었다.',
    summary:
      '백인은 수많은 화물을 가졌는데 왜 뉴기니인은 그러지 못했는가? 얄리의 질문에서 시작해 카하마르카의 충돌, 대륙의 동서 축선, 14종 대형 가축화의 안나 카레니나 법칙, 식량 잉여와 문자의 탄생, 그리고 아세모글루의 제도주의 반론까지 번역투 없는 유시민식 의역 문어체로 깊이 있게 풀어냈다.',
    tags: ['문명사', '지정학', '인류학', '진화생물학', '환경결정론']
  },
  {
    slug: 'meditations',
    path: './meditations/',
    number: '011',
    title: '명상록',
    subtitle: 'Meditations (Τὰ εἰς ἑαυτόν)',
    author: '마르쿠스 아우렐리우스 (Marcus Aurelius)',
    year: '서기 170~180년경',
    categoryId: 'philosophy',
    category: '철학 · 사상 · 사회',
    readTime: '약 50분 (전 7장 + 핵심 발췌·부록)',
    addedDate: '2026-12-23',
    sourceTier: 'original',
    visualMotif: 'pillar',
    badge: '원문 기반 · 의역 심층판',
    featuredQuote:
      '삶의 평온은 바깥 환경이 내 뜻대로 풀릴 때 찾아오는 것이 아니다. 통제할 수 없는 세상의 혼란을 겸허히 받아들이고, 오직 내가 온전히 다스릴 수 있는 내면의 생각과 태도에 집중할 때 흔들리지 않는 성채가 완성된다.',
    summary:
      '혹한의 다뉴브강 전선, 안토니누스 역병과 믿었던 장군의 반란 속에서 로마 황제가 자기 영혼을 단속하려 쓴 사적인 일기다. 에픽테토스의 통제 이분법에서 출발해 무례한 사람을 대하는 아침의 인지 재구성, 알렉산드로스도 흙으로 돌아간 시간의 찰나와 우주적 조감도, 메멘토 모리와 세계 시민의 의무까지 번역투 없는 유시민식 의역 문어체로 깊이 있게 풀어냈다.',
    tags: ['스토아철학', '마음챙김', '인지재구성', '메멘토모리', '고전']
  },
  {
    slug: 'why-we-sleep',
    path: './why-we-sleep/',
    number: '012',
    title: '우리는 왜 잠을 자야 할까',
    subtitle: 'Why We Sleep: Unlocking the Power of Sleep and Dreams (2017)',
    author: '매튜 워커 (Matthew Walker)',
    year: '2017',
    categoryId: 'health',
    category: '건강 · 의학 · 생명',
    readTime: '약 45분 (전 6장 + 실전 가이드·부록)',
    addedDate: '2026-12-23',
    sourceTier: 'oss',
    visualMotif: 'leaf',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '만약 잠이 생물학적으로 절대적인 기능을 수행하지 않는다면, 그것은 진화 과정이 저지른 가장 거대한 실수다.',
    summary:
      '수면은 게으름뱅이의 낭비가 아니라 인류가 진화의 시험대 위에서 살아남기 위해 빚어낸 가장 정교한 생체 유지 장치다. 교차상핵 시계와 아데노신 수면 압력, 깊은 NREM 서파의 뇌 속 글림프계 청소, REM 꿈의 감정 치유와 창의성, 서머타임 1시간 박탈과 심근경색 24% 급증의 충격, 수면유도제 마취의 한계까지 유시민식 의역 문어체로 깊이 있게 풀어냈다.',
    tags: ['수면과학', '뇌과학', '신경생리학', '면역계', '건강']
  },
  {
    slug: 'mythical-man-month',
    path: './mythical-man-month/',
    number: '013',
    title: '맨머스 미신: 소프트웨어 공학에 관한 에세이',
    subtitle: 'The Mythical Man-Month: Essays on Software Engineering (1975)',
    author: '프레더릭 브룩스 (Frederick P. Brooks Jr.)',
    year: '1975',
    categoryId: 'engineering',
    category: '소프트웨어 · 시스템 · 수학',
    readTime: '약 45분 (전 7장 + 핵심 발췌·부록)',
    addedDate: '2026-12-23',
    sourceTier: 'oss',
    visualMotif: 'matrix',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '지체되는 소프트웨어 프로젝트에 인력을 더 투입하는 것은 불에 기름을 붓는 일과 같다. 프로젝트를 오히려 더 늦출 뿐이다.',
    summary:
      '사람과 개월 수는 서로 맞바꿀 수 없다. 아홉 여성이 한 달 만에 아기를 낳을 수 없듯 소프트웨어에는 결코 단축할 수 없는 본질적 숙성 시간이 요구된다. IBM OS/360 개발 참사, 브룩스의 법칙과 의사소통 경로(n(n-1)/2)의 폭발, 개념적 무결성을 지키는 외과의사 팀, 두 번째 시스템 증후군, 그리고 은총알의 부재와 현대 애자일의 씨앗까지 유시민식 의역 문어체로 깊이 있게 읽는다.',
    tags: ['소프트웨어공학', '브룩스의법칙', '시스템아키텍처', '프로젝트관리', '애자일']
  },
  {
    slug: 'design-of-everyday-things',
    path: './design-of-everyday-things/',
    number: '014',
    title: '디자인과 인간 심리',
    subtitle: 'The Design of Everyday Things (1988/2013)',
    author: '도널드 노먼 (Don Norman)',
    year: '1988',
    categoryId: 'culture-design',
    category: '디자인 · 건축 · 미디어',
    readTime: '약 40분 (전 6장 + 실전·부록)',
    addedDate: '2026-12-23',
    sourceTier: 'oss',
    visualMotif: 'grid',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '일상의 물건을 다루다 쩔쩔맬 때 부끄러워할 필요는 없다. 잘못은 사용자의 우둔함이 아니라 인간의 인지 심리를 거스른 나쁜 디자인에 있다.',
    summary:
      '밀어야 할지 당겨야 할지 헷갈리는 문은 누구의 잘못인가? 노먼 도어부터 7단계 행동 사이클, 슬립과 착오, 되돌리기(Undo)와 인간 중심 디자인(HCD) 5대 원칙까지 유시민식 의역 문어체로 깊이 있게 읽는다.',
    tags: ['UX디자인', '인지과학', '인간공학', 'HCD', '도널드노먼']
  }
];
