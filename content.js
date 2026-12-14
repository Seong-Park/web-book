/* ==========================================================================
   《마침내 특이점이 시작된다 (The Singularity Is Nearer)》
   누구나 쉽게 읽는 구어체 웹북 전체 콘텐츠
   ========================================================================== */

window.BOOK_CHAPTERS = [
  {
    id: 'cover',
    badge: '표지',
    shortTitle: '책 소개 & 타임라인',
    title: '마침내 특이점이 시작된다',
    engTitle: 'The Singularity Is Nearer: When We Merge with AI (2024)',
    readTime: '2분',
    isCover: true,
    html: `
      <section class="cover-hero">
        <div class="cover-image-wrap" data-zoom-src="assets/images/cover.jpg" data-zoom-caption="인간과 인공지능이 따뜻하게 하나로 이어지는 미래 — Nano Banana 3 개념 일러스트">
          <img src="assets/images/cover.jpg" alt="인간과 AI의 융합을 표현한 웹북 표지 일러스트" />
          <span class="cover-tag">Nano Banana 3 개념 일러스트 · 쉬운 구어체 완독판</span>
        </div>
        <div class="cover-body">
          <p class="cover-kicker">레이 커즈와일(Ray Kurzweil) 원작 · 핵심 해설 웹북</p>
          <h1 class="cover-title">마침내 특이점이 시작된다</h1>
          <p class="cover-subtitle">
            "AI가 인간을 지배하는 거 아니야?" 하고 걱정하는 분들 많죠. 그런데 구글의 전설적인 미래학자 레이 커즈와일은 정반대 이야기를 해요.
            <strong>AI는 우리를 쫓아내는 적이 아니라, 우리 머리와 몸에 합쳐져서 우리를 더 똑똑하고 건강하게 만들어 줄 파트너</strong>라는 거죠.
            어려운 전문 용어는 싹 빼고, 옆에서 친구가 커피 한 잔 마시며 들려주듯 쉽고 재밌게 풀어봤어요!
          </p>
          <div class="cover-actions">
            <button class="btn-primary" data-goto="prologue">프롤로그부터 바로 읽기 →</button>
            <button class="btn-secondary" data-goto="appendix">핵심 용어 & 참고 자료 보기</button>
          </div>

          <div class="timeline-grid">
            <div class="timeline-card">
              <div class="timeline-year">2024~현재</div>
              <div class="timeline-label">생성형 AI 폭발</div>
              <p class="timeline-desc">챗GPT 같은 AI가 일상에 들어오면서, 20년 전 커즈와일의 예언이 현실이 되기 시작했어요.</p>
            </div>
            <div class="timeline-card">
              <div class="timeline-year">2029년</div>
              <div class="timeline-label">인간 수준 AI (AGI)</div>
              <p class="timeline-desc">AI가 사람과 구분 안 될 정도로 똑똑해져, 튜링 테스트를 완벽히 통과하는 해예요.</p>
            </div>
            <div class="timeline-card">
              <div class="timeline-year">2030년대</div>
              <div class="timeline-label">나노봇 & 수명 탈출</div>
              <p class="timeline-desc">혈관 속 초소형 나노봇이 병을 고치고, 뇌가 클라우드와 연결되기 시작해요.</p>
            </div>
            <div class="timeline-card">
              <div class="timeline-year">2045년</div>
              <div class="timeline-label">특이점 (Singularity)</div>
              <p class="timeline-desc">인간과 AI가 완전히 합쳐져 지능이 수백만 배로 커지는 대변혁의 순간이에요.</p>
            </div>
          </div>
        </div>
      </section>

      <div class="callout easy">
        <div class="callout-title">💡 이 웹북, 이렇게 읽으면 더 재밌어요!</div>
        <p>
          어려운 개념이 나올 때마다 <strong>나노바나나3(Nano Banana 3) 개념 일러스트</strong>와 <strong>직접 만져보는 시뮬레이터</strong>를 넣어뒀어요.
          이미지를 클릭하면 크게 확대해서 볼 수 있고, 오른쪽 위 버튼으로 글자 크기나 종이/다크 모드도 마음대로 바꿀 수 있어요.
        </p>
      </div>
    `
  },

  {
    id: 'prologue',
    badge: '프롤로그',
    shortTitle: '왜 지금 다시 커즈와일일까?',
    title: '들어가며: 20년 전 "미친 소리"가 현실이 됐다',
    engTitle: 'Introduction',
    readTime: '4분',
    tldr: '2005년에 "2029년이면 AI가 사람만큼 똑똑해질 거야"라고 했을 땐 다들 웃었어요. 그런데 지금 어때요? 그 예언이 무서울 정도로 딱딱 맞아떨어지고 있거든요.',
    html: `
      <p>
        혹시 2005년에 나왔던 <strong>《특이점이 온다(The Singularity Is Near)》</strong>라는 책 들어보셨나요?
        그때 레이 커즈와일이 이런 예언을 던졌어요. <em>"2029년이 되면 컴퓨터가 인간 수준의 지능을 갖게 될 거고, 2045년에는 인간과 AI가 하나로 합쳐지는 '특이점'이 올 거야!"</em>
      </p>
      <p>
        그 시절엔 스마트폰도 없던 때였어요. 아이폰이 2007년에 나왔으니까요. 당연히 수많은 학자와 기자들이 코웃음을 쳤죠.
        "에이, 무슨 SF 영화 같은 소리야. 최소 100년은 더 걸릴걸?" 하면서요.
      </p>
      <p>
        그런데 20년이 흐른 지금, 우리 눈앞에 무슨 일이 벌어지고 있죠?
        챗GPT가 시를 쓰고 코딩을 하고, AI가 그림을 그리고 동영상을 뚝딱 만들어내고, 단백질 구조를 풀어 신약을 찾고 있어요.
        이제는 오히려 실리콘밸리 전문가들 사이에서 <strong>"어? 커즈와일이 말한 2029년이 너무 보수적인 거 아니야? 더 빨리 올 수도 있겠는데?"</strong>라는 말까지 나오고 있거든요.
      </p>

      <div class="callout easy">
        <div class="callout-title">💡 쉽게 말해 '특이점(Singularity)'이 뭐예요?</div>
        <p>
          원래 물리학에서 블랙홀 중심처럼 기존 법칙이 통하지 않는 지점을 '특이점'이라고 불러요.
          기술 세계에서는 <strong>"AI와 기술이 너무너무 빨라져서, 그 이후의 세상은 지금 우리 머리로 도저히 상상조차 할 수 없게 완전히 바뀌는 순간"</strong>을 뜻해요.
          쉽게 말해, 인류 역사의 '완전한 새 시즌'이 열리는 분기점이죠!
        </p>
      </div>

      <h2>왜 사람들은 미래를 자꾸 과소평가할까요?</h2>
      <p>
        커즈와일이 프롤로그에서 가장 먼저 짚는 건 우리 뇌의 착각이에요.
        우리 인간은 아주 오랜 세월 동안 <strong>'일직선(선형)'</strong>으로 변하는 세상에서 살아왔어요.
        어제 10km 걸었으면 오늘도 10km 걷겠지, 10년 뒤에도 대충 비슷하겠지 생각하는 게 자연스럽거든요.
      </p>
      <p>
        하지만 컴퓨터나 AI 같은 정보 기술은 일직선으로 자라지 않아요. <strong>1 → 2 → 4 → 8 → 16... 이렇게 매번 두 배씩(기하급수적으로)</strong> 커져요.
        처음에는 티도 안 나게 느려 보여서 "별거 없네?" 하다가, 어느 순간 수직으로 솟아오르면서 세상을 뒤집어놓는 거죠.
      </p>
      <p>
        이 책 《마침내 특이점이 시작된다》는 20년 전 예언의 성적표를 확인하고,
        <strong>"이제 정말 코앞에 다가온 AI 융합 시대에 우리 일자리, 건강, 정체성, 그리고 위험은 어떻게 될까?"</strong>를 차근차근 풀어주는 미래 안내서예요.
        자, 그럼 1장부터 같이 가볼까요?
      </p>
    `
  },

  {
    id: 'ch-1',
    badge: '1장',
    shortTitle: '우리는 진화의 6단계 중 어디쯤?',
    title: '우리는 진화의 6단계 중 어디쯤 와 있을까?',
    engTitle: 'Chapter 1: Where Are We in the Six Stages?',
    readTime: '6분',
    tldr: '기술은 스스로를 업그레이드하며 점점 빨라지는 "수확 가속의 법칙"을 따르고 있어요. 우주 진화의 6단계 중 우리는 지금 4단계(기술)를 지나 5단계(인간과 AI의 융합) 문턱에 서 있답니다.',
    html: `
      <p>
        스마트폰 하나를 생각해 볼까요? 지금 주머니에 들어있는 스마트폰은 1969년 인류를 달에 보냈던 아폴로 우주선 컴퓨터보다 수백만 배나 더 똑똑해요.
        가격은 어떨까요? 옛날엔 수백억 원짜리 방 하나만 한 컴퓨터가 하던 일을, 지금은 몇십만 원짜리 작은 기기가 훨씬 빠르게 해내죠.
      </p>
      <p>
        커즈와일은 이런 현상을 <strong>'수확 가속의 법칙(Law of Accelerating Returns)'</strong>이라고 불러요.
        이름은 좀 거창해 보이지만, 뜻은 엄청 간단해요.
        <strong>"좋은 도구를 만들면, 그 도구로 다음 도구를 더 빨리, 더 싸게, 더 멋지게 만들 수 있다!"</strong>는 거예요.
        컴퓨터가 좋아지니 더 좋은 컴퓨터 칩을 설계하고, AI가 똑똑해지니 그 AI가 더 똑똑한 AI를 만드는 선순환이 계속 빨라지는 거죠.
      </p>

      <div class="widget-box" id="expWidget">
        <div class="widget-header">
          <h3 class="widget-title">⚡ 직접 느껴보기: 30걸음의 마법</h3>
          <span class="widget-tag">인터랙티브 시뮬레이터</span>
        </div>
        <p class="widget-desc">
          슬라이더를 오른쪽으로 밀어보세요! 매번 1m씩 똑같이 걷는 <strong>직선 걸음(선형)</strong>과, 걸을 때마다 보폭이 2배씩 커지는 <strong>두 배 걸음(기하급수)</strong>이 30걸음 뒤에 얼마나 달라질까요?
        </p>
        <div class="slider-row">
          <input type="range" id="stepSlider" min="1" max="30" value="10" aria-label="걸음 수 조절" />
          <div class="slider-value" id="stepValue">10걸음</div>
        </div>
        <div class="compare-cards">
          <div class="compare-card">
            <div class="compare-label">우리 뇌의 직관 (선형: 매번 +1m)</div>
            <div class="compare-num" id="linearResult">10 m</div>
            <p class="compare-sub" id="linearDesc">동네 골목길 조금 걸어간 거리예요.</p>
          </div>
          <div class="compare-card highlight">
            <div class="compare-label">기술의 실제 속도 (기하급수: 매번 ×2)</div>
            <div class="compare-num" id="expResult">1,024 m</div>
            <p class="compare-sub" id="expDesc">벌써 1km를 넘었어요!</p>
          </div>
        </div>
      </div>

      <p>
        어떠세요? 30걸음까지 밀어보면 소름이 쫙 돋죠.
        직선으로 걸으면 겨우 30m(버스 두 대 길이)인데, 두 배씩 뛰면 무려 <strong>약 10억 미터, 지구를 26바퀴나 돌고도 남는 거리</strong>가 돼요!
        우리가 AI 발전을 보고 "어? 작년까지만 해도 어설펐는데 왜 갑자기 이렇게 잘해?" 하고 깜짝 놀라는 이유가 바로 이거예요.
        기하급수 곡선의 '무릎(꺾여서 수직으로 치솟는 구간)'을 막 지나고 있거든요.
      </p>

      <figure class="concept-figure">
        <img src="assets/images/ch1-exponential.jpg" alt="기하급수 곡선과 진화의 6단계를 표현한 개념 일러스트" data-zoom-src="assets/images/ch1-exponential.jpg" data-zoom-caption="수확 가속의 법칙을 따라 올라가는 우주 진화의 6단계 — Nano Banana 3 개념 일러스트" />
        <figcaption>
          <span class="fig-badge">Nano Banana 3 · 개념 일러스트</span>
          원자에서 시작해 DNA, 뇌, 컴퓨터를 거쳐 인간과 AI의 융합, 그리고 우주 전체로 지능이 퍼져나가는 '진화의 6단계'를 기하급수 곡선으로 표현했어요.
        </figcaption>
      </figure>

      <h2>우주 진화의 6단계: 우리는 지금 어디쯤?</h2>
      <p>
        커즈와일은 빅뱅 이후 지금까지의 역사를 <strong>'정보가 얼마나 똑똑하게 쌓이고 전달되는가'</strong>를 기준으로 6단계로 나눴어요.
        아래 버튼을 하나씩 눌러보면서 우리가 지금 어디에 서 있는지 확인해 보세요!
      </p>

      <div class="widget-box" id="epochWidget">
        <div class="widget-header">
          <h3 class="widget-title">🌌 진화의 6단계 탐험기</h3>
          <span class="widget-tag">클릭해서 확인</span>
        </div>
        <div class="epoch-tabs" role="tablist">
          <button class="epoch-tab" data-epoch="0">1단계</button>
          <button class="epoch-tab" data-epoch="1">2단계</button>
          <button class="epoch-tab" data-epoch="2">3단계</button>
          <button class="epoch-tab" data-epoch="3">4단계</button>
          <button class="epoch-tab active" data-epoch="4">5단계 ★</button>
          <button class="epoch-tab" data-epoch="5">6단계</button>
        </div>
        <div class="epoch-panel" id="epochPanel">
          <h4>5단계: 인간 지능과 기술의 융합 (지금 우리가 들어서는 문턱!)</h4>
          <p>인간의 생물학적 뇌와 인공지능·클라우드가 하나로 이어지는 시대예요. 커즈와일은 우리가 4단계(기술)의 끝자락을 지나 바로 이 5단계로 막 발을 내딛고 있다고 말해요.</p>
        </div>
      </div>

      <p>
        놀라운 건 단계가 올라갈수록 <strong>다음 단계로 넘어가는 시간이 엄청나게 짧아진다</strong>는 점이에요.
        생명이 탄생하는 데는 수십억 년이 걸렸지만, 인류가 컴퓨터를 만들고 AI와 결합하는 데는 고작 몇십 년밖에 안 걸리거든요.
        진화가 생물학의 느린 바통을 기술에게 넘겨주면서 속도가 말 그대로 로켓처럼 빨라진 거예요.
      </p>
    `
  },

  {
    id: 'ch-2',
    badge: '2장',
    shortTitle: '지능을 다시 만들다: 뇌와 클라우드',
    title: '지능을 다시 만들다: 내 머리가 클라우드와 연결된다면?',
    engTitle: 'Chapter 2: Reinventing Intelligence',
    readTime: '6분',
    tldr: '인간 뇌의 신피질은 약 3억 개의 패턴 인식 모듈로 이뤄져 있어요. 요즘 AI(딥러닝·LLM)도 똑같은 원리로 작동하죠. 머지않아 우리 뇌를 클라우드 AI에 직접 연결해 지능을 수백만 배로 넓히게 될 거예요.',
    html: `
      <p>
        "AI가 아무리 똑똑해져도 사람 뇌랑은 근본적으로 다르지 않나요?"
        많은 분들이 이렇게 물어보세요. 그런데 2장에서 커즈와일은 최신 뇌과학과 AI 연구를 보여주며 <strong>"사실 인간 뇌와 요즘 딥러닝 AI는 핵심 원리가 놀라울 정도로 비슷해!"</strong>라고 설명해요.
      </p>

      <h2>우리 머릿속 3억 개의 작은 팀원들</h2>
      <p>
        인간이 다른 동물보다 훨씬 복잡한 생각과 대화를 할 수 있는 비밀은 뇌 바깥쪽을 감싸고 있는 <strong>'신피질(Neocortex)'</strong>에 있어요.
        신피질 안에는 약 <strong>3억 개의 작은 패턴 인식 모듈</strong>이 차곡차곡 층을 쌓아 일하고 있거든요.
      </p>
      <p>
        예를 들어 우리가 '사과'라는 글자를 읽을 때를 볼까요?
      </p>
      <ul>
        <li>맨 아래층 팀원은 "어? 동그란 선이랑 직선이 보이네!" 하고 모양을 알아봐요.</li>
        <li>중간층 팀원은 "아, 이건 'ㅅ', 'ㅏ', 'ㄱ', 'ㅘ'라는 글자구나!" 하고 조합해요.</li>
        <li>맨 위층 팀원은 "빨갛고 달콤한 과일, 사과! 어릴 때 먹던 그 맛!" 하고 의미와 추억까지 떠올리죠.</li>
      </ul>
      <p>
        놀랍게도 챗GPT 같은 최신 대규모 언어 모델(LLM)과 딥러닝 신경망도 <strong>정확히 이런 계층적 패턴 인식 구조</strong>를 흉내 내서 만들어졌어요.
        그래서 AI가 언어를 이해하고, 그림을 그리고, 추론까지 해내는 속도가 갑자기 폭발한 거예요.
      </p>

      <div class="callout easy">
        <div class="callout-title">💡 AI 역사 속 두 진영의 대결: 기호주의 vs 연결주의</div>
        <p>
          옛날 AI 연구자들은 두 편으로 나뉘어 싸웠대요.
          <strong>기호주의(Symbolic AI)</strong>는 "세상의 모든 규칙을 사람이 직접 코드로 짜 넣자!"는 쪽이었고,
          <strong>연결주의(Connectionist AI)</strong>는 "인간 뇌의 신경망처럼 스스로 패턴을 배우게 하자!"는 쪽이었죠.
          결국 승자는 <strong>연결주의(딥러닝)</strong>였어요. 우리 신피질이 일하는 방식을 그대로 따라 했더니 비로소 인간처럼 말하고 추론하기 시작했거든요!
        </p>
      </div>

      <figure class="concept-figure">
        <img src="assets/images/ch2-neocortex.jpg" alt="인간의 신피질이 클라우드 AI와 부드럽게 연결되는 모습" data-zoom-src="assets/images/ch2-neocortex.jpg" data-zoom-caption="두개골의 물리적 한계를 넘어 클라우드로 확장되는 신피질 — Nano Banana 3 개념 일러스트" />
        <figcaption>
          <span class="fig-badge">Nano Banana 3 · 개념 일러스트</span>
          인간 두개골 크기는 더 이상 커질 수 없지만, 뇌와 클라우드 AI를 부드럽게 연결하면 마치 머릿속에 무한대의 도서관과 슈퍼컴퓨터를 달아놓는 셈이 돼요.
        </figcaption>
      </figure>

      <h2>두개골의 한계를 넘는 방법: 뇌-클라우드 연결</h2>
      <p>
        우리 뇌는 정말 훌륭하지만 딱 하나 치명적인 한계가 있어요. <strong>두개골 크기 때문에 신피질을 더 늘릴 수가 없다</strong>는 거죠.
        머리가 지금보다 두 배 커지면 아기가 태어날 수도 없고 목이 버티지도 못할 테니까요.
      </p>
      <p>
        그래서 커즈와일이 제시하는 다음 진화 단계가 바로 <strong>뇌-컴퓨터 인터페이스(BCI)</strong>예요.
        지금은 스마트폰을 손으로 두드려 검색하지만, 2030년대가 되면 아주 안전하고 미세한 나노 기술로 우리 신피질의 맨 위층을 클라우드 AI와 직접 연결하게 된다는 거예요.
      </p>

      <div class="callout tip">
        <div class="callout-title">🚀 뇌가 클라우드에 연결되면 어떤 느낌일까?</div>
        <p>
          "어, 그 영화 제목 뭐였지?" 하고 떠올리는 순간, 휴대폰을 꺼낼 필요도 없이 <strong>원래 내 기억이었던 것처럼 자연스럽게 답이 떠오르는 느낌</strong>이에요.
          외국어도, 복잡한 수학도, 새로운 예술적 영감도 필요할 때마다 클라우드에서 신피질 모듈을 빌려 쓰듯 확장할 수 있죠.
          커즈와일은 이걸 <em>"기계에게 지배당하는 게 아니라, 우리가 더 깊고 풍성한 인간이 되는 것"</em>이라고 불러요.
        </p>
      </div>

      <h2>2029년, 왜 하필 그 해일까?</h2>
      <p>
        커즈와일은 1999년부터 지금까지 단 한 번도 바꾸지 않고 <strong>"2029년에 AI가 인간 수준의 범용인공지능(AGI)에 도달한다"</strong>고 말해왔어요.
        컴퓨팅 가격 대비 성능이 해마다 기하급수적으로 좋아지고 있고, 알고리즘 효율도 눈부시게 발전하고 있기 때문이죠.
        이미 2020년대 중반을 지나면서, 2029년이라는 숫자는 더 이상 허황된 공상이 아니라 정말 코앞의 일정표처럼 다가왔어요.
      </p>
    `
  },

  {
    id: 'ch-3',
    badge: '3장',
    shortTitle: '나는 누구인가? 기계와 합쳐져도 나일까?',
    title: '나는 누구인가? 기계와 합쳐져도 여전히 "나"일까?',
    engTitle: 'Chapter 3: Who Am I?',
    readTime: '5분',
    tldr: '내 몸의 세포는 몇 년마다 싹 바뀌지만 우리는 여전히 "나"라고 느끼죠. "나"는 물질이 아니라 기억과 성격이라는 "패턴"이기 때문이에요. AI와 합쳐져도 그 패턴이 이어진다면 여전히 나예요.',
    html: `
      <p>
        여기까지 읽으면 슬슬 철학적인 고민이 하나 떠오르실 거예요.
        <em>"잠깐만, 내 뇌가 클라우드랑 연결되고, 나중에 기억을 디지털로 백업까지 한다면... 그건 정말 '나'일까? 아니면 나를 흉내 낸 복제품일까?"</em>
      </p>
      <p>
        3장은 바로 이 가장 깊고도 흥미로운 질문, <strong>'정체성과 의식'</strong>을 다뤄요.
        커즈와일은 여기서 아주 멋진 비유 하나를 꺼내 들어요.
      </p>

      <figure class="concept-figure">
        <img src="assets/images/ch3-identity.jpg" alt="흐르는 빛의 강물이 인간의 옆모습을 이루는 패턴주의 개념 일러스트" data-zoom-src="assets/images/ch3-identity.jpg" data-zoom-caption="물방울은 매 순간 바뀌지만 강물은 그대로 흐르듯, '나'는 계속 이어지는 정보의 패턴이다 — Nano Banana 3 개념 일러스트" />
        <figcaption>
          <span class="fig-badge">Nano Banana 3 · 개념 일러스트</span>
          어제의 물방울과 오늘의 물방울은 완전히 다르지만 우리는 여전히 같은 '한강'이라고 불러요. 인간도 마찬가지라는 게 '패턴주의(Patternism)'예요.
        </figcaption>
      </figure>

      <h2>나는 '고기 덩어리'가 아니라 '흐르는 강물'이다</h2>
      <p>
        생각해 보면 우리 몸을 이루는 원자랑 세포는 가만히 있지 않아요.
        숨 쉬고 밥 먹고 자는 동안 <strong>우리 몸의 수많은 세포와 분자는 몇 주, 몇 년마다 끊임없이 새것으로 갈아 끼워지거든요.</strong>
        10년 전의 나와 지금의 나를 이루는 물리적 재료(원자)는 대부분 다른 것들이에요.
      </p>
      <p>
        그런데도 우리는 "10년 전 그 사람도 나고, 지금도 나야!"라고 확신하죠. 왜일까요?
        내 기억, 말투, 좋아하는 음식, 가치관 같은 <strong>'정보의 패턴(Pattern)'이 끊기지 않고 부드럽게 이어져 왔기 때문</strong>이에요.
      </p>

      <div class="callout easy">
        <div class="callout-title">💡 쉽게 말해 '패턴주의(Patternism)'란?</div>
        <p>
          "나를 나답게 만드는 건 내 몸의 재료(탄소·물·세포)가 아니라, 그 위에 흐르는 <strong>기억과 성격의 설계도(패턴)</strong>다!"라는 생각이에요.
          마치 좋아하는 노래가 LP판에 담겨 있든, CD에 담겨 있든, 스마트폰 MP3 파일로 담겨 있든 <strong>똑같은 그 노래</strong>인 것과 같아요.
        </p>
      </div>

      <h2>AI도 정말 '느낌(의식)'을 가질 수 있을까?</h2>
      <p>
        여기서 철학자들이 <strong>'의식의 어려운 문제(Hard Problem of Consciousness)'</strong>라고 부르는 질문이 나와요.
        우리가 딸기를 먹을 때 느끼는 달콤함, 빨간색을 볼 때 느끼는 그 생생한 느낌을 <strong>'감각질(Qualia)'</strong>이라고 부르거든요.
        "AI가 아무리 사람처럼 '아, 슬퍼요'라고 말해도, 진짜 마음속으로 슬픔을 느낄까? 아니면 그럴듯하게 연기만 하는 걸까?" 하는 문제죠.
      </p>
      <p>
        커즈와일은 만약 미래의 AI가 인간 뇌만큼 복잡하게 생각하고 감정을 표현하며 "나를 끄지 말아 주세요"라고 호소한다면,
        <strong>우리가 그 AI에게 의식이 없다고 함부로 단정 지을 수 없으며, 의식을 가진 AI를 대하는 윤리적 기준</strong>도 진지하게 고민해야 한다고 말해요.
      </p>

      <h2>점진적 업그레이드, 그리고 '애프터 라이프'</h2>
      <p>
        커즈와일은 어느 날 갑자기 내 뇌를 통째로 복사해서 다른 로봇에 넣으면 "어? 저건 나랑 별개인 쌍둥이잖아?"라고 느낄 수 있다고 인정해요.
        대신 <strong>내 생물학적 뇌에 클라우드 기능이 조금씩, 점진적으로 더해지는 방식</strong>이라면 어떨까요?
        마치 어제보다 오늘 조금 더 배우고 성장해도 여전히 '나'인 것처럼, 우리의 자아도 끊김 없이 자연스럽게 확장된다는 거예요.
      </p>
      <p>
        또 한 가지 뭉클한 이야기도 나와요. 커즈와일은 돌아가신 아버지 프레드 커즈와일의 편지, 일기, 영상, 음악 기록을 모아서 AI로 재현하는 프로젝트를 오랫동안 해왔어요.
        미래에는 떠난 사람의 디지털 흔적과 DNA 정보 등을 바탕으로 <strong>사랑하는 이의 기억과 대화를 다시 만나는 '애프터 라이프(After Life)' 기술</strong>도 현실이 될 수 있다고 말하죠.
        물론 그게 진짜 그 사람인지, 그리움을 달래주는 정교한 기억의 거울인지는 우리가 앞으로 계속 고민해야 할 숙제예요.
      </p>
    `
  },

  {
    id: 'ch-4',
    badge: '4장',
    shortTitle: '세상은 정말 좋아지고 있을까?',
    title: '뉴스는 우울한데, 세상은 정말 좋아지고 있을까?',
    engTitle: 'Chapter 4: Life Is Getting Exponentially Better',
    readTime: '5분',
    tldr: '매일 뉴스를 보면 세상이 당장이라도 망할 것 같지만, 긴 시간의 데이터를 보면 빈곤·문맹·질병은 역사상 최저 수준으로 줄었고 기대수명과 청정에너지는 폭발적으로 좋아지고 있어요.',
    html: `
      <p>
        솔직히 아침마다 뉴스 틀면 한숨부터 나오죠? 전쟁, 사건·사고, 경기 침체, 기후 위기...
        "세상이 점점 더 살기 힘들어지는 거 아니야?" 하는 기분이 드는 게 너무 당연해요.
      </p>
      <p>
        그런데 4장에서 커즈와일은 엄청난 양의 실제 통계 데이터를 펼쳐 보이며 이렇게 말해요.
        <strong>"우리가 그렇게 느끼는 건 세상이 나빠져서가 아니라, 인간 뇌가 원래 '좋은 추세'보다 '당장의 위협'에 민감하게 진화했고, 나쁜 소식만 실시간으로 우리 스마트폰에 쏟아지기 때문이야!"</strong>
      </p>
      <p>
        또 한 가지 놓치기 쉬운 사실이 있어요. 정보 기술은 생각보다 훨씬 강력한 <strong>'위대한 민주화 도구'</strong>라는 점이에요.
        옛날엔 왕이나 억만장자만 누리던 방대한 지식, 번역, 교육, 의료 정보를 지금은 전 세계 수십억 명이 주머니 속 스마트폰 하나로 공짜처럼 누리고 있거든요.
      </p>

      <h2>뉴스가 안 보여주는 조용한 기적들</h2>
      <p>
        뉴스는 "오늘도 전 세계에서 수만 명이 극심한 가난에서 벗어났습니다" 같은 기사를 내지 않아요. 천천히, 매일 조금씩 좋아지는 일은 자극적이지 않으니까요.
        하지만 100년, 200년 단위로 한 발짝 떨어져서 숫자를 보면 완전히 다른 그림이 펼쳐져요.
      </p>
      <ul>
        <li><strong>극심한 빈곤의 급감:</strong> 200년 전에는 전 세계 인구의 약 80~90%가 하루 끼니를 걱정하는 극빈층이었지만, 지금은 10% 아래로 뚝 떨어졌어요.</li>
        <li><strong>기대수명의 두 배 점프:</strong> 1800년대 전 세계 평균 수명은 겨우 30세 안팎이었어요. 지금은 70세를 훌쩍 넘겼죠.</li>
        <li><strong>읽고 쓸 줄 아는 사람들:</strong> 옛날엔 소수 귀족만 글을 읽었지만, 이제 전 세계 성인의 85% 이상이 글을 읽고 스마트폰으로 전 세계 지식에 접속해요.</li>
        <li><strong>폭력과 전쟁 사망률:</strong> 여전히 비극적인 전쟁이 있지만, 전체 인구 대비 폭력으로 목숨을 잃는 비율은 역사상 어느 시대보다 훨씬 낮아졌어요.</li>
      </ul>

      <div class="callout tip">
        <div class="callout-title">☀️ 에너지 걱정도 끝? 태양광의 기하급수 마법!</div>
        <p>
          많은 사람들이 "AI 돌리느라 전기가 부족해지고 지구가 망하는 거 아니야?"라고 걱정하죠.
          커즈와일은 여기서 <strong>태양광 에너지</strong>를 예로 들어요.
          태양광 패널도 반도체처럼 정보 기술이라서, 가격이 수십 년 동안 기하급수적으로 싸지고 효율은 계속 올라가고 있거든요.
          지구에 쏟아지는 햇빛의 아주 작은 일부(약 0.01% 수준)만 모아도 인류 전체가 쓰는 에너지를 전부 충당하고도 남아요.
          조만간 <strong>깨끗하고 거의 공짜에 가까운 에너지 시대</strong>가 오면서, 식량·물·생필품 가격도 뚝 떨어지는 '풍요의 시대'가 열린다는 게 커즈와일의 전망이에요.
        </p>
      </div>

      <p>
        물론 세상에 문제가 없다는 뜻은 아니에요. 해결해야 할 과제가 산더미죠.
        하지만 커즈와일이 강조하고 싶은 건 이거예요.
        <strong>"인류는 기술 덕분에 지금까지 어마어마한 진보를 이뤄왔고, 앞으로 AI와 청정에너지가 더해지면 그 속도는 더 빨라질 거라는 희망을 잃지 말자!"</strong>
      </p>
    `
  },

  {
    id: 'ch-5',
    badge: '5장',
    shortTitle: '일자리의 미래: 내 밥그릇은?',
    title: '일자리의 미래: AI가 내 밥그릇을 뺏을까, 도와줄까?',
    engTitle: 'Chapter 5: The Future of Jobs: Good or Bad?',
    readTime: '5분',
    tldr: 'AI가 단순 반복 업무를 빠르게 대체하는 건 맞아요. 하지만 역사상 기술은 사라진 직업보다 더 새롭고 창의적인 직업을 많이 만들었고, 과도기에는 기본소득(UBI) 같은 사회적 안전망이 중요해질 거예요.',
    html: `
      <p>
        아마 이 책에서 가장 현실적으로 와닿는 챕터가 바로 5장일 거예요.
        <em>"다 좋은데... 그래서 AI가 내 일자리 뺏으면 나 뭐 먹고 살아?"</em>
        직장인, 학생, 자영업자 누구에게나 제일 무거운 고민이죠.
      </p>

      <h2>200년 전에도 똑같은 걱정을 했대요</h2>
      <p>
        1800년대 미국에서는 일하는 사람 10명 중 8명이 농부였어요.
        만약 그때 누군가 나타나서 "앞으로 트랙터랑 기계가 나와서 농부 일자리의 98%가 사라질 겁니다!"라고 했다면 다들 패닉에 빠졌겠죠. "그럼 나머지 사람들은 다 굶어 죽으란 말이야?!" 하면서요.
      </p>
      <p>
        그런데 실제로 무슨 일이 일어났나요?
        지금 농업에 종사하는 사람은 2% 남짓이지만, 사람들이 다 실업자가 되진 않았어요.
        대신 1800년대 사람들이 이름조차 상상 못 했던 <strong>웹 디자이너, 유튜버, 앱 개발자, 항공 승무원, 데이터 분석가, 바리스타</strong> 같은 수많은 새 직업이 생겨났죠.
      </p>

      <div class="callout easy">
        <div class="callout-title">💡 이번엔 속도가 너무 빨라서 다르지 않을까요?</div>
        <p>
          맞아요! 커즈와일도 <strong>자율주행</strong>이나 생성형 AI처럼 이번 변화는 옛날 산업혁명보다 <strong>훨씬 빠르다</strong>는 걸 잘 알아요.
          과거에는 기존 기술이 사라지고(탈숙련) 새 기술을 배우는(재숙련) 흐름이 반복됐지만, 앞으로는 AI가 너무 많은 일을 대신하면서 아예 전통적 의미의 숙련이 필요 없어지는 <strong>'비숙련화(Unskilling)'</strong> 전환기까지 올 수 있거든요.
          그래서 커즈와일은 <strong>과도기의 충격을 막아줄 안전망</strong>이 꼭 필요하다고 말해요.
        </p>
      </div>

      <h2>풍요 + 보편적 기본소득(UBI)의 시대</h2>
      <p>
        AI와 로봇이 농사짓고, 물건 만들고, 배송까지 싸게 해내면 어떤 일이 벌어질까요?
        생활에 꼭 필요한 의식주, 교육, 의료 비용이 엄청나게 내려가요.
        커즈와일은 2030년대가 되면 많은 나라에서 <strong>보편적 기본소득(UBI: Universal Basic Income)</strong> 같은 제도가 자연스럽게 자리 잡을 거라고 봐요.
      </p>
      <p>
        돈 벌기 위해 억지로 하기 싫은 단순 노동을 하는 대신, 기본적인 생활은 사회와 기술의 풍요로 보장받고,
        사람들은 <strong>예술, 연구, 돌봄, 커뮤니티, 창업, 놀이처럼 진짜 하고 싶고 의미 있는 일</strong>에 에너지를 쏟는 세상으로 넘어간다는 거예요.
      </p>
      <blockquote>
        "기술은 인간에게서 '일할 가치'를 뺏는 게 아니라, '생존을 위한 고된 반복 노동'에서 우리를 해방시켜 줄 것입니다."
      </blockquote>
      <p>
        당장 우리에게 필요한 건 AI랑 억지로 암기·계산 대결을 하는 게 아니에요.
        <strong>AI를 내 유능한 비서로 부릴 줄 아는 능력, 좋은 질문을 던지는 힘, 그리고 사람과 공감하고 연결하는 능력</strong>을 키우는 게 가장 든든한 무기랍니다.
      </p>
    `
  },

  {
    id: 'ch-6',
    badge: '6장',
    shortTitle: '향후 30년, 늙지 않을 수 있을까?',
    title: '앞으로 30년, 우리는 늙지 않을 수 있을까?',
    engTitle: 'Chapter 6: The Next Thirty Years in Health and Well-Being',
    readTime: '6분',
    tldr: 'AI가 신약을 빛의 속도로 찾고, 2030년대엔 혈관 속 나노봇이 노화된 세포를 직접 수리해요. 1년 살 때마다 기대수명이 1년 이상 늘어나는 "수명 탈출 속도"에 도달하면 노화도 치료할 수 있는 병이 됩니다.',
    html: `
      <p>
        "건강하게 150살, 아니 원하는 만큼 오래 살 수 있다면 어떨까요?"
        커즈와일이 이 책에서 가장 열정적으로 이야기하는 분야가 바로 <strong>건강과 장수(노화 극복)</strong>예요.
        핵심은 <strong>"의학이 이제 드디어 '정보 기술(IT)'로 변했다!"</strong>는 거예요. 우리 몸의 DNA와 세포도 결국 디지털 데이터처럼 분석하고 시뮬레이션할 수 있게 되면서, 의학도 스마트폰처럼 기하급수적으로 발전하기 시작했거든요.
      </p>

      <h2>1년 살면 수명이 1년 이상 늘어난다? '수명 탈출 속도'</h2>
      <p>
        이 챕터의 핵심 키워드는 딱 하나, <strong>'수명 탈출 속도(Longevity Escape Velocity, LEV)'</strong>예요.
        말은 좀 어렵지만 원리는 초등학생도 이해할 수 있어요!
      </p>
      <p>
        지금까지는 우리가 1년 나이를 먹으면, 의학 기술 덕분에 평균 수명이 대략 2~3개월 정도 늘어나요. 여전히 늙는 속도가 의학보다 빠르죠.
        그런데 AI가 생물학을 완벽히 시뮬레이션하고 신약을 며칠 만에 설계하기 시작하면 어떻게 될까요?
        어느 순간 <strong>우리가 1년을 살아가는 동안, 의학 기술이 우리 수명을 1년보다 더 많이(예: 1년 3개월씩) 늘려주는 지점</strong>이 와요!
      </p>
      <p>
        로켓이 지구 중력을 이겨내고 우주로 날아가는 '탈출 속도'처럼, <strong>의학의 발전 속도가 노화의 속도를 추월하는 순간</strong> — 바로 이게 수명 탈출 속도예요.
        커즈와일은 이 시점이 빠르면 2020년대 후반~2030년대에 찾아온다고 봐요.
      </p>

      <div class="widget-box" id="bridgeWidget">
        <div class="widget-header">
          <h3 class="widget-title">🌉 영생을 향한 4개의 다리 (Bridge 1 → 4)</h3>
          <span class="widget-tag">단계별 클릭</span>
        </div>
        <p class="widget-desc">
          커즈와일은 지금 당장 불로장생 약을 기다리는 게 아니라, <strong>"첫 번째 다리를 건너 두 번째 다리까지 버티자!"</strong>는 전략을 제안해요. 각 다리를 눌러보세요!
        </p>
        <div class="bridge-grid">
          <button class="bridge-btn active" data-bridge="0">1단계 다리<br/><small>현재</small></button>
          <button class="bridge-btn" data-bridge="1">2단계 다리<br/><small>2020s~30s</small></button>
          <button class="bridge-btn" data-bridge="2">3단계 다리<br/><small>2030s~40s</small></button>
          <button class="bridge-btn" data-bridge="3">4단계 다리<br/><small>2040s 이후</small></button>
        </div>
        <div class="epoch-panel" id="bridgePanel">
          <h4>1단계 다리: 지금 할 수 있는 최고의 건강 관리</h4>
          <p>균형 잡힌 식단, 꾸준한 운동, 충분한 수면, 정기 검진과 맞춤형 영양 관리로 몸을 건강하게 지켜서 '2단계 다리'가 완성될 때까지 건강하게 도착하는 단계예요.</p>
        </div>
      </div>

      <figure class="concept-figure">
        <img src="assets/images/ch6-nanobots.jpg" alt="혈관 속 적혈구 사이를 헤엄치며 세포를 치료하는 친근한 나노봇 일러스트" data-zoom-src="assets/images/ch6-nanobots.jpg" data-zoom-caption="혈관 속을 순찰하며 손상된 세포를 고쳐주는 초소형 의료 나노봇 — Nano Banana 3 개념 일러스트" />
        <figcaption>
          <span class="fig-badge">Nano Banana 3 · 개념 일러스트</span>
          적혈구 크기만 한 초소형 나노봇 의사들이 혈관 속을 24시간 순찰하면서, 암세포나 혈관 찌꺼기를 발견하자마자 조용히 고쳐주는 미래 의학의 모습이에요.
        </figcaption>
      </figure>

      <h2>내 몸속의 24시간 주치의, 나노봇</h2>
      <p>
        우리가 감기에 걸리거나 암이 생겼을 때 병원에 가서 약을 먹으면, 약물이 온몸에 퍼지면서 부작용도 생기곤 하죠.
        하지만 2030년대에 등장할 <strong>의료용 나노봇(Nanobots)</strong>은 완전히 차원이 달라요.
      </p>
      <p>
        적혈구만큼 아주 작은 로봇 수백만 개가 혈관을 타고 돌아다니면서, 막힌 혈관을 청소하고, 암세포만 콕 집어 없애고, 낡은 세포의 DNA 손상을 실시간으로 수리해 주는 거예요.
        심지어 AI 덕분에 동물 실험이나 몇 년씩 걸리는 임상 시험을 <strong>컴퓨터 속 '디지털 인간 시뮬레이션'</strong>으로 먼저 수백만 번 돌려볼 수 있어서, 신약 개발 속도가 수십 배 빨라진다고 해요.
      </p>
    `
  },

  {
    id: 'ch-7',
    badge: '7장',
    shortTitle: '우리가 경계해야 할 진짜 위험들',
    title: '그래도 무서운 건 사실이야: 우리가 경계해야 할 위험들',
    engTitle: 'Chapter 7: Peril',
    readTime: '5분',
    tldr: '커즈와일은 무조건 "다 잘될 거야!"라고만 하지 않아요. AI 악용, 유전자 조작 바이러스(바이오테러), 나노기술 오작동 같은 심각한 위험을 솔직히 짚고, 기술을 멈추는 대신 더 강력한 방어 기술과 국제 협력이 답이라고 말해요.',
    html: `
      <p>
        여기까지 읽으면 이런 생각이 드실 수도 있어요.
        <em>"와, 커즈와일 아저씨 너무 꽃길만 그리는 거 아니야? 나쁜 사람들이 이 엄청난 기술을 악용하면 어떡하려고?"</em>
      </p>
      <p>
        다행히 커즈와일도 바보가 아니에요. 7장 '위험(Peril)'에서는 기술이 가져올 수 있는 <strong>가장 끔찍한 시나리오들</strong>을 숨기지 않고 정면으로 꺼내 놓아요.
      </p>

      <h2>커즈와일이 꼽은 3대 핵심 위험</h2>
      <div class="callout warn">
        <div class="callout-title">⚠️ 1. 바이오 위험 (인공 바이러스와 바이오테러)</div>
        <p>
          AI가 신약을 쉽게 설계한다는 건, 반대로 나쁜 마음만 먹으면 <strong>위험한 바이러스도 훨씬 쉽게 만들 수 있다</strong>는 뜻이에요.
          실수로 연구실에서 유출되거나 테러에 악용되면 인류 전체가 큰 위기를 맞을 수 있죠.
        </p>
      </div>

      <div class="callout warn">
        <div class="callout-title">⚠️ 2. 나노기술 오작동 ('회색 점액' 문제)</div>
        <p>
          스스로 복제하는 나노봇이 고장 나서 멈추지 않고 주변의 모든 물질을 집어삼키며 증식하면 어떻게 될까요?
          과학계에서는 이걸 '회색 점액(Gray Goo)' 시나리오라고 불러요.
        </p>
      </div>

      <div class="callout warn">
        <div class="callout-title">⚠️ 3. AI 정렬 문제(Alignment)와 사이버 범죄</div>
        <p>
          인간보다 훨씬 똑똑한 AI가 <strong>인간의 가치관·윤리와 어긋난 목표를 추구하는 'AI 정렬 문제(AI Alignment Problem)'</strong>가 가장 큰 숙제예요.
          여기에 정교한 사이버 범죄·대규모 감시·자율 무기 등에 악용될 위험도 분명히 존재하죠.
        </p>
      </div>

      <h2>그렇다면 기술 개발을 당장 멈춰야 할까요?</h2>
      <p>
        커즈와일의 대답은 단호해요. <strong>"아니, 멈출 수도 없고 멈춰서도 안 돼!"</strong>
      </p>
      <p>
        두 가지 이유가 있어요.
        첫째, 착한 연구자들이 개발을 멈춘다고 해서 나쁜 세력이나 비밀 연구실이 멈춰주진 않아요. 오히려 <strong>방어할 방패 없이 무방비 상태</strong>가 될 뿐이죠.
        둘째, 기술을 멈추면 지금 이 순간에도 질병과 가난으로 고통받는 수억 명의 사람들을 구할 기회까지 포기하게 돼요.
      </p>
      <p>
        그래서 커즈와일이 내놓는 해법은 <strong>'방어 기술(Defensive Tech)의 선제적 개발', '국제 협력', 그리고 '나노기술 면역 체계(Nanotechnology Immune System)'</strong>예요.
        우리 몸의 백혈구가 나쁜 세균을 즉시 잡아내듯, 나쁜 AI는 감시 AI로 막고, 새로운 바이러스나 오작동 나노봇은 실시간으로 탐지·중화하는 강력한 방어망을 미리 구축해야 한다는 거죠.
      </p>
    `
  },

  {
    id: 'ch-8',
    badge: '8장',
    shortTitle: '카산드라와의 대화: 날카로운 반론들',
    title: '카산드라와의 대화: "커즈와일, 너무 낙관적인 거 아니야?"',
    engTitle: 'Chapter 8: Dialogue with Cassandra',
    readTime: '6분',
    tldr: '책의 마지막 장은 그리스 신화의 비극적 예언자 "카산드라"와의 가상 대화예요. "부자만 영생하는 거 아냐?", "나노봇은 너무 과장 아냐?" 같은 비판론자들의 송곳 질문에 커즈와일이 직접 답합니다.',
    html: `
      <p>
        책의 마지막 8장은 형식이 아주 독특해요.
        그리스 신화에서 <em>'틀림없이 맞는 예언을 하지만 아무도 믿어주지 않는 저주'</em>에 걸린 인물, <strong>카산드라(Cassandra)</strong>가 등장해 커즈와일에게 아주 날카로운 질문들을 퍼붓거든요.
        독자들이 책을 읽으며 속으로 품었을 법한 반론들을 대신 물어봐 주는 셈이죠!
      </p>

      <div class="dialogue-stack">
        <div class="dialogue-card cassandra">
          <div class="dialogue-speaker">🔥 카산드라의 질문 1: "부자들만 늙지 않고 영생하는 불공평한 세상 아니야?"</div>
          <p>
            수명 연장 기술이나 뇌-클라우드 연결이 엄청 비쌀 텐데, 결국 억만장자들만 200살씩 살고 평범한 사람들은 소외되는 디스토피아가 오는 거 아닐까요?
          </p>
        </div>
        <div class="dialogue-card ray">
          <div class="dialogue-speaker">🧭 커즈와일의 대답: "정보 기술의 역사를 봐요. 결국 모두가 쓰게 돼요!"</div>
          <p>
            1980년대 첫 휴대전화는 벽돌만 한 크기에 수백만 원이었어요. 부자들만 썼죠.
            그런데 지금은 어때요? 전 세계 개발도상국 아이들도 훨씬 더 좋은 스마트폰을 들고 다녀요.
            정보 기술은 가격이 기하급수적으로 떨어지기 때문에, 처음엔 비싸 보여도 아주 빠르게 대중화돼서 인류 전체가 혜택을 누리게 됩니다.
          </p>
        </div>

        <div class="dialogue-card cassandra">
          <div class="dialogue-speaker">🔥 카산드라의 질문 2: "2030년대 혈관 속 나노봇? 너무 공상과학 같아!"</div>
          <p>
            AI가 글을 잘 쓰는 건 알겠는데, 눈에 안 보이는 로봇이 사람 혈관을 돌아다니며 세포를 고친다는 건 실험실 수준과 현실 사이에 너무 큰 벽이 있지 않나요?
          </p>
        </div>
        <div class="dialogue-card ray">
          <div class="dialogue-speaker">🧭 커즈와일의 대답: "AI가 생물학과 나노공학의 속도까지 끌어올리고 있어요."</div>
          <p>
            옛날 방식으로 사람이 일일이 실험하면 100년 걸릴 일도, 인간 수준에 가까워진 AI가 분자 구조를 시뮬레이션하면 몇 년 만에 돌파구가 열려요.
            이미 DNA 나노구조체나 표적 약물 전달 기술, 뇌 임플란트(뉴럴링크 등)가 빠르게 현실로 들어오고 있잖아요.
          </p>
        </div>

        <div class="dialogue-card cassandra">
          <div class="dialogue-speaker">🔥 카산드라의 질문 3: "결국 AI가 인간을 쓸모없다고 없애버리면?"</div>
          <p>
            인간보다 수백만 배 똑똑한 존재가 굳이 인간을 챙겨줄 이유가 있을까요?
          </p>
        </div>
        <div class="dialogue-card ray">
          <div class="dialogue-speaker">🧭 커즈와일의 대답: "'우리 vs AI'가 아니라, AI가 곧 '확장된 우리'예요."</div>
          <p>
            AI는 외계에서 쳐들어온 침략자가 아니에요. 인류 문명과 지식이 낳은 자식이고, 곧 우리의 뇌와 연결되어 한 몸이 될 도구예요.
            안전장치와 윤리 기준을 잘 세우면서 함께 진화해 나간다면, 우리는 더 자비롭고 창의적인 존재로 거듭날 수 있습니다.
          </p>
        </div>

        <div class="dialogue-card cassandra">
          <div class="dialogue-speaker">🔥 카산드라의 질문 4: "끝없는 기술 성장이 결국 지구 환경을 망가뜨리는 거 아냐?"</div>
          <p>
            지금도 데이터센터 전기 때문에 난리인데, 기술이 기하급수적으로 커지면 지구가 버틸 수 있을까요?
          </p>
        </div>
        <div class="dialogue-card ray">
          <div class="dialogue-speaker">🧭 커즈와일의 대답: "오히려 더 작고 효율적인 청정 기술이 지구를 살려요."</div>
          <p>
            옛날의 거대한 화석연료 공장과 달리, 정보 기술과 나노기술은 점점 더 적은 자원으로 더 많은 가치를 만들어내요.
            태양광·배터리 효율이 기하급수적으로 좋아지고 AI가 에너지와 신소재를 최적화하면, 성장과 환경 보호는 충돌하지 않고 함께 갈 수 있어요.
          </p>
        </div>
      </div>

      <figure class="concept-figure">
        <img src="assets/images/ch7-balance.jpg" alt="어두운 협곡을 건너 태양광 에코 미래 도시로 이어지는 빛의 다리 일러스트" data-zoom-src="assets/images/ch7-balance.jpg" data-zoom-caption="위험이라는 협곡을 지혜와 안전장치의 다리로 건너 풍요로운 미래로 나아가는 인류 — Nano Banana 3 개념 일러스트" />
        <figcaption>
          <span class="fig-badge">Nano Banana 3 · 개념 일러스트</span>
          기술의 위험을 외면하지도, 두려움에 주저앉지도 않고, 단단한 안전의 다리를 놓으며 미래로 걸어가는 모습이 이 책의 최종 메시지예요.
        </figcaption>
      </figure>

      <h2>커즈와일 예측법의 강점과 한계, 균형 있게 보기</h2>
      <div class="callout tip">
        <div class="callout-title">🔍 커즈와일의 미래 예측법, 무엇을 잘 보고 무엇을 놓칠 수 있을까?</div>
        <p>
          <strong>강점:</strong> 컴퓨팅 성능, DNA 해독 비용, 인터넷 보급률 같은 <strong>방대한 역사적 데이터와 기하급수 곡선</strong>을 바탕으로 장기 흐름을 꿰뚫어 보는 힘이 대단해요.<br />
          <strong>한계:</strong> 반대로 기술 곡선에 집중하다 보니, <strong>예측 불가능한 돌발 변수(전쟁·팬데믹 같은 블랙 스완)</strong>나 <strong>복잡한 정치·사회·경제적 갈등</strong>이 기술 보급 속도를 늦추는 영향은 다소 가볍게 보는 경향이 있다는 지적도 받아요.
        </p>
      </div>

      <h2>이 책을 덮으며, 우리에게 남는 질문</h2>
      <p>
        커즈와일의 예언이 100% 그대로, 정확히 2029년과 2045년에 딱 맞춰 일어날지는 아무도 장담할 수 없어요.
        비평가들의 말처럼 생물학의 복잡성이나 사회적 갈등 때문에 조금 더 늦어질 수도 있고, 반대로 어떤 분야는 더 빨리 올 수도 있겠죠.
      </p>
      <p>
        하지만 분명한 건 하나예요. <strong>변화의 파도는 이미 우리 발목까지 차올랐다는 것!</strong>
        두려움에 눈을 감기보다, "이 놀라운 도구를 어떻게 쓰면 나와 내 주변 사람들의 삶이 더 행복해질까?"를 상상하고 준비하는 사람에게 미래는 가장 멋진 놀이터가 되어줄 거예요.
      </p>
    `
  },

  {
    id: 'appendix',
    badge: '부록',
    shortTitle: '쉬운 용어 사전 & 참고 자료',
    title: '한눈에 보는 쉬운 용어 사전 & 참고 자료',
    engTitle: 'Glossary & Open References',
    readTime: '3분',
    tldr: '책에 나오는 핵심 개념을 10초 만에 복습할 수 있는 쉬운 용어 사전과, 이 웹북을 만들기 위해 조사한 원서·공개 리뷰·참고 자료 목록을 정리했어요.',
    html: `
      <h2>📖 10초 복습: 쉬운 용어 사전</h2>
      <div class="glossary-grid">
        <div class="glossary-card">
          <h3 class="glossary-term">특이점</h3>
          <p class="glossary-en">The Singularity</p>
          <p class="glossary-def">인간과 AI가 완전히 융합해 지능이 폭발적으로 커지면서, 지금의 상식으로는 상상하기 힘든 완전히 새로운 시대가 열리는 분기점(커즈와일 예측: 2045년).</p>
        </div>
        <div class="glossary-card">
          <h3 class="glossary-term">수확 가속의 법칙</h3>
          <p class="glossary-en">Law of Accelerating Returns</p>
          <p class="glossary-def">더 좋은 기술이 다음 기술을 더 빨리 만들어내는 선순환 때문에, 정보 기술이 직선이 아니라 두 배씩(기하급수적으로) 발전한다는 법칙.</p>
        </div>
        <div class="glossary-card">
          <h3 class="glossary-term">범용인공지능 (AGI)</h3>
          <p class="glossary-en">Artificial General Intelligence</p>
          <p class="glossary-def">바둑만 두거나 번역만 하는 AI가 아니라, 사람처럼 어떤 분야든 스스로 배우고 대화하며 문제를 푸는 AI(커즈와일 예측: 2029년).</p>
        </div>
        <div class="glossary-card">
          <h3 class="glossary-term">신피질</h3>
          <p class="glossary-en">Neocortex</p>
          <p class="glossary-def">인간 뇌의 바깥층으로 언어, 추론, 예술 같은 고차원 생각을 담당해요. 약 3억 개의 패턴 인식 모듈로 이뤄져 있어요.</p>
        </div>
        <div class="glossary-card">
          <h3 class="glossary-term">패턴주의</h3>
          <p class="glossary-en">Patternism</p>
          <p class="glossary-def">나를 나답게 만드는 건 몸의 재료(세포)가 아니라 계속 이어지는 기억과 성격의 '정보 패턴'이라는 철학적 관점.</p>
        </div>
        <div class="glossary-card">
          <h3 class="glossary-term">수명 탈출 속도 (LEV)</h3>
          <p class="glossary-en">Longevity Escape Velocity</p>
          <p class="glossary-def">내가 1년 나이를 먹는 동안 의학 기술이 기대수명을 1년 이상 늘려줘서, 이론상 노화를 따라잡고 추월하는 시점.</p>
        </div>
        <div class="glossary-card">
          <h3 class="glossary-term">의료용 나노봇</h3>
          <p class="glossary-en">Medical Nanobots</p>
          <p class="glossary-def">적혈구 크기만 한 초소형 로봇. 혈관 속을 돌아다니며 손상된 세포를 수리하고, 나중에는 뇌와 클라우드를 연결하는 다리 역할을 해요.</p>
        </div>
        <div class="glossary-card">
          <h3 class="glossary-term">보편적 기본소득 (UBI)</h3>
          <p class="glossary-en">Universal Basic Income</p>
          <p class="glossary-def">AI 자동화로 일자리가 재편되는 과도기에, 모든 시민에게 조건 없이 기본 생활비를 지급해 안전망을 만드는 제도.</p>
        </div>
        <div class="glossary-card">
          <h3 class="glossary-term">AI 정렬 문제</h3>
          <p class="glossary-en">The AI Alignment Problem</p>
          <p class="glossary-def">인간보다 똑똑해진 AI가 엉뚱하거나 위험한 행동을 하지 않도록, 인간의 가치관과 안전 목표에 맞게 설계·통제하는 핵심 과제.</p>
        </div>
        <div class="glossary-card">
          <h3 class="glossary-term">감각질 (퀄리아)</h3>
          <p class="glossary-en">Qualia</p>
          <p class="glossary-def">"빨간색을 볼 때의 느낌", "딸기의 달콤함"처럼 주관적으로 직접 느끼는 생생한 경험. AI가 진짜 의식을 가질 수 있는지 논할 때 핵심 개념이에요.</p>
        </div>
      </div>

      <h2>🎯 완독 기념: 1분 핵심 이해도 퀴즈</h2>
      <div class="widget-box" id="quizWidget">
        <div class="widget-header">
          <h3 class="widget-title">🧠 내 특이점 이해도는 몇 점?</h3>
          <span class="widget-tag" id="quizScoreBadge">0 / 4 풀음</span>
        </div>
        <p class="widget-desc">방금 읽은 핵심 개념 4가지를 가볍게 체크해 보세요! 보기를 누르면 바로 정답과 쉬운 해설이 나와요.</p>
        <div class="quiz-list" id="quizList"></div>
      </div>

      <h2>📚 오픈소스 현황 및 참고 자료</h2>
      <div class="callout easy">
        <div class="callout-title">ℹ️ 오픈소스 참고 및 저작권 안내</div>
        <p>
          레이 커즈와일의 원서 <em>The Singularity Is Nearer</em>(2024)는 저작권이 있는 상업 출판물(Viking / Penguin Books)이므로 원문 전문을 복제하지 않았습니다.
          대신 오픈소스 학습·요약 프로젝트인 <strong>Futurismo Tropical</strong>, <strong>SI-SIN-Study-App</strong>, <strong>awesome-agi-aci-asi</strong>와 공개된 원서 목차·위키피디아·LessWrong 리뷰·국내 번역서(《마침내 특이점이 시작된다》) 서지 정보를 교차 참고하여 <strong>누구나 쉽게 이해할 수 있는 한국어 구어체 웹북</strong>으로 재구성했습니다.
        </p>
      </div>

      <ul class="ref-list">
        <li class="ref-item">
          <strong>1. 오픈소스 요약 프로젝트 — Futurismo Tropical (GitHub)</strong>
          <em>The Singularity Is Nearer</em> 전 챕터 요약, 기하급수적 사고(Pensamento Exponencial), 커즈와일 미래 예측법과 한계 분석 참고.
          <br /><a href="https://github.com/edrodrigues/futurismo-tropical" target="_blank" rel="noopener noreferrer">GitHub — edrodrigues/futurismo-tropical ↗</a>
        </li>
        <li class="ref-item">
          <strong>2. 오픈소스 학습 앱 — SI-SIN-Study-App (GitHub)</strong>
          <em>The Singularity Is Nearer</em> 8개 챕터 구조화 요약, 40개 핵심 개념, 주요 논점 및 퀴즈 구성 참고.
          <br /><a href="https://github.com/AlanSinclair-spec/SI-SIN-Study-App" target="_blank" rel="noopener noreferrer">GitHub — AlanSinclair-spec/SI-SIN-Study-App ↗</a>
        </li>
        <li class="ref-item">
          <strong>3. AGI/ASI 큐레이션 목록 — awesome-agi-aci-asi (GitHub)</strong>
          AGI·초지능(ASI)·특이점 핵심 문헌 및 제어/정렬 문제(Control &amp; Alignment) 정의 참고.
          <br /><a href="https://github.com/nellaivijay/awesome-agi-aci-asi" target="_blank" rel="noopener noreferrer">GitHub — nellaivijay/awesome-agi-aci-asi ↗</a>
        </li>
        <li class="ref-item">
          <strong>4. 원서 정보 — Ray Kurzweil (2024)</strong>
          <em>The Singularity Is Nearer: When We Merge with AI</em>, Viking / Penguin Random House.
          <br /><a href="https://en.wikipedia.org/wiki/The_Singularity_Is_Nearer" target="_blank" rel="noopener noreferrer">Wikipedia — The Singularity Is Nearer ↗</a>
        </li>
        <li class="ref-item">
          <strong>5. 국내 번역서 서지 정보 (2025)</strong>
          레이 커즈와일 저, 《마침내 특이점이 시작된다》 공개 목차 및 서지 요약 참고.
        </li>
        <li class="ref-item">
          <strong>6. 공식 미래학·예측 아카이브 &amp; 심층 리뷰</strong>
          <a href="https://www.kurzweilai.net/" target="_blank" rel="noopener noreferrer">KurzweilAI.net ↗</a> ·
          <a href="https://www.lesswrong.com/" target="_blank" rel="noopener noreferrer">LessWrong AI Reviews ↗</a>
        </li>
        <li class="ref-item">
          <strong>7. 개념 일러스트 &amp; 오픈 웹북 소스</strong>
          본 웹북의 모든 개념 일러스트는 <strong>Nano Banana 3</strong>로 제작되었으며, 소스코드는 GitHub에서 관리됩니다.
          <br /><a href="https://github.com/Seong-Park/web-book" target="_blank" rel="noopener noreferrer">GitHub — Seong-Park/web-book ↗</a>
        </li>
      </ul>
    `
  }
];
