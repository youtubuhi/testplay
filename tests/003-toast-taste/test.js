// 🟢 제목·문구·이미지는 이 파일에서 수정하세요. id는 공개 후 변경하지 마세요.

export default prepareTest({
  // 🟢 01. 기본 정보
  id: "toast-taste",
  title: "내 입맛에 딱 맞는 이삭토스트는?",
  subtitle: "이순채님, 제 토스트도 만들어 주세요! 10가지 취향으로 찾는 나의 운명 토스트.",
  category: "fun",
  published: true,
  createdAt: "2026-12-08",
  keywords: ["이삭토스트","이순채","입맛","토스트","메뉴 추천","음식","취향"],

  // 🟢 02. 이미지 및 디자인
  thumbnail: "cover.png",
  shareImage: "share.png",
  emoji: "🍞",
  theme: "peach",
  accent: "#B84A32",

  // 🟢 03. 결과 화면 및 공유 설정
  resultHeading: "나의 운명 토스트",
  descriptionHeading: "이 메뉴를 추천하는 이유",
  disclaimer: "이삭토스트와 무관한 비공식 팬메이드 취향 테스트입니다. 매장별 메뉴 및 재료가 다를 수 있으며, 맛 분류는 제작자의 추정입니다. 알레르기 판별용이 아닙니다.",
  sourceUrl: "https://www.isaac-toast.co.kr/menu/menu.php?catcode=10101000&page=1&ptype=list",

  // 🟢 04. 질문 및 선택지
  // text: 사용자에게 보이는 문구 / 나머지: 추천 기준 (수정하지 않아도 됨)
  // prefer: 좋아하는 재료·종류, preferWithout: 없는 메뉴 선호
  // taste: 원하는 맛(0~3)과 가중치, excludeTags/excludeTaste: 추천 제외
  questions: [
    { // Q01
      text: "돈가스 옆에 양배추 샐러드가 나왔다. 나는?",
      options: [
        { text: "돈가스 한입, 양배추 한입! 무조건 같이 먹는다.", prefer: {"양배추":7} },
        { text: "소스 뿌려 주면 맛있게 먹는다.", prefer: {"양배추":4,"소스":2} },
        { text: "있으면 먹고 없어도 상관없다." },
        { text: "굳이 넣지 않았으면 좋겠다.", preferWithout: {"양배추":7} },
      ],
    },
    { // Q02
      text: "짭짤한 음식에 달콤한 소스가 들어간다면?",
      options: [
        { text: "단짠 최고! 달달할수록 맛있다.", taste: {"단맛":{"target":3,"weight":4}} },
        { text: "달고 짠 맛이 적당히 섞이면 좋다.", taste: {"단맛":{"target":2,"weight":4}} },
        { text: "달기보다는 고소하고 짭짤한 게 좋다.", taste: {"단맛":{"target":1,"weight":4}} },
      ],
    },
    { // Q03
      text: "햄버거에 치즈를 추가할 수 있다면?",
      options: [
        { text: "치즈는 많을수록 맛있다. 더블치즈 가자!", taste: {"치즈풍미":{"target":3,"weight":4}} },
        { text: "한 장 정도는 기본이지.", taste: {"치즈풍미":{"target":1,"weight":4}} },
        { text: "치즈 없어도 괜찮아.", taste: {"치즈풍미":{"target":0,"weight":3}} },
      ],
    },
    { // Q04
      text: "한 입 베어 물었을 때 가장 좋은 식감은?",
      options: [
        { text: "바삭바삭! 씹을 때 소리가 나야 한다.", taste: {"바삭함":{"target":3,"weight":3}} },
        { text: "폭신폭신하고 입에서 녹는 식감.", taste: {"부드러움":{"target":3,"weight":3}} },
        { text: "아삭한 채소가 씹히는 느낌.", prefer: {"양배추":7} },
        { text: "평범한 토스트 식감이 제일 좋아.", taste: {"바삭함":{"target":1,"weight":2},"부드러움":{"target":1,"weight":2}} },
      ],
    },
    { // Q05
      text: "오늘 토스트는 어떤 느낌으로 먹고 싶어?",
      options: [
        { text: "가볍고 심플하게.", taste: {"푸짐함":{"target":1,"weight":4}} },
        { text: "적당히 배부르면 딱 좋다.", taste: {"푸짐함":{"target":2,"weight":4}} },
        { text: "한 끼 제대로! 속재료가 푸짐해야 한다.", taste: {"푸짐함":{"target":3,"weight":4}} },
      ],
    },
    { // Q06
      text: "가장 끌리는 메인 재료를 고른다면?",
      options: [
        { text: "익숙한 햄", prefer: {"햄":10} },
        { text: "짭짤하고 고소한 베이컨", prefer: {"베이컨":10} },
        { text: "육즙 있는 불갈비 패티", prefer: {"불갈비패티":10} },
        { text: "바삭한 치킨", prefer: {"치킨":10} },
        { text: "탱글탱글한 새우", prefer: {"새우":10} },
        { text: "고소하고 바삭한 감자", prefer: {"감자":10} },
      ],
    },
    { // Q07
      text: "계란 요리 중 제일 좋아하는 건?",
      options: [
        { text: "노른자가 촉촉한 반숙 계란후라이", prefer: {"계란후라이":9} },
        { text: "몽글몽글한 스크램블 에그", prefer: {"스크램블":9} },
        { text: "옥수수 알갱이가 톡톡 씹히는 계란", ingredientContains: {"콘계란":7} },
        { text: "계란보다 다른 속재료가 더 중요해." },
      ],
    },
    { // Q08
      text: "감자튀김에 곁들일 소스를 고른다면?",
      options: [
        { text: "달콤한 소스나 허니소이", taste: {"단맛":{"target":3,"weight":2}}, prefer: {"소스":2} },
        { text: "진하고 고소한 치즈 소스", prefer: {"딥치즈소스":8} },
        { text: "부드러운 마요네즈", prefer: {"마요소스":8} },
        { text: "매콤한 칠리나 양념치킨 소스", taste: {"매운맛":{"target":3,"weight":4}} },
        { text: "토마토 풍미가 나는 피자 소스", prefer: {"피자소스":8} },
        { text: "소스 없이 그냥 먹고 싶어.", preferWithout: {"소스":4} },
      ],
    },
    { // Q09
      text: "어떤 빵이 제일 끌려?",
      options: [
        { text: "버터에 노릇하게 구운 기본 식빵", prefer: {"기본식빵":7} },
        { text: "달콤하고 촉촉한 프렌치 토스트", prefer: {"프렌치토스트":6}, preferWithout: {"브리오슈":2} },
        { text: "폭신하고 풍미가 진한 브리오슈", prefer: {"브리오슈":8} },
        { text: "빵보다 속재료가 중요하다." },
      ],
    },
    { // Q10
      text: "딱 하나만 빼고 주문한다면? (취향 기준)",
      options: [
        { text: "양배추", excludeTags: ["양배추"] },
        { text: "피클·무쌈", excludeTags: ["피클·무쌈"] },
        { text: "치즈나 치즈소스", excludeTags: ["치즈"] },
        { text: "햄·베이컨", excludeTags: ["햄","베이컨","콘베이컨소스"] },
        { text: "매콤한 양념", excludeTaste: {"매운맛":3} },
        { text: "딱히 빼고 싶은 건 없다." },
      ],
    },
  ],

  // 🟢 05. 결과 유형 — 공식 메뉴 정보(2026-12-08) 기준
  // taste와 tags는 추천 판단용 정보입니다. taste 수치는 공식 측정값이 아닙니다.
  results: {
    "ham-cheese": {
      image: "result-01.png",
      title: "햄치즈 토스트",
      subtitle: "정석이 제일 맛있는 사람",
      color: "#F9DFBB",
      description: "복잡한 조합보다 익숙한 햄치즈의 단짠 밸런스를 즐기는 당신에게.",
      traits: ["대표 재료: 햄·체다치즈·콘계란"],
      taste: {"단맛":2,"치즈풍미":1,"바삭함":0,"푸짐함":1,"매운맛":0,"부드러움":1},
      tags: ["햄","계란","치즈","기본식빵"],
    },
    "ham-special": {
      image: "result-02.png",
      title: "햄 스페셜 토스트",
      subtitle: "아삭함 없으면 섭섭한 사람",
      color: "#E5EBCB",
      description: "기본 햄치즈에 양배추의 아삭함과 피클의 산뜻함을 더한 조합.",
      traits: ["대표 재료: 햄·체다치즈·콘계란·양배추·피클"],
      taste: {"단맛":2,"치즈풍미":1,"바삭함":1,"푸짐함":2,"매운맛":0,"부드러움":1},
      tags: ["햄","계란","치즈","양배추","피클·무쌈","기본식빵"],
    },
    "bacon-best": {
      image: "result-03.png",
      title: "베이컨 베스트",
      subtitle: "베이컨에 진심인 사람",
      color: "#E5EBCB",
      description: "짭짤한 베이컨에 산뜻한 양배추와 무쌈을 곁들이는 취향이라면.",
      traits: ["대표 재료: 베이컨·체다치즈·콘계란·양배추·무쌈"],
      taste: {"단맛":1,"치즈풍미":1,"바삭함":1,"푸짐함":2,"매운맛":0,"부드러움":1},
      tags: ["베이컨","계란","치즈","양배추","피클·무쌈","기본식빵"],
    },
    "ham-potato": {
      image: "result-04.png",
      title: "햄치즈 포테이토",
      subtitle: "감자 하나 더 주세요",
      color: "#F9DFBB",
      description: "익숙한 햄치즈에 바삭한 감자까지 챙기고 싶은 날의 조합.",
      traits: ["대표 재료: 햄·체다치즈·콘계란·해시브라운"],
      taste: {"단맛":2,"치즈풍미":1,"바삭함":2,"푸짐함":3,"매운맛":0,"부드러움":1},
      tags: ["햄","계란","치즈","감자","기본식빵"],
    },
    "deep-bacon": {
      image: "result-05.png",
      title: "딥치즈 베이컨",
      subtitle: "치즈 추가가 기본값",
      color: "#F9DFBB",
      description: "고소하고 진한 치즈 풍미를 베이컨의 짭조름함과 함께 즐겨 보세요.",
      traits: ["대표 재료: 베이컨·모짜렐라·콘계란·딥치즈소스"],
      taste: {"단맛":1,"치즈풍미":3,"바삭함":0,"푸짐함":2,"매운맛":0,"부드러움":2},
      tags: ["베이컨","계란","치즈","딥치즈소스","기본식빵"],
    },
    "deep-bacon-potato": {
      image: "result-06.png",
      title: "딥치즈 베이컨 포테이토",
      subtitle: "치즈와 감자는 운명",
      color: "#F9DFBB",
      description: "바삭한 해시브라운과 진한 치즈, 베이컨까지 원하는 당신에게.",
      traits: ["대표 재료: 베이컨·모짜렐라·해시브라운·콘계란·딥치즈소스"],
      taste: {"단맛":1,"치즈풍미":3,"바삭함":2,"푸짐함":3,"매운맛":0,"부드러움":1},
      tags: ["베이컨","계란","치즈","감자","딥치즈소스","기본식빵"],
    },
    "scrambled-bacon": {
      image: "result-07.png",
      title: "스크램블 베이컨",
      subtitle: "폭신한 게 좋은 사람",
      color: "#F9DFBB",
      description: "부드러운 계란과 짭짤한 베이컨의 조화가 좋은 취향.",
      traits: ["대표 재료: 스크램블 에그·콘·베이컨·모짜렐라·체다치즈"],
      taste: {"단맛":1,"치즈풍미":2,"바삭함":0,"푸짐함":2,"매운맛":0,"부드러움":3},
      tags: ["베이컨","계란","치즈","스크램블","기본식빵"],
    },
    "scrambled-ham": {
      image: "result-08.png",
      title: "스크램블 햄치즈",
      subtitle: "계란은 무조건 몽글몽글",
      color: "#F9DFBB",
      description: "클래식한 햄치즈에 폭신한 스크램블을 더한 메뉴.",
      traits: ["대표 재료: 스크램블 에그·콘·햄·체다치즈"],
      taste: {"단맛":2,"치즈풍미":1,"바삭함":0,"푸짐함":2,"매운맛":0,"부드러움":3},
      tags: ["햄","계란","치즈","스크램블","기본식빵"],
    },
    "bulgalbi": {
      image: "result-09.png",
      title: "그릴드 불갈비",
      subtitle: "토스트도 고기부터",
      color: "#E5EBCB",
      description: "고기의 풍미와 바베큐 소스가 어우러지는 든든한 메뉴가 잘 맞아요.",
      traits: ["대표 재료: 그릴패티·양배추·피클·콘계란·체다치즈·칠리/바베큐소스"],
      taste: {"단맛":2,"치즈풍미":1,"바삭함":1,"푸짐함":3,"매운맛":1,"부드러움":1},
      tags: ["불갈비패티","계란","치즈","양배추","피클·무쌈","소스","기본식빵"],
    },
    "pizza-potato": {
      image: "result-10.png",
      title: "베이컨 포테이토 피자",
      subtitle: "피자 취향까지 확고함",
      color: "#F9DFBB",
      description: "피자 같은 풍미와 바삭한 감자를 한 번에 즐기고 싶은 당신에게.",
      traits: ["대표 재료: 해시브라운·베이컨·모짜렐라·체다치즈·무쌈·콘계란·피자소스"],
      taste: {"단맛":1,"치즈풍미":2,"바삭함":2,"푸짐함":3,"매운맛":0,"부드러움":1},
      tags: ["베이컨","계란","치즈","감자","피클·무쌈","피자소스","소스","기본식빵"],
    },
    "potato-special": {
      image: "result-11.png",
      title: "감자 스페셜",
      subtitle: "감자도 야채도 포기 못 해",
      color: "#E5EBCB",
      description: "감자의 고소함과 양배추의 아삭함, 달콤한 소스 조합을 추천해요.",
      traits: ["대표 재료: 해시브라운·베이컨·체다치즈·양배추·콘계란·스윗마요/어니언소스"],
      taste: {"단맛":2,"치즈풍미":1,"바삭함":2,"푸짐함":3,"매운맛":0,"부드러움":1},
      tags: ["베이컨","계란","치즈","감자","양배추","마요소스","소스","기본식빵"],
    },
    "french-ham": {
      image: "result-12.png",
      title: "프렌치 햄치즈",
      subtitle: "달콤함에 약한 사람",
      color: "#FFE6B5",
      description: "촉촉한 프렌치 토스트와 달콤한 데코슈가, 짭짤한 햄치즈를 즐겨 보세요.",
      traits: ["대표 재료: 햄·체다치즈·콘계란·데코슈가"],
      taste: {"단맛":3,"치즈풍미":1,"바삭함":0,"푸짐함":1,"매운맛":0,"부드러움":2},
      tags: ["햄","계란","치즈","프렌치토스트","데코슈가"],
    },
    "fried-egg-special": {
      image: "result-13.png",
      title: "계란후라이 스페셜",
      subtitle: "반숙에 설레는 사람",
      color: "#E5EBCB",
      description: "반숙 계란과 감자, 양배추를 한입에 즐기는 조합.",
      traits: ["대표 재료: 계란후라이·해시브라운·양배추·대파마요소스"],
      taste: {"단맛":1,"치즈풍미":0,"바삭함":2,"푸짐함":3,"매운맛":0,"부드러움":2},
      tags: ["계란","계란후라이","양배추","감자","마요소스","기본식빵"],
    },
    "fried-egg-ham": {
      image: "result-14.png",
      title: "계란후라이 햄치즈",
      subtitle: "계란은 반숙이지",
      color: "#F9DFBB",
      description: "햄치즈에 반숙 계란후라이의 고소함을 더한 조합을 추천해요.",
      traits: ["대표 재료: 계란후라이·콘계란·햄·체다치즈"],
      taste: {"단맛":2,"치즈풍미":1,"바삭함":0,"푸짐함":2,"매운맛":0,"부드러움":2},
      tags: ["햄","계란","치즈","계란후라이","기본식빵"],
    },
    "soy-chicken": {
      image: "result-15.png",
      title: "소이 크런치 치킨",
      subtitle: "바삭한 단짠파",
      color: "#E5EBCB",
      description: "달콤짭짤한 치킨과 아몬드의 바삭한 식감이 잘 맞아요.",
      traits: ["대표 재료: 치킨패티·양배추·크런치아몬드·허니소이소스"],
      taste: {"단맛":3,"치즈풍미":0,"바삭함":3,"푸짐함":3,"매운맛":0,"부드러움":0},
      tags: ["치킨","양배추","아몬드","소스","기본식빵"],
    },
    "spicy-chicken": {
      image: "result-16.png",
      title: "리얼 양념치킨",
      subtitle: "양념치킨은 못 참지",
      color: "#E5EBCB",
      description: "매콤달콤한 양념치킨을 좋아한다면 추천하는 조합.",
      traits: ["대표 재료: 치킨패티·양배추·리얼양념/허니소이소스"],
      taste: {"단맛":2,"치즈풍미":0,"바삭함":3,"푸짐함":3,"매운맛":3,"부드러움":0},
      tags: ["치킨","양배추","소스","기본식빵"],
    },
    "shrimp-special": {
      image: "result-17.png",
      title: "새우 스페셜",
      subtitle: "새우의 탱글함에 진심",
      color: "#E5EBCB",
      description: "탱글하고 바삭한 새우와 양배추, 소스 조합을 즐겨 보세요.",
      traits: ["대표 재료: 새우패티·양배추·피클·콘계란·칠리/콘베이컨소스"],
      taste: {"단맛":1,"치즈풍미":0,"바삭함":3,"푸짐함":3,"매운맛":1,"부드러움":0},
      tags: ["새우","양배추","피클·무쌈","계란","콘베이컨소스","소스","기본식빵"],
    },
    "chili-shrimp": {
      image: "result-18.png",
      title: "리얼 칠리 새우",
      subtitle: "매콤하게 새우 한입",
      color: "#E5EBCB",
      description: "새우의 식감에 매콤한 칠리와 핫스모크 풍미를 더한 메뉴.",
      traits: ["대표 재료: 새우패티·양배추·피클·콘계란·칠리/핫스모크소스"],
      taste: {"단맛":1,"치즈풍미":0,"바삭함":3,"푸짐함":3,"매운맛":3,"부드러움":0},
      tags: ["새우","양배추","피클·무쌈","계란","소스","기본식빵"],
    },
    "brioche-special": {
      image: "result-19.png",
      title: "프렌치 브리오슈 스페셜",
      subtitle: "달콤아삭 균형파",
      color: "#FFE6B5",
      description: "촉촉한 프렌치 브리오슈와 아삭한 양배추, 고소한 소스를 함께 즐겨 보세요.",
      traits: ["대표 재료: 브리오슈·베이컨·콘계란·양배추·데코슈가·콘베이컨소스"],
      taste: {"단맛":3,"치즈풍미":0,"바삭함":1,"푸짐함":2,"매운맛":0,"부드러움":2},
      tags: ["베이컨","계란","양배추","프렌치토스트","데코슈가","브리오슈","콘베이컨소스","소스"],
    },
    "brioche-scramble": {
      image: "result-20.png",
      title: "프렌치 브리오슈 스크램블",
      subtitle: "입에서 녹는 게 최고",
      color: "#FFE6B5",
      description: "달콤하고 부드러운 빵과 계란에 진한 치즈 소스를 곁들이는 취향.",
      traits: ["대표 재료: 브리오슈·스크램블 에그·햄·데코슈가·딥치즈소스"],
      taste: {"단맛":3,"치즈풍미":3,"바삭함":0,"푸짐함":2,"매운맛":0,"부드러움":3},
      tags: ["햄","계란","치즈","스크램블","프렌치토스트","데코슈가","브리오슈","딥치즈소스"],
    },
    "brioche-double-potato": {
      image: "result-21.png",
      title: "프렌치 브리오슈 딥더블감자",
      subtitle: "감자 한 장으로는 부족해",
      color: "#FFE6B5",
      description: "감자를 듬뿍 넣고 달콤함과 치즈, 피자 풍미까지 즐기는 조합.",
      traits: ["대표 재료: 브리오슈·해시브라운 2장·피클·데코슈가·프렌치/피자/딥치즈소스"],
      taste: {"단맛":3,"치즈풍미":3,"바삭함":2,"푸짐함":3,"매운맛":0,"부드러움":1},
      tags: ["감자","치즈","프렌치토스트","데코슈가","브리오슈","피클·무쌈","피자소스","딥치즈소스","소스"],
    },
    "brioche-bacon-potato": {
      image: "result-22.png",
      title: "프렌치 브리오슈 베이컨감자",
      subtitle: "단짠은 많을수록 좋아",
      color: "#FFE6B5",
      description: "달콤한 브리오슈와 짭짤한 베이컨, 바삭한 감자를 한입에.",
      traits: ["대표 재료: 브리오슈·베이컨·해시브라운·체다치즈·데코슈가·프렌치소스"],
      taste: {"단맛":3,"치즈풍미":1,"바삭함":2,"푸짐함":3,"매운맛":0,"부드러움":2},
      tags: ["베이컨","치즈","감자","프렌치토스트","데코슈가","브리오슈","소스"],
    },
  },

  // 🔒 06. 계산 방식
  // 기존 공통 엔진의 유형별 점수 방식을 사용합니다.
  scoring: { mode: "type" },
});

