/* =====================================================================
   HISPANIC LENS — script.js
   - 외부 지도 API 없는 자체 SVG 인터랙티브 지도
   - 국가/유형 필터, 모터사이클 다이어리 이동 경로, 핀 인스펙터
   - 6개 작품 아카이브, 상세 분석 모달, Reality Check 비교, 체크리스트
   ===================================================================== */

// 1. 6개 작품 데이터
const FILMS = [
  {
    id: "coco",
    title: "Coco",
    koreanTitle: "코코",
    country: "멕시코",
    countryCode: "MX",
    year: 2017,
    type: "영화",
    genre: "애니메이션 · 가족 · 음악",
    posterBg: "linear-gradient(135deg, #2b1d14 0%, #9a4a1c 60%, #e08e2c 100%)",
    posterEmoji: "🌼",
    summary: "음악을 금지당한 소년 미겔이 '죽은 자들의 날'에 저승 세계로 건너가 가족의 비밀과 조상의 기억을 되찾는 이야기.",
    regionsSummary: "미초아칸(파츠쿠아로·산타페 데 라 라구나), 오악사카, 과나후아토",
    locationType: "문화적 참고 지역",
    keyScenes: [
      "마리골드 꽃잎 다리를 건너 죽은 자들의 세계로 향하는 장면",
      "마을 광장과 묘지를 밝히는 촛불 제단(오프렌다)과 가족 상봉"
    ],
    themes: ["죽은 자들의 날", "가족 공동체", "조상 숭배"],
    filmRepresentation: "화려한 주황색 메리골드 꽃잎 다리, 해골 분장, 끊임없는 마리아치 음악과 네온빛 저승 도시로 축제를 극대화해 보여준다.",
    realContext: "실제 멕시코의 죽은 자들의 날(Día de los Muertos)은 지역마다 분위기가 다르다. 미초아칸 파츠쿠아로 호수 주변은 밤새 조용히 촛불을 켜고 망자를 추모하는 경건한 성격이 강하다.",
    comparison: "가족을 기억하고 공동체를 중시한다는 핵심 정서는 실제와 닮아 있다. 다만 영화는 관객이 한눈에 매력을 느끼도록 여러 지역(미초아칸, 오악사카, 과나후아토)의 건축·색채·축제를 한 공간에 섞어 재구성했다.",
    criticalQuestion: "코코를 보고 '멕시코는 항상 이렇게 화려하고 신나는 나라'라고 생각하면, 정작 그 지역 사람들이 지키는 조용한 추모의 의미는 가려지지 않을까?",
    sources: [
      { label: "UNESCO - Indigenous festivity dedicated to the dead", url: "https://ich.unesco.org/" },
      { label: "Pixar - Coco Research & Cultural Advisors", url: "https://www.pixar.com/" }
    ],
    culturalLens: {
      nature: "산악 지형과 고원 호수(파츠쿠아로), 가을철 만개하는 셈파수칠(메리골드)",
      history: "선주민(푸레페차·아즈텍 등)의 죽음관과 가톨릭 만성절이 결합된 혼종 역사",
      tradition: "오프렌다(제단), 파펠 피카도, 해골 설탕 과자(칼라베라), 밤샘 묘지 방문",
      language: "스페인어 속 나우아틀어·푸레페차어 유래 어휘 혼용",
      society: "확대 가족 중심의 유대감과 공동체 기억을 중시하는 생활 문화"
    }
  },
  {
    id: "encanto",
    title: "Encanto",
    koreanTitle: "엔칸토: 마법의 세계",
    country: "콜롬비아",
    countryCode: "CO",
    year: 2021,
    type: "영화",
    genre: "애니메이션 · 판타지 · 뮤지컬",
    posterBg: "linear-gradient(135deg, #1b3b36 0%, #2f6f5e 50%, #c85c42 100%)",
    posterEmoji: "🦋",
    summary: "콜롬비아 산속 마법의 마을 '엔칸토'에서 유일하게 능력이 없는 소녀 미라벨이 가족의 균열과 마을의 위기를 마주하는 이야기.",
    regionsSummary: "코코라 계곡(안데스), 바리차라(전통 건축), 카뇨 크리스탈레스",
    locationType: "문화적 참고 지역",
    keyScenes: [
      "마법의 집 카시타(Casita)와 형형색색의 마을 골목 전경",
      "노란 나비가 날아오르며 할머니의 과거 이주 서사가 밝혀지는 장면"
    ],
    themes: ["자연환경", "지역 건축", "가족과 공동체"],
    filmRepresentation: "안데스의 왁스야자수, 카리브해의 밝은 색감, 전통 흙벽 건축이 한 마을 안에 조화롭게 어우러져 낙원 같은 분위기를 만든다.",
    realContext: "콜롬비아는 안데스 산맥, 아마존, 카리브해 연안으로 지형과 기후가 극명하게 갈린다. 영화 속 '폭력을 피해 산속으로 숨어들었다'는 설정은 실제 콜롬비아의 오랜 내전과 실향민 역사를 은유한다.",
    comparison: "지형·건축·의복의 디테일은 실제 지역에서 충실히 가져왔다. 다만 하나의 가상 마을에 전국의 대표 이미지를 압축하다 보니 지역별 차이와 현실의 긴장은 부드럽게 순화되었다.",
    criticalQuestion: "다양한 지역 문화를 한 마을에 모아 보여주는 건 친절한 소개일까, 아니면 각 지역의 고유한 맥락을 흐리는 일일까?",
    sources: [
      { label: "Colombia Travel - Official Tourism Guide", url: "https://colombia.travel/" },
      { label: "Disney Animation - Encanto Colombia Research", url: "https://disneyanimation.com/" }
    ],
    culturalLens: {
      nature: "안데스 고산, 커피 문화 경관(Eje Cafetero), 코코라 계곡의 왁스야자수",
      history: "식민지 건축 유산과 20세기 내전·이주의 기억",
      tradition: "아레파, 발레나토·쿰비아 음악, 화려한 자수 의상과 전통 도자기",
      language: "지역 억양이 뚜렷한 콜롬비아 스페인어",
      society: "강한 가족 책임감과 공동체 연대, 세대 간 트라우마 극복"
    }
  },
  {
    id: "lacasadepapel",
    title: "La casa de papel",
    koreanTitle: "종이의 집",
    country: "스페인",
    countryCode: "ES",
    year: 2017,
    type: "드라마",
    genre: "범죄 · 스릴러 · 사회드라마",
    posterBg: "linear-gradient(135deg, #1e1e1e 0%, #6e1c1c 60%, #b63b32 100%)",
    posterEmoji: "🎭",
    summary: "천재 설계자 '교수'와 8명의 강도가 스페인 조폐국(이후 중앙은행)을 점거해 화폐를 찍어내며 국가 시스템에 맞서는 이야기.",
    regionsSummary: "마드리드 (스페인 국립과학연구회 CSIC, 스페인 은행)",
    locationType: "실제 촬영지",
    keyScenes: [
      "붉은 점프수트와 달리 가면을 쓴 강도단이 조폐국 계단을 장악하는 장면",
      "마드리드 도심 한복판으로 유로 지폐를 뿌리는 장면"
    ],
    themes: ["도시 공간", "국가기관", "건축과 상징"],
    filmRepresentation: "조폐국 외관을 거대하고 권위 있는 신고전주의 궁전처럼 연출해 '국가 권력 vs 개인'의 대립 구도를 강조한다.",
    realContext: "드라마 속 조폐국 외관은 실제 스페인 조폐국(FNMT)이 아니라 마드리드의 스페인 국립과학연구회(CSIC) 건물이다. 촬영 허가와 시각적 웅장함 때문에 다른 국가기관 건물을 빌려 쓴 것이다.",
    comparison: "마드리드 도심의 랜드마크와 광장이 주는 상징성은 잘 살렸다. 하지만 실제 건물의 용도와 드라마 속 설정이 다르다는 점을 알면 영상 속 공간이 어떻게 연출되는지 분명히 보인다.",
    criticalQuestion: "드라마가 실제 국가기관의 건물을 빌려와 허구의 사건을 덧씌울 때, 시청자는 마드리드라는 도시를 어떤 이미지로 기억하게 될까?",
    sources: [
      { label: "CSIC - Official Website", url: "https://www.csic.es/" },
      { label: "Turismo Madrid - Filming Locations", url: "https://www.esmadrid.com/" }
    ],
    culturalLens: {
      nature: "이베리아 반도 중앙의 메세타 고원, 건조하고 맑은 대륙성 지중해 기후",
      history: "왕정·공화정·독재와 민주화를 거친 마드리드의 정치 중심지 역사",
      tradition: "광장(Plaza) 중심의 시민 문화, 늦은 저녁 식사와 활기찬 거리 생활",
      language: "카스티야(표준) 스페인어의 중심지",
      society: "2008년 경제위기 이후의 청년 실업과 제도권 불신이 저항 서사에 반영됨"
    }
  },
  {
    id: "motorcycle",
    title: "Diarios de motocicleta",
    koreanTitle: "모터사이클 다이어리",
    country: "아르헨티나·칠레·페루",
    countryCode: "AR",
    year: 2004,
    type: "영화",
    genre: "로드무비 · 전기 · 드라마",
    posterBg: "linear-gradient(135deg, #2d3a3a 0%, #4e5d4e 55%, #b5835a 100%)",
    posterEmoji: "🏍️",
    summary: "젊은 의대생 에르네스토(체 게바라)와 친구 알베르토가 낡은 오토바이를 타고 남미 대륙을 횡단하며 마주한 풍경과 사람들의 삶.",
    regionsSummary: "부에노스아이레스 → 파타고니아 → 아타카마 사막 → 쿠스코·마추픽추 → 산파블로",
    locationType: "실제 촬영지",
    keyScenes: [
      "아타카마 사막의 광산촌에서 일자리를 찾아 헤매는 부부와 마주 앉는 밤",
      "페루 산파블로 한센