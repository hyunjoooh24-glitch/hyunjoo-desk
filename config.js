// ============================================================
// 현주의 데스크 설정
//
// 이 파일만 고치면 이름, 도시, 기본 루틴, 링크를 바꿀 수 있습니다.
// 메모장이나 메모 앱으로 연 뒤 저장하고, 브라우저에서 새로고침하세요.
// 저장할 때 인코딩은 UTF-8 이어야 한글이 깨지지 않습니다.
// 따옴표(")와 쉼표(,)는 지우지 마세요. 마지막 항목 뒤의 쉼표는 있어도 됩니다.
//
// 화면에서 고친 할 일, 메모, 루틴, 일정은 이 파일이 아니라
// 그 브라우저 안에만 저장됩니다.
// 루틴을 화면에서 고친 뒤에는 이 파일의 routine 보다 화면 수정이 우선입니다.
// 다시 이 파일을 따르게 하려면 루틴 카드의
// «설정 파일의 루틴으로 되돌리기»를 누르세요.
// ============================================================

window.PANDA_DESK = {
  // 크게 보이는 이름
  givenName: "현주",

  // 한 줄 소개에 같이 적히는 이름
  name: "오현주",

  company: "주식회사 판다",
  companyAlso: "판다인터내셔널",

  focus: [
    "향기마케팅",
    "프리미엄 니치 디퓨저",
    "OEM/ODM",
    "B2B 향기 공급",
  ],

  // 기본 도시는 서울입니다. 사는 도시가 아니면 이름과 좌표를 함께 바꾸세요.
  // 예: 부산이면 cityName 은 "부산", latitude 는 35.1796, longitude 는 129.0756
  // 좌표는 지도에서 장소를 길게 누르면 나오는 숫자입니다.
  // 화면의 «찾기»로 고른 도시는 이 파일보다 그 브라우저의 선택이 우선입니다.
  weather: {
    cityName: "서울",
    latitude: 37.5665,
    longitude: 126.978,
  },

  // 평일 아침 루틴. time 을 비우면 시각 없이 순서만 나옵니다.
  // part 는 "morning" 또는 "evening" 입니다.
  routine: [
    { id: "pray", time: "06:00", label: "기도", part: "morning" },
    { id: "read", time: "", label: "책 읽기", part: "morning" },
    { id: "bible", time: "", label: "성경 말씀", part: "morning" },
    { id: "move", time: "", label: "운동", part: "morning" },
    { id: "plan", time: "", label: "오늘 할 일 메모", part: "morning" },
    {
      id: "walk",
      time: "19:00",
      label: "아몽이 산책",
      part: "evening",
      timeNote: "무렵",
      hint: "흰색 폼피츠",
    },
  ],

  channel: {
    title: "건강 맑음",
    handle: "@HyunjooOH-healthsunny",
    url: "https://www.youtube.com/@HyunjooOH-healthsunny",
    // 숏츠를 보통 올리는 시각입니다. 조회수와는 관계없습니다.
    shorts: ["07:00", "14:00", "19:00"],
  },

  // 아몽 채널 주소를 알고 있으면 따옴표 안에 넣으세요. 비어 있으면 안내 문장만 나옵니다.
  amongChannelUrl: "",
  amongNote: "같은 구글 계정에 아몽 채널도 있습니다. 주소를 알면 링크 목록에 추가하세요.",

  // 자주 여는 주소. 건강 맑음 채널은 위의 channel 에서 자동으로 링크에 나옵니다.
  // 한 줄 추가 예:
  // { id: "site", title: "사이트 이름", url: "https://주소를-여기에", note: "" },
  links: [],

  // 한국 헤드라인. 제목과 주소만 가져옵니다.
  // 경제 기사만 보려면 feedUrl 을 https://www.yna.co.kr/rss/economy.xml 로 바꾸세요.
  // feedUrl 을 "" 로 비우면 자동으로 불러오지 않고, 화면에서 직접만 적습니다.
  news: {
    sourceLabel: "연합뉴스",
    sourceUrl: "https://www.yna.co.kr/news",
    feedUrl: "https://www.yna.co.kr/rss/news.xml",
  },
};