// 🔒 아래는 자동 점수 계산용입니다. 콘텐츠 편집 시 수정할 필요 없습니다.
function prepareTest(test) {
  const menus = Object.entries(test.results);
  const score = (option, menu) => {
    let total = 0;
    for (const [tag, weight] of Object.entries(option.prefer || {})) {
      if (menu.tags.includes(tag)) total += weight;
    }
    for (const [tag, weight] of Object.entries(option.preferWithout || {})) {
      if (!menu.tags.includes(tag)) total += weight;
    }
    for (const [taste, {target, weight}] of Object.entries(option.taste || {})) {
      total += weight * (3 - Math.abs(menu.taste[taste] - target));
    }
    for (const [ingredient, weight] of Object.entries(option.ingredientContains || {})) {
      if (menu.traits[0].includes(ingredient)) total += weight;
    }
    return total;
  };
  const isExcluded = (option, menu) =>
    (option.excludeTags || []).some(tag => menu.tags.includes(tag)) ||
    Object.entries(option.excludeTaste || {}).some(([taste, minimum]) => menu.taste[taste] >= minimum);

  // 전체 답변에서 가능한 점수 차이보다 큰 보너스입니다.
  // 제외되지 않은 메뉴에만 더해, 싫어하는 재료가 든 메뉴는 최종 추천에서 빠집니다.
  const exclusionBonus = 1 + test.questions.reduce((total, question) => {
    const points = question.options.flatMap(option => menus.map(([, menu]) => score(option, menu)));
    return total + Math.max(...points) - Math.min(...points);
  }, 0);

  return {
    ...test,
    questions: test.questions.map(question => ({
      text: question.text,
      options: question.options.map(option => ({
        text: option.text,
        scores: Object.fromEntries(menus.map(([id, menu]) => [
          id,
          score(option, menu) + (
            (option.excludeTags?.length || Object.keys(option.excludeTaste || {}).length) &&
            !isExcluded(option, menu) ? exclusionBonus : 0
          ),
        ])),
      })),
    })),
    results: Object.fromEntries(menus.map(([id, {taste, tags, ...result}]) => [id, { ...result, traits: [...result.traits, test.disclaimer] }])),
  };
}
