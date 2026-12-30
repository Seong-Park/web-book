/* ==========================================================================
   성경 66권 다중 해석 아카이브 카탈로그 (/bible/bible-catalog.js)
   - 5대 해석 렌즈 + 전체 비교 모드 정의 (window.BIBLE_LENSES)
   - 구약 39권 + 신약 27권 = 전 66권 구조 및 메타데이터 (window.BIBLE_CATALOG)
   ========================================================================== */

window.BIBLE_LENSES = [
  {
    id: 'neutral',
    label: '객관 요약',
    short: '객관 요약',
    tone: 'neutral',
    tagline: '역사·문학·본문 구조 중심의 중립 베이스',
    desc: '특정 교파의 교리적 전제를 앞세우지 않고 본문 서사, 고대 근동·로마 제국의 역사적 배경, 문학 구조와 핵심 원어를 담백하게 읽는다.'
  },
  {
    id: 'reformed',
    label: '개혁주의 · 복음주의',
    short: '개혁주의',
    tone: 'reformed',
    tagline: '언약신학 · 구속사 · 오직 성경(Sola Scriptura)',
    desc: '칼뱅과 웨스트민스터 신앙고백, 복음주의 구속사 전통에서 창조·타락·구속·완성의 언약 흐름과 그리스도 중심적 성취를 조명한다.'
  },
  {
    id: 'catholic',
    label: '가톨릭',
    short: '가톨릭',
    tone: 'catholic',
    tagline: '성전(교부·교도권) · 성사론 · 제2차 바티칸 공의회',
    desc: '아우구스티누스·토마스 아퀴나스 등 교부·스콜라 전통과 교회 교도권(가톨릭교회 교리서·계시헌장 Dei Verbum)의 연속선상에서 본문을 해석한다.'
  },
  {
    id: 'critical',
    label: '현대 성서비평학',
    short: '성서비평학',
    tone: 'critical',
    tagline: '역사비평 · 문서/편집비평 · 고고학·문헌학',
    desc: '본문의 형성 층위(문서가설·편집사), 고대 근동·제2성전기 문헌 비교, 고고학 증거, 현대 신약학(바울의 새 관점 등)의 학술적 연구 성과를 정리한다.'
  },
  {
    id: 'protestant-sub',
    label: '개신교 세부 분파',
    short: '개신교 분파',
    tone: 'sub',
    tagline: '칼뱅주의 vs 알미니안·웨슬리안 · 언약 vs 세대주의',
    desc: '개신교 내부에서도 치열하게 갈리는 핵심 신학 쟁점(예정과 자유의지, 칭의와 성화, 창조론 스펙트럼, 이스라엘 언약 등)을 공정하게 대조한다.'
  },
  {
    id: 'compare',
    label: '전체 나란히 비교',
    short: '전체 비교',
    tone: 'compare',
    tagline: '4대 학파·종파 해석을 한 화면에서 동시 대조',
    desc: '개혁주의·가톨릭·현대 성서비평학·개신교 세부 분파의 관점을 나란히 펼쳐 동일한 본문이 어떻게 다르게 읽히는지 한눈에 파악한다.'
  }
];

