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
  },
  {
    slug: 'master-algorithm',
    path: './master-algorithm/',
    number: '015',
    title: '마스터 알고리즘: 머신러닝은 어떻게 모든 것을 바꾸는가',
    subtitle: 'The Master Algorithm: How the Quest for the Ultimate Learning Machine Will Remake Our World (2015)',
    author: '페드로 도밍고스 (Pedro Domingos)',
    year: '2015',
    categoryId: 'tech-ai',
    category: 'AI · 테크 · 미래학',
    readTime: '약 45분 (전 7장 + 핵심 발췌·부록)',
    addedDate: '2026-12-24',
    sourceTier: 'oss',
    visualMotif: 'orbit',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '세상에 존재하는 모든 지식, 그리고 인류가 앞으로 발견할 모든 지식은 단 하나의 보편적 학습 알고리즘으로 데이터로부터 유도될 수 있다.',
    summary:
      '컴퓨터에 명령어를 일일이 코딩하던 시대를 지나, 데이터가 스스로 프로그램을 짜내는 머신러닝의 시대가 열렸다. 기호주의(역연역법), 연결주의(역전파), 진화주의(유전 프로그래밍), 베이즈주의(확률 갱신), 유추주의(서포트 벡터 머신)라는 5대 학파의 오랜 쟁투를 해부하고, 논리와 신경망, 확률을 단 하나의 수학적 틀로 아우르는 마르코프 논리 네트워크와 마스터 알고리즘의 비전을 유시민식 의역 문어체로 깊이 있게 읽는다.',
    tags: ['머신러닝', '인공지능', '마스터알고리즘', '딥러닝', '컴퓨터과학']
  },
  {
    slug: 'selfish-gene',
    path: './selfish-gene/',
    number: '016',
    title: '이기적 유전자',
    subtitle: 'The Selfish Gene (1976 / 30th Anniversary Edition)',
    author: '리처드 도킨스 (Richard Dawkins)',
    year: '1976',
    categoryId: 'science',
    category: '자연과학 · 우주 · 뇌',
    readTime: '약 50분 (전 7장 + 핵심 발췌·부록)',
    addedDate: '2026-12-24',
    sourceTier: 'oss',
    visualMotif: 'constellation',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '우리는 유전자의 기계로 만들어졌고 밈의 기계로 교화되었다. 그러나 우리에게는 우리의 창조자에게 반역할 수 있는 힘이 있다. 지구상에서 오직 인간만이 이기적 유전자의 독재에 맞서 싸울 수 있다.',
    summary:
      '사람은 왜 존재하는가? 다윈의 자연선택을 유전자 단위로 깊숙이 파고들어 생물학의 지평을 뒤흔든 20세기 고전이다. 40억 년 전 원시 수프와 불멸의 코일, 메이너드 스미스의 매-비둘기 게임과 ESS, 해밀턴의 규칙(rB > C)과 일벌의 75% 근친도, 그리고 문화적 복제자 밈(Meme)과 인간의 반역까지 번역투 없는 유시민식 의역 문어체로 깊이 있게 풀어냈다.',
    tags: ['진화생물학', '이기적유전자', '도킨스', '게임이론', '밈']
  },
  {
    slug: 'power-of-habit',
    path: './power-of-habit/',
    number: '017',
    title: '습관의 힘',
    subtitle: 'The Power of Habit: Why We Do What We Do in Life and Business (2012)',
    author: '찰스 두히그 (Charles Duhigg)',
    year: '2012',
    categoryId: 'psychology',
    category: '심리 · 인지 · 행동',
    readTime: '약 45분 (전 7장 + 실전 가이드·부록)',
    addedDate: '2026-12-24',
    sourceTier: 'oss',
    visualMotif: 'waves',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '우리가 매일 내리는 결정의 40% 이상은 이성적 판단이 아니라 무의식적인 습관이다. 신호·반복행동·보상의 삼각 고리를 장악하는 사람만이 삶과 조직의 경로를 바꾼다.',
    summary:
      '기억을 잃은 사내 유진 폴리와 MIT 쥐 미로 실험이 밝혀낸 기저핵의 비밀부터 알코아를 5배 성장시킨 폴 오닐의 핵심 습관, 스타벅스 바리스타의 감정 통제 루틴(LATTE 법칙), 타깃의 임신 예측 알고리즘, 그리고 나쁜 습관을 해체하는 4단계 실전 행동 지침까지 유시민식 의역 문어체로 깊이 있게 풀어냈다.',
    tags: ['습관', '행동과학', '기저핵', '의지력', '루틴']
  },
  {
    slug: 'capital-in-the-twenty-first-century',
    path: './capital-in-the-twenty-first-century/',
    number: '018',
    title: '21세기 자본',
    subtitle: 'Capital in the Twenty-First Century (2013)',
    author: '토마 피케티 (Thomas Piketty)',
    year: '2013',
    categoryId: 'economics',
    category: '경제 · 금융 · 자본',
    readTime: '약 50분 (전 7장 + 핵심 발췌·부록)',
    addedDate: '2026-12-24',
    sourceTier: 'oss',
    visualMotif: 'strata',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '자본수익률(r)이 경제성장률(g)을 앞지르는 한, 과거에 축적된 부는 노동으로 얻는 소득을 언제나 압도한다. 민주주의가 자본을 투명하게 규제하지 않는다면 우리는 다시 19세기 세습 자본주의의 늪으로 되돌아간다.',
    summary:
      '300년의 방대한 세무 기록이 밝힌 불평등의 본원적 동학! 자본수익률(r)과 경제성장률(g)의 역사적 격차, 20세기 중반 평등이라는 거대한 착시, 발자크 소설 속 라스티냐크의 딜레마, 슈퍼경영자의 지대 추구와 글로벌 누진 자본세 처방까지 번역투 없는 유시민식 의역 문어체로 깊이 있게 읽는다.',
    tags: ['토마피케티', '불평등', '자본론', '세습자본주의', '글로벌자본세']
  },
  {
    slug: 'zero-to-one',
    path: './zero-to-one/',
    number: '019',
    title: '제로 투 원: 스탠퍼드 대학교의 전설적인 창업 강의',
    subtitle: 'Zero to One: Notes on Startups, or How to Build the Future (2014)',
    author: '피터 틸 (Peter Thiel with Blake Masters)',
    year: '2014',
    categoryId: 'business',
    category: '비즈니스 · 전략 · 혁신',
    readTime: '약 45분 (전 7장 + 핵심 발췌·부록)',
    addedDate: '2026-12-24',
    sourceTier: 'oss',
    visualMotif: 'prism',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '행복한 기업은 모두 다르다. 저마다 독점적 가치를 창출했기 때문이다. 반면 불행한 기업은 모두 똑같다. 출혈 경쟁에서 벗어나지 못했기 때문이다.',
    summary:
      '남의 성공 방식을 모방해 1을 n으로 늘리는 수평적 세계화로는 한계에 부딪힌다. 완전경쟁의 함정과 창조적 독점의 가치, 벤처 투자를 지배하는 거듭제곱 법칙, 숨겨진 비밀을 찾는 법, 라스트 무버 어드밴티지, 기계와 인간의 상호 보완, 그리고 스타트업 7대 질문 체크리스트까지 유시민식 의역 문어체로 깊이 있게 풀어냈다.',
    tags: ['스타트업', '피터틸', '창조적독점', '거듭제곱법칙', '비즈니스전략']
  },
  {
    slug: 'sapiens',
    path: './sapiens/',
    number: '020',
    title: '사피엔스: 유인원에서 사이보그까지, 인간 역사의 대담하고 위대한 질문',
    subtitle: 'Sapiens: A Brief History of Humankind (2011/2014)',
    author: '유발 하라리 (Yuval Noah Harari)',
    year: '2011',
    categoryId: 'history',
    category: '역사 · 지정학 · 문명',
    readTime: '약 50분 (전 7장 + 핵심 발췌·부록)',
    addedDate: '2026-12-24',
    sourceTier: 'oss',
    visualMotif: 'arch',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '별 볼 일 없던 유인원 사피엔스가 지구의 지배자가 된 비결은 신화와 법인, 화폐와 국가처럼 눈에 보이지 않는 허구를 믿고 대규모로 협력하는 놀라운 능력에 있었다.',
    summary:
      '우리는 어떻게 나약한 유인원에서 지구의 주인이 되었는가? 7만 년 전 인지혁명이 빚어낸 상상의 질서부터, 밀이 인간을 길들였다는 농업혁명의 덫, 화폐·제국·종교의 3대 보편 질서, 그리고 과학혁명과 자본주의를 거쳐 스스로 신이 되려는 호모 데우스의 문턱까지 유시민식 의역 문어체로 깊이 있게 읽는다.',
    tags: ['문명사', '인지혁명', '상상질서', '농업혁명', '유발하라리']
  },
  {
    slug: 'on-liberty-mill',
    path: './on-liberty-mill/',
    number: '021',
    title: '자유론',
    subtitle: 'On Liberty (1859)',
    author: '존 스튜어트 밀 (John Stuart Mill)',
    year: '1859',
    categoryId: 'philosophy',
    category: '철학 · 사상 · 사회',
    readTime: '약 45분 (전 7장 + 핵심 발췌·부록)',
    addedDate: '2026-12-24',
    sourceTier: 'original',
    visualMotif: 'compass',
    badge: '원전 대조 · 의역 심층판',
    featuredQuote:
      '문명사회에서 개인의 자유에 간섭할 수 있는 유일한 근거는 오직 타인에게 가해지는 피해를 막는 일뿐이다. 자기 자신에 대해, 곧 자신의 몸과 마음에 대해 개인은 주권자다.',
    summary:
      '인간 사회가 개인의 자유를 억압할 수 있는 유일한 경계선은 어디인가? 위해 원칙과 자기관련 행위의 사적 자치, 법률보다 무서운 다수의 폭정과 관습의 독재, 단 한 사람의 반론도 침묵시켜서는 안 되는 3대 논증, 인간은 기계가 아니라 나무라는 개별성의 가치, 그리고 후견주의 관료제의 위험까지 유시민식 의역 문어체로 깊이 있게 읽는다.',
    tags: ['자유론', '존스튜어트밀', '위해원칙', '다수의폭정', '개별성', '표현의자유']
  },
  {
    slug: 'emperor-of-all-maladies',
    path: './emperor-of-all-maladies/',
    number: '022',
    title: '암: 만병의 황제의 역사',
    subtitle: 'The Emperor of All Maladies: A Biography of Cancer (2010)',
    author: '싯다르타 무케르지 (Siddhartha Mukherjee)',
    year: '2010',
    categoryId: 'health',
    category: '건강 · 의학 · 생명',
    readTime: '약 50분 (전 7장 + 핵심 발췌·부록)',
    addedDate: '2026-12-24',
    sourceTier: 'oss',
    visualMotif: 'helix',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '암은 우리 자신의 일그러진 거울이다. 암세포는 정상 세포보다 더 잘 자라고, 더 끈질기게 살아남으며, 더 완벽하게 진화한다.',
    summary:
      '암은 외부에서 침입한 이민족이 아니라 정상 세포의 생존과 분열 본능이 비틀린 내면의 복제품이다. 시드니 파버의 엽산 길항제와 백혈병 첫 관해, 홀스테드의 비극적 근치 유방절제술과 버나드 피셔의 무작위 대조시험, 메리 래스커의 암과의 전쟁, 발암유전자와 p53의 발견, 그리고 글리벡 표적치료와 공존의 지혜까지 유시민식 의역 문어체로 깊이 있게 읽는다.',
    tags: ['암의역사', '종양학', '분자생물학', '의학사', '유전체학']
  },
  {
    slug: 'clean-code',
    path: './clean-code/',
    number: '023',
    title: '클린 코드: 애자일 소프트웨어 장인 정신',
    subtitle: 'Clean Code: A Handbook of Agile Software Craftsmanship (2008)',
    author: '로버트 C. 마틴 (Robert C. Martin)',
    year: '2008',
    categoryId: 'engineering',
    category: '소프트웨어 · 시스템 · 수학',
    readTime: '약 45분 (전 7장 + 실전 가이드·부록)',
    addedDate: '2026-12-24',
    sourceTier: 'oss',
    visualMotif: 'grid',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '나중은 결코 오지 않는다. 마감 압박을 핑계로 나쁜 코드를 방치하는 순간 르블랑의 법칙이 작동하여 생산성은 바닥으로 곤두박질친다.',
    summary:
      '나쁜 코드가 어떻게 회사를 무너뜨리는지 생생한 비극에서 출발해 르블랑의 법칙, 의도를 밝히는 이름 짓기, 한 가지만 하는 작은 함수, 주석이라는 실패의 고백, null 방지와 경계 보호, 그리고 FIRST 단위 테스트와 보이즈카우트 규칙까지 유시민식 의역 문어체로 깊이 있게 읽는다.',
    tags: ['클린코드', '소프트웨어장인정신', '리팩터링', '단위테스트', '애자일']
  },
  {
    slug: 'tufte-visual-display',
    path: './tufte-visual-display/',
    number: '024',
    title: '양적 정보의 시각적 표시',
    subtitle: 'The Visual Display of Quantitative Information (1983)',
    author: '에드워드 터프티 (Edward Tufte)',
    year: '1983',
    categoryId: 'culture-design',
    category: '디자인 · 건축 · 미디어',
    readTime: '약 40분 (전 7장 + 실전 가이드·부록)',
    addedDate: '2026-12-24',
    sourceTier: 'oss',
    visualMotif: 'bauhaus',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '그래픽의 본령은 데이터를 화려하게 치장하는 데 있지 않다. 정보를 전하지 않는 모든 군더더기를 지워내고 숫자가 스스로 말하게 만드는 데 있다.',
    summary:
      '현대 통계 시각화의 문법을 바꾼 에드워드 터프티의 기념비적 고전이다. 데이터 잉크 비율의 법칙, 망막을 어지럽히는 차트정크와 3D 오리 장식의 추방, 수치를 왜곡하는 거짓 계수(Lie Factor) 공식, 역사상 최고의 그래픽인 미나르의 나폴레옹 원정 지도와 존 스노의 콜레라 지도, 초소형 고밀도 스파크라인까지 유시민식 의역 문어체로 깊이 있게 읽는다.',
    tags: ['데이터시각화', '에드워드터프티', '정보디자인', '차트정크', '스파크라인']
  },
  {
    slug: 'weapons-of-math-destruction',
    path: './weapons-of-math-destruction/',
    number: '025',
    title: '대량살상 수학무기',
    subtitle: 'Weapons of Math Destruction: How Big Data Increases Inequality and Threatens Democracy (2016)',
    author: '캐시 오닐 (Cathy O\'Neil)',
    year: '2016',
    categoryId: 'tech-ai',
    category: 'AI · 테크 · 미래학',
    readTime: '약 45분 (전 7장 + 핵심 발췌·부록)',
    addedDate: '2026-12-25',
    sourceTier: 'oss',
    visualMotif: 'matrix',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '수학적 모델은 신의 뜻이나 절대적 진리가 아니다. 수학이라는 언어로 표현된 누군가의 주관적인 의견일 뿐이다.',
    summary:
      '빅데이터 알고리즘은 객관적 진리인가, 불평등을 고착화하는 무기인가? 하버드 수학 박사이자 월가 퀀트 출신 캐시 오닐이 고발하는 대량살상 수학무기(WMD)의 3대 속성(불투명성·확장성·피해)부터 워싱턴 DC 교사 해고 사태, 범죄 예측 치안의 함정과 컨슈머 리포트 자동차 보험료 역전, 채용 AI의 차별, 알고리즘 감사와 데이터 히포크라테스 선서까지 유시민식 의역 문어체로 깊이 있게 읽는다.',
    tags: ['빅데이터', '알고리즘윤리', 'AI불평등', '데이터과학', '사회학']
  },
  {
    slug: 'cosmos-sagan',
    path: './cosmos-sagan/',
    number: '026',
    title: '코스모스',
    subtitle: 'Cosmos (1980)',
    author: '칼 세이건 (Carl Sagan)',
    year: '1980',
    categoryId: 'science',
    category: '자연과학 · 우주 · 뇌',
    readTime: '약 50분 (전 6장 + 성찰·부록)',
    addedDate: '2026-12-25',
    sourceTier: 'oss',
    visualMotif: 'orbit',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '코스모스는 과거에도 있었고 현재에도 있으며 미래에도 있을 그 모든 것이다. 우리는 별의 잔해에서 태어난 존재이며, 우주가 자기 자신을 이해하기 위해 빚어낸 사유의 기관이다.',
    summary:
      '인류는 광활한 우주의 바닷가에 선 작은 모래알에 지나지 않지만, 스스로를 사유하고 우주를 탐구하는 경이로운 생명이다. 138억 년 우주 달력의 마지막 10초에 등장한 인간, 에라토스테네스의 그림자 막대기와 케플러의 8분 오차, 보이저 골든 레코드와 드레이크 방정식, 그리고 헛소리 탐지 키트까지 번역투 없는 유시민식 의역 문어체로 깊이 있게 풀어냈다.',
    tags: ['우주과학', '천문학', '칼세이건', '과학적회의주의', '창백한푸른점']
  },
  {
    slug: 'nudge',
    path: './nudge/',
    number: '027',
    title: '넛지: 똑똑한 선택을 이끄는 힘',
    subtitle: 'Nudge: Improving Decisions About Health, Wealth, and Happiness (2008)',
    author: '리처드 탈러 & 캐스 선스타인 (Richard H. Thaler & Cass R. Sunstein)',
    year: '2008',
    categoryId: 'psychology',
    category: '심리 · 인지 · 행동',
    readTime: '약 40분 (전 6장 + 실전·부록)',
    addedDate: '2026-12-25',
    sourceTier: 'oss',
    visualMotif: 'waves',
    badge: '행동경제학 · 데이터 시각화',
    featuredQuote:
      '중립적인 선택 설계란 세상 어디에도 존재하지 않는다. 금지하거나 강요하지 않고도 배치를 살짝 바꾸는 것만으로 사람들을 더 나은 삶으로 이끌 수 있다.',
    summary:
      '인간은 경제학 교과서 속 완벽한 이콘이 아니라 호머 심슨에 가깝다. 카페테리아의 음식 배치부터 오스트리아 장기기증 등록률 99%의 기본값 비밀, 퇴직연금 저축률을 4배 끌어올린 SMarT 프로그램, 암스테르담 공항 소변기의 가짜 파리와 다크 패턴을 막는 윤리적 방어선까지 유시민식 의역 문어체로 깊이 있게 읽는다.',
    tags: ['행동경제학', '선택설계', '기본값', '자유주의적개입주의', '인지편향']
  },
  {
    slug: 'das-kapital',
    path: './das-kapital/',
    number: '028',
    title: '자본론: 정치경제학 비판',
    subtitle: 'Das Kapital: Kritik der politischen Ökonomie (1867)',
    author: '카를 마르크스 (Karl Marx)',
    year: '1867',
    categoryId: 'economics',
    category: '경제 · 금융 · 자본',
    readTime: '약 40분 (전 6장 + 실전·부록)',
    addedDate: '2026-12-25',
    sourceTier: 'original',
    visualMotif: 'scales',
    badge: '원문 기반 · 의역 심층판',
    featuredQuote:
      '자본주의적 생산양식이 지배하는 사회의 부는 거대한 상품의 집적으로 나타나며, 개개의 상품은 이러한 부의 기본 형태로 나타난다.',
    summary:
      '세포와도 같은 상품의 이중성과 화폐의 자본화, 노동력 착취의 비밀과 기계 대공업의 소외를 낱낱이 파헤친 카를 마르크스의 불멸의 고전. 잉여가치의 원천과 자본의 운동 법칙을 유시민식 의역 문어체로 깊이 있게 풀어냈다.',
    tags: ['마르크스', '자본론', '노동가치론', '잉여가치', '정치경제학']
  },
  {
    slug: 'practice-of-management',
    path: './practice-of-management/',
    number: '029',
    title: '경영의 실제',
    subtitle: 'The Practice of Management (1954)',
    author: '피터 드러커 (Peter F. Drucker)',
    year: '1954',
    categoryId: 'business',
    category: '비즈니스 · 전략 · 혁신',
    readTime: '약 45분 (전 7장 + 핵심 발췌·부록)',
    addedDate: '2026-12-25',
    sourceTier: 'oss',
    visualMotif: 'prism',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '기업의 목적을 정의하는 유효한 설명은 오직 하나뿐이다. 바로 고객을 창조하는 일이다. 마케팅과 혁신만이 성과를 낳고, 나머지 모든 활동은 비용일 뿐이다.',
    summary:
      '경영은 단순한 돈벌이 기술이나 기계식 행정 관리가 아니라 인간과 사회를 작동시키는 실천적 인문학이다. 이윤 극대화 도그마를 넘어선 고객의 창조, 공급자 시각을 깨뜨리는 사명의 질문, 감시와 통제를 대체하는 목표관리와 자기통제(MBO), 기능적 전문가주의를 경계하는 세 석공의 우화, 그리고 포드의 독단에 맞선 GM 알프레드 슬론의 연방적 분권화까지 피터 드러커 경영 사상의 원천을 유시민식 의역 문어체로 깊이 있게 읽는다.',
    tags: ['경영학', '피터드러커', '목표관리', 'MBO', '고객창조', '분권화', '리더십']
  },
  {
    slug: 'prisoners-of-geography',
    path: './prisoners-of-geography/',
    number: '030',
    title: '지리의 힘',
    subtitle: 'Prisoners of Geography: Ten Maps That Explain Everything About the World (2015)',
    author: '팀 마샬 (Tim Marshall)',
    year: '2015',
    categoryId: 'history',
    category: '역사 · 지정학 · 문명',
    readTime: '약 50분 (전 7장 + 핵심 발췌·부록)',
    addedDate: '2026-12-25',
    sourceTier: 'oss',
    visualMotif: 'compass',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '우리가 사는 세상을 움직이는 지도자들은 이념이나 기술의 발전으로 모든 한계를 뛰어넘었다고 믿고 싶어 한다. 그러나 그들이 어떤 정치를 펴든, 결국 산맥과 강과 바다라는 지리의 차가운 쇠창살에 갇힌 죄수일 뿐이다.',
    summary:
      '국가 지도자의 이념보다 질긴 것은 발밑에 놓인 산맥과 강의 숙명이다. 2,000km 북유럽 평원의 방어 취약성과 크림반도 부동항에 얽힌 러시아의 콤플렉스, 아시아의 수탑 티베트와 제1도련선 돌파에 나선 중국, 양대 대양과 2만 5천 km 미시시피 수운망의 축복을 누리는 미국, 사이크스-피코 협정이 찢어놓은 중동의 비극, 그리고 분절된 지형이 빚어낸 유럽의 국민국가 경쟁까지 유시민식 의역 문어체로 깊이 있게 읽는다.',
    tags: ['지정학', '세계사', '국제정치', '지리의힘', '팀마샬']
  },
  {
    slug: 'social-contract',
    path: './social-contract/',
    number: '031',
    title: '사회계약론',
    subtitle: 'Du contrat social; ou, Principes du droit politique (1762)',
    author: '장 자크 루소 (Jean-Jacques Rousseau)',
    year: '1762',
    categoryId: 'philosophy',
    category: '철학 · 사상 · 사회',
    readTime: '약 45분 (전 7장 + 실전 가이드·부록)',
    addedDate: '2026-12-25',
    sourceTier: 'original',
    visualMotif: 'pillar',
    badge: '원전 완역 대조 · 의역 심층판',
    featuredQuote:
      '인간은 자유롭게 태어났으나 어디서나 쇠사슬에 묶여 있다. 정당한 권위는 오직 자유로운 합의에서 비롯되며, 스스로 만든 법에 복종하는 자만이 진정한 자유를 누린다.',
    summary:
      '왕권신수설과 봉건 신분제의 어둠을 찢고 주권재민의 횃불을 밝힌 장 자크 루소의 불멸의 원전이다. 자연 상태의 평화에서 사유재산과 불평등의 족쇄로 떨어진 인류의 비극, 사리사욕의 총합인 전체의지와 공동선을 지향하는 일반의지의 엄격한 구별, 주권의 양도 불가능성과 대의제의 함정, 그리고 권력의 필연적 부패를 막는 주권자 시민의 실천 지침까지 유시민식 의역 문어체로 깊이 있게 읽는다.',
    tags: ['사회계약론', '루소', '일반의지', '주권재민', '정치철학']
  },
  {
    slug: 'being-mortal',
    path: './being-mortal/',
    number: '032',
    title: '어떻게 죽을 것인가',
    subtitle: 'Being Mortal: Medicine and What Matters in the End (2014)',
    author: '아툴 가완디 (Atul Gawande)',
    year: '2014',
    categoryId: 'health',
    category: '건강 · 의학 · 생명',
    readTime: '약 35분 (전 7장 + 실전·부록)',
    addedDate: '2026-12-25',
    sourceTier: 'oss',
    visualMotif: 'leaf',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '우리의 궁극적 목표는 좋은 죽음이 아니라 마지막 순간까지 존엄한 삶을 사는 것이다.',
    summary:
      '외과의사 아툴 가완디가 파헤친 현대 의학의 맹점과 노화의 필연성. 무의미한 연명 치료의 감옥에서 벗어나 마지막 순간까지 인간으로서의 자율성과 품격을 지켜내는 길을 밝힌다.',
    tags: ['호스피스', '노인의학', '연명의료', '존엄한죽음', '돌봄의철학']
  },
  {
    slug: 'programming-pearls',
    path: './programming-pearls/',
    number: '033',
    title: '생각하는 프로그래밍',
    subtitle: 'Programming Pearls (1986/1999)',
    author: '존 벤틀리 (Jon Bentley)',
    year: '1986',
    categoryId: 'engineering',
    category: '소프트웨어 · 시스템 · 수학',
    readTime: '약 45분 (전 7장 + 실전·부록)',
    addedDate: '2026-12-25',
    sourceTier: 'oss',
    visualMotif: 'layers',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '최고의 소프트웨어 엔지니어는 키보드를 두드리기 전에 먼저 문제를 깊이 응시한다. 올바른 자료구조의 선택과 수학적 직관, 그리고 뒤통수 계산이 수천 줄의 복잡한 코드보다 훨씬 강력하다.',
    summary:
      '벨 연구소의 전설적 컴퓨터 과학자 존 벤틀리가 정리한 프로그래밍의 불멸의 고전. 1MB 메모리 제약을 뚫은 비트 벡터 정렬부터, 배열을 세 번 뒤집는 삼단 반전 회전, 페르미 추정을 활용한 뒤통수 계산, 그리고 90%의 프로그래머가 실수하는 이진 탐색의 엄밀한 루프 불변성 논증까지 생각하는 엔지니어의 참된 문제 해결 미학을 유시민식 의역 문어체로 깊이 있게 풀어낸다.',
    tags: ['알고리즘', '자료구조', '페르미추정', '소프트웨어공학', '벨연구소', '성능최적화']
  },
  {
    slug: 'understanding-media',
    path: './understanding-media/',
    number: '034',
    title: '미디어의 이해: 인간의 확장',
    subtitle: 'Understanding Media: The Extensions of Man (1964)',
    author: '마셜 매클루언 (Marshall McLuhan)',
    year: '1964',
    categoryId: 'culture-design',
    category: '디자인 · 건축 · 미디어',
    readTime: '약 45분 (전 7장 + 핵심 발췌·부록)',
    addedDate: '2026-12-25',
    sourceTier: 'oss',
    visualMotif: 'grid',
    badge: '오픈소스 검증 · 의역 심층판',
    featuredQuote:
      '진짜 메시지는 그릇에 담긴 내용물이 아니라, 그 그릇이 인간의 감각 비율과 사회 관계망을 어떻게 송두리째 뒤바꾸어 놓는가에 있다.',
    summary:
      '내용이라는 달콤한 고깃덩어리에 취해 기술의 형식이 뇌를 개조하는 본질을 잊지 마라. "미디어는 메시지다"라는 불멸의 선언부터 핫&쿨 미디어, 나르키소스식 신체 절단과 마비, 인쇄술이 낳은 선형적 인간과 민족주의, 전파망이 불러온 지구촌의 재부족화와 AI 시대 감각 주권 수호 5대 지침까지 유시민식 의역 문어체로 깊이 있게 풀어냈다.',
    tags: ['미디어의이해', '마셜매클루언', '미디어생태학', '지구촌', '커뮤니케이션']
  }
];