window.BIBLE_CATALOG = {
  title: '성경 66권 다중 해석 아카이브',
  subtitle: '66 Books of the Bible — Objective Overview & Multi-Tradition Lens Reader',
  groups: [
    { id: 'pentateuch', testament: 'old', name: '모세오경 (율법서)', eng: 'Pentateuch', count: 5 },
    { id: 'ot-history', testament: 'old', name: '구약 역사서', eng: 'Historical Books', count: 12 },
    { id: 'wisdom', testament: 'old', name: '시가서 · 지혜문학', eng: 'Poetry & Wisdom', count: 5 },
    { id: 'major-prophets', testament: 'old', name: '대선지서', eng: 'Major Prophets', count: 5 },
    { id: 'minor-prophets', testament: 'old', name: '소선지서', eng: 'Minor Prophets', count: 12 },
    { id: 'gospels', testament: 'new', name: '복음서', eng: 'Gospels', count: 4 },
    { id: 'nt-history', testament: 'new', name: '신약 역사서', eng: 'Acts', count: 1 },
    { id: 'pauline', testament: 'new', name: '바울서신', eng: 'Pauline Epistles', count: 13 },
    { id: 'general-epistles', testament: 'new', name: '공동서신', eng: 'General Epistles', count: 8 },
    { id: 'apocalypse', testament: 'new', name: '예언 · 묵시록', eng: 'Apocalypse', count: 1 }
  ],
  books: [
    // ===== 구약 39권: 모세오경 (01-05) =====
    {
      number: '01', slug: 'genesis', testament: 'old', groupId: 'pentateuch', groupName: '모세오경',
      title: '창세기', engTitle: 'Genesis', abbr: '창', chaptersCount: 50,
      era: '태초 ~ 족장 시대 (기원전 2000~1700년경 배경)',
      authorTradition: '전통: 모세 / 비평학: J·E·P 문서 전승 종합',
      coreTheme: '천지창조, 인간의 타락과 홍수, 아브라함·이삭·야곱·요셉으로 이어지는 언약의 기원',
      status: 'published', visualMotif: 'scroll', readTime: '약 55분 (전 7장 + 4대 렌즈·부록)'
    },
    {
      number: '02', slug: 'exodus', testament: 'old', groupId: 'pentateuch', groupName: '모세오경',
      title: '출애굽기', engTitle: 'Exodus', abbr: '출', chaptersCount: 40,
      era: '기원전 15~13세기경 배경', authorTradition: '전통: 모세 / 비평학: 복합 전승',
      coreTheme: '이집트 노예 해방, 유월절, 시내산 십계명 언약과 성막의 임재',
      status: 'published', visualMotif: 'scroll', readTime: '약 55분 (전 7장 + 4대 렌즈·부록)'
    },
    {
      number: '03', slug: 'leviticus', testament: 'old', groupId: 'pentateuch', groupName: '모세오경',
      title: '레위기', engTitle: 'Leviticus', abbr: '레', chaptersCount: 27,
      era: '시내산 광야 시기', authorTradition: '전통: 모세 / 비평학: 제사장(P)·성결법전(H)',
      coreTheme: '5대 제사와 속죄일, 정결법과 희년으로 그려내는 거룩한 공동체 윤리',
      status: 'planned', visualMotif: 'scroll'
    },
    {
      number: '04', slug: 'numbers', testament: 'old', groupId: 'pentateuch', groupName: '모세오경',
      title: '민수기', engTitle: 'Numbers', abbr: '민', chaptersCount: 36,
      era: '광야 40년 여정', authorTradition: '전통: 모세 / 비평학: J·E·P 전승',
      coreTheme: '시내산에서 모압 평지까지 광야 40년의 불신앙, 세대 교체와 언약의 지속',
      status: 'published', visualMotif: 'scroll', readTime: '약 45분 (전 6장 + 4대 렌즈·부록)'
    },
    {
      number: '05', slug: 'deuteronomy', testament: 'old', groupId: 'pentateuch', groupName: '모세오경',
      title: '신명기', engTitle: 'Deuteronomy', abbr: '신', chaptersCount: 34,
      era: '요단 동편 모압 평지 (기원전 7세기 요시야 개혁과 연계 논의)', authorTradition: '전통: 모세 / 비평학: 신명기학파(D)',
      coreTheme: '쉐마(유일신 사랑), 언약의 축복과 저주, 약속의 땅 입성을 앞둔 고별 설교',
      status: 'published', visualMotif: 'scroll', readTime: '약 45분 (전 6장 + 4대 렌즈·부록)'
    },

    // ===== 구약 역사서 (06-17) =====
    {
      number: '06', slug: 'joshua', testament: 'old', groupId: 'ot-history', groupName: '구약 역사서',
      title: '여호수아', engTitle: 'Joshua', abbr: '수', chaptersCount: 24,
      era: '가나안 정착기', authorTradition: '전통: 여호수아 / 비평학: 신명기 역사서',
      coreTheme: '요단강 도하, 가나안 정복과 12지파 땅 분배, 세겜 언약 갱신',
      status: 'published', visualMotif: 'arch', readTime: '약 45분 (전 6장 + 4대 렌즈·부록)'
    },
    {
      number: '07', slug: 'judges', testament: 'old', groupId: 'ot-history', groupName: '구약 역사서',
      title: '사사기', engTitle: 'Judges', abbr: '삿', chaptersCount: 21,
      era: '기원전 12~11세기경', authorTradition: '전통: 사무엘 / 비평학: 신명기 역사서',
      coreTheme: '왕이 없던 시대, 배교·압제·부르짖음·구원의 악순환과 도덕적 붕괴',
      status: 'published', visualMotif: 'arch', readTime: '약 45분 (전 6장 + 4대 렌즈·부록)'
    },
    {
      number: '08', slug: 'ruth', testament: 'old', groupId: 'ot-history', groupName: '구약 역사서',
      title: '룻기', engTitle: 'Ruth', abbr: '룻', chaptersCount: 4,
      era: '사사 시대 배경', authorTradition: '작자 미상',
      coreTheme: '이방 여인 룻의 헤세드(인애)와 기업 무를 자(고엘) 보아스, 다윗 가문의 뿌리',
      status: 'published', visualMotif: 'arch', readTime: '약 40분 (전 6장 + 4대 렌즈·부록)'
    },
    {
      number: '09', slug: '1-samuel', testament: 'old', groupId: 'ot-history', groupName: '구약 역사서',
      title: '사무엘상', engTitle: '1 Samuel', abbr: '삼상', chaptersCount: 31,
      era: '기원전 11세기', authorTradition: '전통: 사무엘·갓·나단 / 비평학: 신명기 역사서',
      coreTheme: '사사 시대에서 왕정으로의 전환, 사무엘과 초대 왕 사울의 몰락, 다윗의 부상',
      status: 'published', visualMotif: 'arch', readTime: '약 45분 (전 6장 + 4대 렌즈·부록)'
    },
    {
      number: '10', slug: '2-samuel', testament: 'old', groupId: 'ot-history', groupName: '구약 역사서',
      title: '사무엘하', engTitle: '2 Samuel', abbr: '삼하', chaptersCount: 24,
      era: '기원전 1010~970년경', authorTradition: '신명기 역사서',
      coreTheme: '다윗 왕국의 절정과 다윗 언약(7장), 밧세바 사건 이후 가문을 휩쓴 비극',
      status: 'published', visualMotif: 'arch', readTime: '약 45분 (전 6장 + 4대 렌즈·부록)'
    },
    {
      number: '11', slug: '1-kings', testament: 'old', groupId: 'ot-history', groupName: '구약 역사서',
      title: '열왕기상', engTitle: '1 Kings', abbr: '왕상', chaptersCount: 22,
      era: '기원전 970~853년', authorTradition: '전통: 예레미야 / 비평학: 포로기 신명기 역사서',
      coreTheme: '솔로몬의 성전 건축과 지혜, 남북 왕국 분열, 갈멜산의 선지자 엘리야',
      status: 'planned', visualMotif: 'arch'
    },
    {
      number: '12', slug: '2-kings', testament: 'old', groupId: 'ot-history', groupName: '구약 역사서',
      title: '열왕기하', engTitle: '2 Kings', abbr: '왕하', chaptersCount: 25,
      era: '기원전 853~560년', authorTradition: '포로기 신명기 역사서',
      coreTheme: '엘리사의 사역, 북이스라엘(앗수르)과 남유다(바벨론)의 멸망과 포로 유배',
      status: 'planned', visualMotif: 'arch'
    },
    {
      number: '13', slug: '1-chronicles', testament: 'old', groupId: 'ot-history', groupName: '구약 역사서',
      title: '역대상', engTitle: '1 Chronicles', abbr: '대상', chaptersCount: 29,
      era: '바벨론 포로 귀환 후 (기원전 5~4세기)', authorTradition: '전통: 에스라 / 비평학: 역대기 사가',
      coreTheme: '아담부터의 족보와 다윗의 예배·성전 준비를 통해 재건 공동체의 정체성 확립',
      status: 'planned', visualMotif: 'arch'
    },
    {
      number: '14', slug: '2-chronicles', testament: 'old', groupId: 'ot-history', groupName: '구약 역사서',
      title: '역대하', engTitle: '2 Chronicles', abbr: '대하', chaptersCount: 36,
      era: '솔로몬 ~ 고레스 칙령(기원전 538년)', authorTradition: '역대기 사가',
      coreTheme: '남유다 왕조와 성전 개혁사, 고레스 칙령으로 열리는 귀환과 회복의 소망',
      status: 'planned', visualMotif: 'arch'
    },
    {
      number: '15', slug: 'ezra', testament: 'old', groupId: 'ot-history', groupName: '구약 역사서',
      title: '에스라', engTitle: 'Ezra', abbr: '스', chaptersCount: 10,
      era: '기원전 538~457년', authorTradition: '에스라·역대기 전승',
      coreTheme: '바벨론 포로 1·2차 귀환, 제2성전 재건과 학사 에스라의 율법 개혁',
      status: 'planned', visualMotif: 'arch'
    },
    {
      number: '16', slug: 'nehemiah', testament: 'old', groupId: 'ot-history', groupName: '구약 역사서',
      title: '느헤미야', engTitle: 'Nehemiah', abbr: '느', chaptersCount: 13,
      era: '기원전 445~432년', authorTradition: '느헤미야 회고록 기반',
      coreTheme: '52일 만의 예루살렘 성벽 재건, 수문 앞 광장의 율법 낭독과 사회·종교 개혁',
      status: 'planned', visualMotif: 'arch'
    },
    {
      number: '17', slug: 'esther', testament: 'old', groupId: 'ot-history', groupName: '구약 역사서',
      title: '에스더', engTitle: 'Esther', abbr: '에', chaptersCount: 10,
      era: '페르시아 크세르크세스 1세 시기 (기원전 5세기)', authorTradition: '작자 미상',
      coreTheme: '신의 이름이 한 번도 등장하지 않지만 숨은 섭리로 유대 민족을 구한 부림절의 서사',
      status: 'planned', visualMotif: 'arch'
    },

    // ===== 시가서 · 지혜문학 (18-22) =====
    {
      number: '18', slug: 'job', testament: 'old', groupId: 'wisdom', groupName: '시가서 · 지혜문학',
      title: '욥기', engTitle: 'Job', abbr: '욥', chaptersCount: 42,
      era: '족장 시대 배경 / 기원전 6~4세기 완성 추정',
      authorTradition: '작자 미상 (고대 근동 지혜문학의 최고봉)',
      coreTheme: '무고한 의인의 고난 앞에서 인과응보 신학이 무너지고, 폭풍 속 창조주의 신비를 마주하는 신정론 걸작',
      status: 'published', visualMotif: 'scroll', readTime: '약 50분 (전 7장 + 4대 렌즈·부록)'
    },
    {
      number: '19', slug: 'psalms', testament: 'old', groupId: 'wisdom', groupName: '시가서 · 지혜문학',
      title: '시편', engTitle: 'Psalms', abbr: '시', chaptersCount: 150,
      era: '기원전 10~4세기 (5권 편집)', authorTradition: '다윗·아삽·고라 자손·모세 등 다수',
      coreTheme: '탄식·감사·찬양·제왕·지혜의 150편 기도로 엮은 인간 영혼의 모든 감정 해부학',
      status: 'planned', visualMotif: 'waves'
    },
    {
      number: '20', slug: 'proverbs', testament: 'old', groupId: 'wisdom', groupName: '시가서 · 지혜문학',
      title: '잠언', engTitle: 'Proverbs', abbr: '잠', chaptersCount: 31,
      era: '솔로몬 ~ 히스기야 시기 편집', authorTradition: '솔로몬·아굴·르무엘 등',
      coreTheme: '여호와를 경외함이 지식의 근본이라는 선언과 일상·언어·관계의 실용 지혜',
      status: 'planned', visualMotif: 'compass'
    },
    {
      number: '21', slug: 'ecclesiastes', testament: 'old', groupId: 'wisdom', groupName: '시가서 · 지혜문학',
      title: '전도서', engTitle: 'Ecclesiastes', abbr: '전', chaptersCount: 12,
      era: '기원전 10세기 전승 / 헬라 시대(기원전 3세기) 추정', authorTradition: '코헬렛(전도자)',
      coreTheme: '“헛되고 헛되다(헤벨)” — 죽음과 시간의 무상함을 직시한 뒤 오늘의 일상을 선물로 누리는 실존 지혜',
      status: 'planned', visualMotif: 'compass'
    },
    {
      number: '22', slug: 'song-of-songs', testament: 'old', groupId: 'wisdom', groupName: '시가서 · 지혜문학',
      title: '아가', engTitle: 'Song of Songs', abbr: '아', chaptersCount: 8,
      era: '솔로몬 전승 / 포로기 이후 편집', authorTradition: '솔로몬의 노래',
      coreTheme: '죽음같이 강한 남녀 사랑의 관능적 서정시이자, 전통적으로 신과 공동체의 언약적 사랑으로 읽힌 걸작',
      status: 'planned', visualMotif: 'waves'
    },

    // ===== 대선지서 (23-27) =====
    {
      number: '23', slug: 'isaiah', testament: 'old', groupId: 'major-prophets', groupName: '대선지서',
      title: '이사야', engTitle: 'Isaiah', abbr: '사', chaptersCount: 66,
      era: '기원전 8~6세기', authorTradition: '전통: 예언자 이사야 / 비평학: 제1·2·3 이사야',
      coreTheme: '심판과 남은 자, 고난받는 종의 노래(53장), 새 하늘과 새 땅을 노래하는 구약의 복음서',
      status: 'planned', visualMotif: 'scroll'
    },
    {
      number: '24', slug: 'jeremiah', testament: 'old', groupId: 'major-prophets', groupName: '대선지서',
      title: '예레미야', engTitle: 'Jeremiah', abbr: '렘', chaptersCount: 52,
      era: '기원전 627~580년', authorTradition: '예레미야와 서기관 바룩',
      coreTheme: '예루살렘 멸망을 눈물로 경고한 예언자의 고뇌와 마음에 새겨질 ‘새 언약’(31장) 선포',
      status: 'planned', visualMotif: 'scroll'
    },
    {
      number: '25', slug: 'lamentations', testament: 'old', groupId: 'major-prophets', groupName: '대선지서',
      title: '예레미야애가', engTitle: 'Lamentations', abbr: '애', chaptersCount: 5,
      era: '기원전 586년 직후', authorTradition: '전통: 예레미야 / 비평학: 예루살렘 목격자 시인',
      coreTheme: '폐허가 된 시온을 위한 히브리 알파벳 이합체 애가 5편과 절망 속 헤세드의 불씨',
      status: 'planned', visualMotif: 'scroll'
    },
    {
      number: '26', slug: 'ezekiel', testament: 'old', groupId: 'major-prophets', groupName: '대선지서',
      title: '에스겔', engTitle: 'Ezekiel', abbr: '겔', chaptersCount: 48,
      era: '기원전 593~571년 (바벨론 그발 강가)', authorTradition: '제사장 예언자 에스겔',
      coreTheme: '성전을 떠나는 영광, 마른 뼈 골짜기의 부활 환상(37장), 새 성전에서 흐르는 생명수',
      status: 'planned', visualMotif: 'scroll'
    },
    {
      number: '27', slug: 'daniel', testament: 'old', groupId: 'major-prophets', groupName: '대선지서',
      title: '다니엘', engTitle: 'Daniel', abbr: '단', chaptersCount: 12,
      era: '바벨론 포로기 배경 (비평학: 기원전 165년경 묵시 완성)', authorTradition: '전통: 다니엘 / 비평학: 마카비 시대 현자',
      coreTheme: '제국의 신상과 사자굴 앞의 신실함, 네 짐승과 ‘인자 같은 이’ 환상을 담은 구약 묵시문학의 원형',
      status: 'planned', visualMotif: 'scroll'
    },

    // ===== 소선지서 (28-39) =====
    { number: '28', slug: 'hosea', testament: 'old', groupId: 'minor-prophets', groupName: '소선지서', title: '호세아', engTitle: 'Hosea', abbr: '호', chaptersCount: 14, era: '기원전 8세기 북이스라엘', authorTradition: '호세아', coreTheme: '배신한 아내 고멜을 다시 사들이는 결혼 상징을 통해 드러낸 하나님의 끈질긴 언약 사랑', status: 'planned', visualMotif: 'scroll' },
    { number: '29', slug: 'joel', testament: 'old', groupId: 'minor-prophets', groupName: '소선지서', title: '요엘', engTitle: 'Joel', abbr: '욜', chaptersCount: 3, era: '남유다 (연대 논쟁)', authorTradition: '요엘', coreTheme: '메뚜기 재앙으로 본 ‘여호와의 날’과 만민에게 부어질 성령의 약속', status: 'planned', visualMotif: 'scroll' },
    { number: '30', slug: 'amos', testament: 'old', groupId: 'minor-prophets', groupName: '소선지서', title: '아모스', engTitle: 'Amos', abbr: '암', chaptersCount: 9, era: '기원전 760년경', authorTradition: '드고아의 목자 아모스', coreTheme: '“정의를 물 같이, 공의를 마르지 않는 강 같이” — 부유한 북이스라엘의 사회 불의 고발', status: 'planned', visualMotif: 'scroll' },
    { number: '31', slug: 'obadiah', testament: 'old', groupId: 'minor-prophets', groupName: '소선지서', title: '오바댜', engTitle: 'Obadiah', abbr: '옵', chaptersCount: 1, era: '기원전 586년 이후 추정', authorTradition: '오바댜', coreTheme: '구약에서 가장 짧은 1장 예언서 — 예루살렘 멸망을 방관·약탈한 형제국 에돔의 교만 심판', status: 'planned', visualMotif: 'scroll' },
    { number: '32', slug: 'jonah', testament: 'old', groupId: 'minor-prophets', groupName: '소선지서', title: '요나', engTitle: 'Jonah', abbr: '욘', chaptersCount: 4, era: '기원전 8세기 배경 (포로기 후 집필 추정)', authorTradition: '요나 전승', coreTheme: '원수 도시 니느웨까지 아끼시는 보편적 자비와 편협한 민족주의 예언자의 풍자적 충돌', status: 'planned', visualMotif: 'scroll' },
    { number: '33', slug: 'micah', testament: 'old', groupId: 'minor-prophets', groupName: '소선지서', title: '미가', engTitle: 'Micah', abbr: '미', chaptersCount: 7, era: '기원전 8세기 후반', authorTradition: '모레셋 사람 미가', coreTheme: '베들레헴 메시아 예언과 “공의를 행하며 인자를 사랑하며 겸손히 동행하는 것”(6:8)', status: 'planned', visualMotif: 'scroll' },
    { number: '34', slug: 'nahum', testament: 'old', groupId: 'minor-prophets', groupName: '소선지서', title: '나훔', engTitle: 'Nahum', abbr: '나', chaptersCount: 3, era: '기원전 663~612년', authorTradition: '엘고스 사람 나훔', coreTheme: '잔혹한 제국 앗수르의 수도 니느웨 함락 선포와 압제받는 자를 향한 하나님의 정의', status: 'planned', visualMotif: 'scroll' },
    { number: '35', slug: 'habakkuk', testament: 'old', groupId: 'minor-prophets', groupName: '소선지서', title: '하박국', engTitle: 'Habakkuk', abbr: '합', chaptersCount: 3, era: '기원전 605년경', authorTradition: '하박국', coreTheme: '왜 더 악한 바벨론으로 유다를 치시는가라는 항변과 “의인은 그의 믿음으로 말미암아 살리라”', status: 'planned', visualMotif: 'scroll' },
    { number: '36', slug: 'zephaniah', testament: 'old', groupId: 'minor-prophets', groupName: '소선지서', title: '스바냐', engTitle: 'Zephaniah', abbr: '습', chaptersCount: 3, era: '요시야 왕 시대 (기원전 630년경)', authorTradition: '스바냐', coreTheme: '우주적 심판의 ‘여호와의 날’과 가난하고 겸손한 남은 자를 기뻐하시는 노래', status: 'planned', visualMotif: 'scroll' },
    { number: '37', slug: 'haggai', testament: 'old', groupId: 'minor-prophets', groupName: '소선지서', title: '학개', engTitle: 'Haggai', abbr: '학', chaptersCount: 2, era: '기원전 520년', authorTradition: '학개', coreTheme: '무너진 성전을 방치한 귀환 공동체를 일깨워 제2성전 재건을 촉구한 네 편의 설교', status: 'planned', visualMotif: 'scroll' },
    { number: '38', slug: 'zechariah', testament: 'old', groupId: 'minor-prophets', groupName: '소선지서', title: '스가랴', engTitle: 'Zechariah', abbr: '슥', chaptersCount: 14, era: '기원전 520~480년경', authorTradition: '스가랴', coreTheme: '여덟 가지 밤의 환상, 나귀 탄 겸손한 왕의 도래와 종말론적 예루살렘 회복', status: 'planned', visualMotif: 'scroll' },
    { number: '39', slug: 'malachi', testament: 'old', groupId: 'minor-prophets', groupName: '소선지서', title: '말라기', engTitle: 'Malachi', abbr: '말', chaptersCount: 4, era: '기원전 5세기 중반', authorTradition: '말라기(“나의 사자”)', coreTheme: '형식적 예배와 언약 파기를 질책하고 엘리야의 도래를 예고하며 닫히는 구약의 마지막 장', status: 'planned', visualMotif: 'scroll' },

    // ===== 신약 27권: 복음서 (40-43) =====
    { number: '40', slug: 'matthew', testament: 'new', groupId: 'gospels', groupName: '복음서', title: '마태복음', engTitle: 'Matthew', abbr: '마', chaptersCount: 28, era: '서기 70~85년경', authorTradition: '전통: 사도 마태 / 비평학: 유대-기독교 공동체', coreTheme: '산상수훈과 다섯 대설교, 구약 성취로서의 메시아 왕 예수와 만민 제자 삼기 명령', status: 'planned', visualMotif: 'codex' },
    { number: '41', slug: 'mark', testament: 'new', groupId: 'gospels', groupName: '복음서', title: '마가복음', engTitle: 'Mark', abbr: '막', chaptersCount: 16, era: '서기 65~70년경 (최초 복음서)', authorTradition: '전통: 베드로의 통역자 마가', coreTheme: '숨 가쁜 속도감, 메시아 비밀, 십자가에서 비로소 드러나는 고난받는 하나님의 아들', status: 'planned', visualMotif: 'codex' },
    { number: '42', slug: 'luke', testament: 'new', groupId: 'gospels', groupName: '복음서', title: '누가복음', engTitle: 'Luke', abbr: '눅', chaptersCount: 24, era: '서기 80~85년경', authorTradition: '전통: 의사 누가', coreTheme: '선한 사마리아인·돌아온 탕자, 가난한 자·여성·이방인을 향한 보편적 구원의 서사', status: 'planned', visualMotif: 'codex' },
    { number: '43', slug: 'john', testament: 'new', groupId: 'gospels', groupName: '복음서', title: '요한복음', engTitle: 'John', abbr: '요', chaptersCount: 21, era: '서기 90~100년경', authorTradition: '전통: 사도 요한 / 비평학: 요한 공동체', coreTheme: '“태초에 말씀(로고스)이 계시니라” — 일곱 표적과 ‘나는 ~이다’ 선언으로 펼치는 심오한 기독론', status: 'planned', visualMotif: 'codex' },

    // ===== 신약 역사서 (44) =====
    { number: '44', slug: 'acts', testament: 'new', groupId: 'nt-history', groupName: '신약 역사서', title: '사도행전', engTitle: 'Acts', abbr: '행', chaptersCount: 28, era: '서기 30~62년 배경 (80~85년경 집필)', authorTradition: '전통: 누가 (누가복음 속편)', coreTheme: '오순절 성령 강림부터 예루살렘 공의회, 바울의 로마 선교까지 초대 교회의 폭발적 확장사', status: 'planned', visualMotif: 'codex' },

    // ===== 바울서신 (45-57) =====
    {
      number: '45', slug: 'romans', testament: 'new', groupId: 'pauline', groupName: '바울서신',
      title: '로마서', engTitle: 'Romans', abbr: '롬', chaptersCount: 16,
      era: '서기 57년경 (고린도에서 로마 교회에 발송)',
      authorTradition: '사도 바울 (비평학: 진정 바울서신 7편 중 핵심)',
      coreTheme: '‘하나님의 의’와 이신칭의, 율법과 성령, 예정과 이스라엘 구원, 산 제사의 윤리를 집대성한 신약 신학의 대성당',
      status: 'published', visualMotif: 'codex', readTime: '약 55분 (전 7장 + 4대 렌즈·부록)'
    },
    { number: '46', slug: '1-corinthians', testament: 'new', groupId: 'pauline', groupName: '바울서신', title: '고린도전서', engTitle: '1 Corinthians', abbr: '고전', chaptersCount: 16, era: '서기 53~55년', authorTradition: '사도 바울', coreTheme: '파벌과 윤리 혼란을 겪는 대도시 교회를 향한 십자가의 지혜, 사랑장(13장), 부활장(15장)', status: 'planned', visualMotif: 'codex' },
    { number: '47', slug: '2-corinthians', testament: 'new', groupId: 'pauline', groupName: '바울서신', title: '고린도후서', engTitle: '2 Corinthians', abbr: '고후', chaptersCount: 13, era: '서기 55~56년', authorTradition: '사도 바울', coreTheme: '질그릇에 담긴 보배와 육체의 가시 — 약함 속에서 온전해지는 사도적 권위와 화해의 직분', status: 'planned', visualMotif: 'codex' },
    { number: '48', slug: 'galatians', testament: 'new', groupId: 'pauline', groupName: '바울서신', title: '갈라디아서', engTitle: 'Galatians', abbr: '갈', chaptersCount: 6, era: '서기 48~55년', authorTradition: '사도 바울', coreTheme: '할례와 율법 준수 강요에 맞선 복음의 자유 선언과 성령의 아홉 열매', status: 'planned', visualMotif: 'codex' },
    { number: '49', slug: 'ephesians', testament: 'new', groupId: 'pauline', groupName: '바울서신', title: '에베소서', engTitle: 'Ephesians', abbr: '엡', chaptersCount: 6, era: '서기 60~62년 (비평학: 80~90년경 제2바울서신)', authorTradition: '전통: 바울 / 비평학: 바울 학파', coreTheme: '유대인과 이방인의 담을 허문 우주적 교회론과 하나님의 전신갑주', status: 'planned', visualMotif: 'codex' },
    { number: '50', slug: 'philippians', testament: 'new', groupId: 'pauline', groupName: '바울서신', title: '빌립보서', engTitle: 'Philippians', abbr: '빌', chaptersCount: 4, era: '서기 61년경 (옥중서신)', authorTradition: '사도 바울', coreTheme: '감옥 속에서 노래하는 기쁨과 그리스도의 자기 비움(케노시스, 2:5-11) 찬가', status: 'planned', visualMotif: 'codex' },
    { number: '51', slug: 'colossians', testament: 'new', groupId: 'pauline', groupName: '바울서신', title: '골로새서', engTitle: 'Colossians', abbr: '골', chaptersCount: 4, era: '서기 60~62년 (비평학: 논란 서신)', authorTradition: '전통: 바울 / 비평학: 논쟁 중', coreTheme: '보이지 않는 하나님의 형상이자 만물의 으뜸이신 우주적 그리스도의 충분성', status: 'planned', visualMotif: 'codex' },
    { number: '52', slug: '1-thessalonians', testament: 'new', groupId: 'pauline', groupName: '바울서신', title: '데살로니가전서', engTitle: '1 Thessalonians', abbr: '살전', chaptersCount: 5, era: '서기 50~51년 (현존 최고 신약 문서)', authorTradition: '사도 바울', coreTheme: '박해받는 신생 교회를 향한 격려와 그리스도의 재림(파루시아) 소망', status: 'planned', visualMotif: 'codex' },
    { number: '53', slug: '2-thessalonians', testament: 'new', groupId: 'pauline', groupName: '바울서신', title: '데살로니가후서', engTitle: '2 Thessalonians', abbr: '살후', chaptersCount: 3, era: '서기 51~52년 (비평학: 논쟁)', authorTradition: '전통: 바울 / 비평학: 논쟁 중', coreTheme: '종말 임박설로 흔들리던 교회를 다잡고 일상의 성실한 노동을 권면하는 서신', status: 'planned', visualMotif: 'codex' },
    { number: '54', slug: '1-timothy', testament: 'new', groupId: 'pauline', groupName: '바울서신', title: '디모데전서', engTitle: '1 Timothy', abbr: '딤전', chaptersCount: 6, era: '서기 63~65년 (비평학: 목회서신, 1세기 말)', authorTradition: '전통: 바울 / 비평학: 바울 학파', coreTheme: '에베소 교회의 거짓 교훈 경계와 감독·집사 직분, 건전한 공동체 질서', status: 'planned', visualMotif: 'codex' },
    { number: '55', slug: '2-timothy', testament: 'new', groupId: 'pauline', groupName: '바울서신', title: '디모데후서', engTitle: '2 Timothy', abbr: '딤후', chaptersCount: 4, era: '서기 66~67년 (비평학: 목회서신)', authorTradition: '전통: 바울 / 비평학: 바울 학파', coreTheme: '순교를 앞둔 스승의 유언 — “선한 싸움을 싸우고” 복음 전수와 성경의 영감(3:16)', status: 'planned', visualMotif: 'codex' },
    { number: '56', slug: 'titus', testament: 'new', groupId: 'pauline', groupName: '바울서신', title: '디도서', engTitle: 'Titus', abbr: '딛', chaptersCount: 3, era: '서기 63~65년 (비평학: 목회서신)', authorTradition: '전통: 바울 / 비평학: 바울 학파', coreTheme: '그레데 섬 교회의 지도자 세움과 바른 교리가 선한 행실로 이어지는 은혜의 교육', status: 'planned', visualMotif: 'codex' },
    { number: '57', slug: 'philemon', testament: 'new', groupId: 'pauline', groupName: '바울서신', title: '빌레몬서', engTitle: 'Philemon', abbr: '몬', chaptersCount: 1, era: '서기 60년경', authorTradition: '사도 바울', coreTheme: '도망친 노예 오네시모를 “종 이상으로 사랑받는 형제”로 돌려보낸 1장짜리 사회적 전복 편지', status: 'planned', visualMotif: 'codex' },

    // ===== 공동서신 (58-65) =====
    { number: '58', slug: 'hebrews', testament: 'new', groupId: 'general-epistles', groupName: '공동서신', title: '히브리서', engTitle: 'Hebrews', abbr: '히', chaptersCount: 13, era: '서기 65~90년경', authorTradition: '작자 미상 (오리게네스: “오직 하나님만 아신다”)', coreTheme: '멜기세덱 반차를 따른 영원한 대제사장 예수와 믿음의 전당(11장)', status: 'planned', visualMotif: 'codex' },
    { number: '59', slug: 'james', testament: 'new', groupId: 'general-epistles', groupName: '공동서신', title: '야고보서', engTitle: 'James', abbr: '약', chaptersCount: 5, era: '서기 45~62년 (비평학: 1세기 후반)', authorTradition: '전통: 예수의 형제 야고보', coreTheme: '“행함이 없는 믿음은 죽은 것” — 가난한 자 편에 서는 실천 지혜와 바울 신학과의 긴장·조화', status: 'planned', visualMotif: 'codex' },
    { number: '60', slug: '1-peter', testament: 'new', groupId: 'general-epistles', groupName: '공동서신', title: '베드로전서', engTitle: '1 Peter', abbr: '벧전', chaptersCount: 5, era: '서기 62~64년 (비평학: 70~90년)', authorTradition: '전통: 사도 베드로', coreTheme: '소아시아에 흩어진 나그네 공동체를 향한 왕 같은 제사장 정체성과 고난 속 소망', status: 'planned', visualMotif: 'codex' },
    { number: '61', slug: '2-peter', testament: 'new', groupId: 'general-epistles', groupName: '공동서신', title: '베드로후서', engTitle: '2 Peter', abbr: '벧후', chaptersCount: 3, era: '서기 65~68년 (비평학: 2세기 초)', authorTradition: '전통: 사도 베드로 / 비평학: 후대 전승', coreTheme: '재림 지연을 조롱하는 거짓 교사 반박과 “신의 성품에 참여하는 자”의 영적 성장', status: 'planned', visualMotif: 'codex' },
    { number: '62', slug: '1-john', testament: 'new', groupId: 'general-epistles', groupName: '공동서신', title: '요한일서', engTitle: '1 John', abbr: '요일', chaptersCount: 5, era: '서기 90~100년경', authorTradition: '요한 전승', coreTheme: '“하나님은 사랑이시라” — 가현설 분열에 맞선 성육신 고백과 형제 사랑의 시금석', status: 'planned', visualMotif: 'codex' },
    { number: '63', slug: '2-john', testament: 'new', groupId: 'general-epistles', groupName: '공동서신', title: '요한이서', engTitle: '2 John', abbr: '요이', chaptersCount: 1, era: '서기 90~100년경', authorTradition: '장로 요한', coreTheme: '진리와 사랑의 균형을 지키고 성육신을 부인하는 순회 거짓 교사를 분별하라는 짧은 서신', status: 'planned', visualMotif: 'codex' },
    { number: '64', slug: '3-john', testament: 'new', groupId: 'general-epistles', groupName: '공동서신', title: '요한삼서', engTitle: '3 John', abbr: '요삼', chaptersCount: 1, era: '서기 90~100년경', authorTradition: '장로 요한', coreTheme: '신약에서 가장 짧은 편지 — 환대하는 가이오와 권력을 독점한 디오드레베의 대조', status: 'planned', visualMotif: 'codex' },
    { number: '65', slug: 'jude', testament: 'new', groupId: 'general-epistles', groupName: '공동서신', title: '유다서', engTitle: 'Jude', abbr: '유', chaptersCount: 1, era: '서기 65~90년경', authorTradition: '전통: 야고보의 형제 유다', coreTheme: '단번에 주신 믿음의 도를 지키기 위해 방종한 거짓 교사들을 경계하는 강렬한 1장 호소', status: 'planned', visualMotif: 'codex' },

    // ===== 신약 예언·묵시록 (66) =====
    { number: '66', slug: 'revelation', testament: 'new', groupId: 'apocalypse', groupName: '예언 · 묵시록', title: '요한계시록', engTitle: 'Revelation', abbr: '계', chaptersCount: 22, era: '서기 95년경 (도미티아누스 황제 치하 밧모섬)', authorTradition: '전통: 사도 요한 / 비평학: 선지자 요한', coreTheme: '일곱 교회, 짐승과 바벨론 제국 비판, 천년왕국 논쟁과 새 예루살렘의 우주적 회복', status: 'planned', visualMotif: 'rosewindow' }
  ]
};
