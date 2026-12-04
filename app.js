(() => {
  "use strict";

  const cfg = window.PANDA_DESK;
  const bootError = document.getElementById("boot-error");
  if (!cfg) {
    if (bootError) bootError.hidden = false;
    return;
  }

  const KEY = "panda-desk.v1";
  const WEEK = ["일", "월", "화", "수", "목", "금", "토"];
  const KPI_KEYS = ["period", "sales", "consults", "quotes", "deliveries"];

  const CITIES = [
    ["서울", "서울특별시", 37.5665, 126.978, ["서울", "서울특별시", "seoul"]],
    ["부산", "부산광역시", 35.1796, 129.0756, ["부산", "부산광역시", "busan", "pusan"]],
    ["인천", "인천광역시", 37.4563, 126.7052, ["인천", "인천광역시", "incheon"]],
    ["대구", "대구광역시", 35.8714, 128.6014, ["대구", "대구광역시", "daegu"]],
    ["대전", "대전광역시", 36.3504, 127.3845, ["대전", "대전광역시", "daejeon"]],
    ["광주", "광주광역시", 35.1595, 126.8526, ["광주", "광주광역시", "gwangju"]],
    ["울산", "울산광역시", 35.5384, 129.3114, ["울산", "울산광역시", "ulsan"]],
    ["세종", "세종특별자치시", 36.48, 127.289, ["세종", "세종특별자치시", "sejong"]],
    ["수원", "경기도", 37.2636, 127.0286, ["수원", "수원시"]],
    ["성남", "경기도", 37.4201, 127.1265, ["성남", "성남시"]],
    ["분당", "성남시", 37.3828, 127.1189, ["분당"]],
    ["판교", "성남시", 37.3948, 127.1112, ["판교"]],
    ["고양", "경기도", 37.6584, 126.832, ["고양", "고양시", "일산"]],
    ["용인", "경기도", 37.2411, 127.1776, ["용인", "용인시"]],
    ["부천", "경기도", 37.5034, 126.766, ["부천", "부천시"]],
    ["안산", "경기도", 37.3219, 126.8309, ["안산", "안산시"]],
    ["안양", "경기도", 37.3943, 126.9568, ["안양", "안양시"]],
    ["남양주", "경기도", 37.636, 127.2165, ["남양주"]],
    ["화성", "경기도", 37.1995, 126.8312, ["화성", "화성시"]],
    ["평택", "경기도", 36.9922, 127.1128, ["평택", "평택시"]],
    ["의정부", "경기도", 37.7381, 127.0338, ["의정부"]],
    ["파주", "경기도", 37.76, 126.78, ["파주", "파주시"]],
    ["시흥", "경기도", 37.38, 126.803, ["시흥", "시흥시"]],
    ["김포", "경기도", 37.6152, 126.7156, ["김포", "김포시"]],
    ["광명", "경기도", 37.4786, 126.8646, ["광명", "광명시"]],
    ["하남", "경기도", 37.5393, 127.2148, ["하남", "하남시"]],
    ["경기 광주", "경기도", 37.4295, 127.255, ["경기 광주", "경기광주"]],
    ["이천", "경기도", 37.272, 127.435, ["이천", "이천시"]],
    ["오산", "경기도", 37.1498, 127.0772, ["오산", "오산시"]],
    ["구리", "경기도", 37.5943, 127.1296, ["구리", "구리시"]],
    ["포천", "경기도", 37.8949, 127.2002, ["포천", "포천시"]],
    ["양주", "경기도", 37.7853, 127.0458, ["양주", "양주시"]],
    ["춘천", "강원특별자치도", 37.8813, 127.7298, ["춘천", "춘천시"]],
    ["원주", "강원특별자치도", 37.3422, 127.9202, ["원주", "원주시"]],
    ["강릉", "강원특별자치도", 37.7519, 128.8761, ["강릉", "강릉시"]],
    ["속초", "강원특별자치도", 38.207, 128.5918, ["속초", "속초시"]],
    ["청주", "충청북도", 36.6424, 127.489, ["청주", "청주시"]],
    ["충주", "충청북도", 36.991, 127.926, ["충주", "충주시"]],
    ["천안", "충청남도", 36.8151, 127.1139, ["천안", "천안시"]],
    ["아산", "충청남도", 36.7898, 127.0017, ["아산", "아산시"]],
    ["서산", "충청남도", 36.7845, 126.4503, ["서산", "서산시"]],
    ["전주", "전북특별자치도", 35.8242, 127.148, ["전주", "전주시"]],
    ["군산", "전북특별자치도", 35.9677, 126.7369, ["군산", "군산시"]],
    ["익산", "전북특별자치도", 35.9483, 126.9576, ["익산", "익산시"]],
    ["목포", "전라남도", 34.8118, 126.3922, ["목포", "목포시"]],
    ["여수", "전라남도", 34.7604, 127.6622, ["여수", "여수시"]],
    ["순천", "전라남도", 34.9506, 127.4872, ["순천", "순천시"]],
    ["창원", "경상남도", 35.227, 128.6811, ["창원", "창원시"]],
    ["김해", "경상남도", 35.2285, 128.8894, ["김해", "김해시"]],
    ["양산", "경상남도", 35.335, 129.037, ["양산", "양산시"]],
    ["진주", "경상남도", 35.1798, 128.1076, ["진주", "진주시"]],
    ["거제", "경상남도", 34.8806, 128.6211, ["거제", "거제시"]],
    ["통영", "경상남도", 34.8544, 128.4331, ["통영", "통영시"]],
    ["포항", "경상북도", 36.019, 129.3435, ["포항", "포항시"]],
    ["구미", "경상북도", 36.1195, 128.3446, ["구미", "구미시"]],
    ["경주", "경상북도", 35.8562, 129.2247, ["경주", "경주시"]],
    ["안동", "경상북도", 36.5684, 128.7294, ["안동", "안동시"]],
    ["제주", "제주특별자치도", 33.4996, 126.5312, ["제주", "제주시", "jeju"]],
    ["서귀포", "제주특별자치도", 33.2541, 126.56, ["서귀포"]],
  ].map(([cityName, region, latitude, longitude, keys]) => ({
    cityName,
    region,
    latitude,
    longitude,
    keys,
  }));

  const $ = (id) => document.getElementById(id);

  function uid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function seoulParts(date = new Date()) {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Seoul",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      weekday: "short",
      hourCycle: "h23",
    }).formatToParts(date);
    const get = (type) => parts.find((part) => part.type === type).value;
    const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    let hour = Number(get("hour"));
    if (hour === 24) hour = 0;
    const year = Number(get("year"));
    const month = Number(get("month"));
    const day = Number(get("day"));
    return {
      year,
      month,
      day,
      hour,
      minute: Number(get("minute")),
      second: Number(get("second")),
      weekday: weekdayMap[get("weekday")],
      key: `${year}-${pad(month)}-${pad(day)}`,
    };
  }

  function seoulDate(year, month, day) {
    return new Date(Date.UTC(year, month - 1, day, 3, 0, 0));
  }

  function weekdayOf(year, month, day) {
    return seoulParts(seoulDate(year, month, day)).weekday;
  }

  function daysInMonth(year, month) {
    return new Date(Date.UTC(year, month, 0)).getUTCDate();
  }

  function shiftDays(key, days) {
    const [year, month, day] = key.split("-").map(Number);
    const date = seoulDate(year, month, day);
    date.setUTCDate(date.getUTCDate() + days);
    return seoulParts(date).key;
  }

  function formatKey(key) {
    if (!key || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return key || "";
    const [year, month, day] = key.split("-").map(Number);
    return `${year}년 ${month}월 ${day}일 ${WEEK[weekdayOf(year, month, day)]}요일`;
  }

  function greetText(hour) {
    if (hour < 5) return "편안한 밤입니다";
    if (hour < 11) return "좋은 아침입니다";
    if (hour < 17) return "좋은 오후입니다";
    if (hour < 21) return "좋은 저녁입니다";
    return "오늘 하루도 수고했습니다";
  }

  function emptyState() {
    return {
      routine: null,
      checks: {},
      uploads: {},
      todos: [],
      memo: "",
      meetings: [],
      kpis: { period: "", sales: "", consults: "", quotes: "", deliveries: "" },
      projects: [],
      links: [],
      hiddenLinks: [],
      events: {},
      manualNews: [],
      newsCache: null,
      city: null,
    };
  }

  function loadState() {
    const base = emptyState();
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!raw || typeof raw !== "object") return base;
      const kpis = { ...base.kpis };
      for (const key of KPI_KEYS) {
        if (raw.kpis && typeof raw.kpis[key] === "string") kpis[key] = raw.kpis[key];
      }
      return {
        ...base,
        routine: Array.isArray(raw.routine) ? raw.routine : null,
        checks: raw.checks && typeof raw.checks === "object" ? raw.checks : {},
        uploads: raw.uploads && typeof raw.uploads === "object" ? raw.uploads : {},
        todos: Array.isArray(raw.todos) ? raw.todos : [],
        memo: typeof raw.memo === "string" ? raw.memo : "",
        meetings: Array.isArray(raw.meetings) ? raw.meetings : [],
        kpis,
        projects: Array.isArray(raw.projects) ? raw.projects : [],
        links: Array.isArray(raw.links) ? raw.links : [],
        hiddenLinks: Array.isArray(raw.hiddenLinks) ? raw.hiddenLinks.map(String) : [],
        events: raw.events && typeof raw.events === "object" ? raw.events : {},
        manualNews: Array.isArray(raw.manualNews) ? raw.manualNews : [],
        newsCache: raw.newsCache && Array.isArray(raw.newsCache.items) ? raw.newsCache : null,
        city: raw.city && Number.isFinite(Number(raw.city.latitude)) ? raw.city : null,
      };
    } catch {
      return base;
    }
  }

  let state = loadState();
  let seenKey = "";
  let seenMinute = -1;
  let viewYear = 0;
  let viewMonth = 0;
  let selectedKey = "";
  let weatherSerial = 0;

  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch {
      const warning = $("save-warning");
      if (warning) {
        warning.hidden = false;
        warning.textContent = "이 브라우저는 저장을 막아, 새로고침하면 적은 내용이 사라집니다.";
      }
      return false;
    }
  }

  function pruneOld() {
    const cutoff = shiftDays(seoulParts().key, -90);
    let changed = false;
    for (const bucket of [state.checks, state.uploads, state.events]) {
      for (const key of Object.keys(bucket)) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(key) && key < cutoff) {
          delete bucket[key];
          changed = true;
        }
      }
    }
    if (changed) persist();
  }

  function safeUrl(value) {
    try {
      const url = new URL(value);
      if (url.protocol !== "http:" && url.protocol !== "https:") return "";
      return url.href;
    } catch {
      return "";
    }
  }

  function normalizeUrl(value) {
    const trimmed = String(value || "").trim();
    if (!trimmed) return "";
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    return safeUrl(withProtocol);
  }

  function normalizeTime(value) {
    const trimmed = String(value || "").trim();
    if (!trimmed) return "";
    const match = /^(\d{1,2}):(\d{2})$/.exec(trimmed);
    if (!match) return null;
    const hour = Number(match[1]);
    const minute = Number(match[2]);
    if (hour > 23 || minute > 59) return null;
    return `${pad(hour)}:${match[2]}`;
  }

  function makeLink(href, text) {
    const anchor = document.createElement("a");
    const safe = safeUrl(href);
    anchor.textContent = text;
    if (!safe) return anchor;
    anchor.href = safe;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    return anchor;
  }

  function smallButton(text, onClick, disabled) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tiny";
    button.textContent = text;
    button.disabled = Boolean(disabled);
    button.addEventListener("click", onClick);
    return button;
  }

  function emptyItem(text) {
    const item = document.createElement("li");
    item.className = "empty";
    item.textContent = text;
    return item;
  }

  function paintIdentity() {
    const given = cfg.givenName || "현주";
    document.title = `${given}의 데스크`;
    $("owner-name").textContent = given;
    $("owner-line").textContent = [cfg.name, cfg.company, cfg.companyAlso].filter(Boolean).join(" · ");
    const focus = $("focus-list");
    focus.replaceChildren();
    for (const item of cfg.focus || []) {
      const li = document.createElement("li");
      li.textContent = item;
      focus.append(li);
    }
    const channel = cfg.channel || {};
    $("channel-title").textContent = channel.title || "채널";
    $("channel-handle").textContent = channel.handle || "";
    const link = $("channel-link");
    const channelUrl = safeUrl(channel.url || "");
    if (channelUrl) link.href = channelUrl;
    link.textContent = "채널 열기";
    const among = $("among-slot");
    among.replaceChildren();
    const amongUrl = safeUrl(cfg.amongChannelUrl || "");
    if (amongUrl) {
      const line = document.createElement("p");
      line.append(makeLink(amongUrl, "아몽 채널 열기"));
      among.append(line);
    }
    if (cfg.amongNote) {
      const note = document.createElement("p");
      note.className = "fine";
      note.textContent = cfg.amongNote;
      among.append(note);
    }
    const credit = $("news-credit");
    credit.replaceChildren(document.createTextNode("제목과 주소만 표시합니다."));
    if (cfg.news && cfg.news.sourceLabel) {
      credit.append(document.createTextNode(" 출처 "));
      const sourceUrl = safeUrl((cfg.news && cfg.news.sourceUrl) || "");
      if (sourceUrl) credit.append(makeLink(sourceUrl, cfg.news.sourceLabel));
      else credit.append(document.createTextNode(cfg.news.sourceLabel));
    }
  }

  function paintClock() {
    const now = seoulParts();
    $("clock-hm").textContent = `${pad(now.hour)}:${pad(now.minute)}`;
    $("clock-sec").textContent = pad(now.second);
    $("date-line").textContent = `${now.year}년 ${now.month}월 ${now.day}일 ${WEEK[now.weekday]}요일`;
    $("greet").textContent = greetText(now.hour);
    return now;
  }

  function configRoutine() {
    return (Array.isArray(cfg.routine) ? cfg.routine : []).map((item) => ({
      id: String(item.id || uid()),
      time: String(item.time || ""),
      timeNote: String(item.timeNote || ""),
      label: String(item.label || ""),
      part: item.part === "evening" ? "evening" : "morning",
      hint: String(item.hint || ""),
    }));
  }

  function shapeRoutine(list) {
    const shaped = list.map((item, index) => ({
      id: String(item && item.id ? item.id : `routine-${index}`),
      time: String(item && item.time || ""),
      timeNote: String(item && item.timeNote || ""),
      label: String(item && item.label || ""),
      part: item && item.part === "evening" ? "evening" : "morning",
      hint: String(item && item.hint || ""),
    }));
    return [
      ...shaped.filter((item) => item.part !== "evening"),
      ...shaped.filter((item) => item.part === "evening"),
    ];
  }

  function getRoutine() {
    return shapeRoutine(Array.isArray(state.routine) ? state.routine : configRoutine());
  }

  function beginCustomRoutine() {
    if (Array.isArray(state.routine)) return;
    state.routine = shapeRoutine(configRoutine());
  }

  function renderRoutineList() {
    const routine = getRoutine();
    const today = seoulParts();
    const checks = state.checks[today.key] || {};
    const doneCount = routine.filter((item) => checks[item.id]).length;
    const bar = $("routine-bar");
    const progress = $("routine-progress");
    progress.setAttribute("aria-valuemax", String(routine.length));
    progress.setAttribute("aria-valuenow", String(doneCount));
    bar.style.width = routine.length ? `${Math.round((doneCount / routine.length) * 100)}%` : "0%";
    $("routine-count").textContent = routine.length ? `${routine.length}개 중 ${doneCount}개 완료` : "항목이 없습니다";
    const weekend = today.weekday === 0 || today.weekday === 6;
    $("routine-note").textContent = weekend
      ? "오늘은 주말입니다. 아침 항목은 평일 루틴이라 쉬어도 됩니다."
      : "평일 아침 순서입니다. 체크는 오늘 날짜에만 남습니다.";

    const mount = $("routine-list");
    mount.replaceChildren();
    if (!routine.length) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = "루틴이 비어 있습니다. 아래에서 추가하거나 설정 파일로 되돌리세요.";
      mount.append(empty);
      return;
    }
    for (const part of ["morning", "evening"]) {
      const items = routine.filter((item) => item.part === part);
      if (!items.length) continue;
      const label = document.createElement("p");
      label.className = "group-label";
      label.textContent = part === "morning" ? "아침" : "저녁";
      mount.append(label);
      for (const item of items) mount.append(routineRow(item, Boolean(checks[item.id])));
    }
  }

  function routineRow(item, done) {
    const row = document.createElement("label");
    row.className = done ? "check-row done" : "check-row";
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = done;
    box.setAttribute("aria-label", item.label || "루틴 항목");
    box.addEventListener("change", () => toggleRoutine(item.id));
    const when = document.createElement("span");
    when.className = "when";
    when.textContent = item.time || "";
    if (item.time && item.timeNote) {
      const note = document.createElement("span");
      note.className = "time-note";
      note.textContent = item.timeNote;
      when.append(document.createTextNode(" "), note);
    }
    const what = document.createElement("span");
    what.className = "what";
    const name = document.createElement("span");
    name.className = "item-label";
    name.textContent = item.label || "이름 없음";
    what.append(name);
    if (item.hint) {
      const hint = document.createElement("span");
      hint.className = "item-hint";
      hint.textContent = item.hint;
      what.append(hint);
    }
    row.append(box, when, what);
    return row;
  }

  function toggleRoutine(id) {
    const key = seoulParts().key;
    if (!state.checks[key]) state.checks[key] = {};
    if (state.checks[key][id]) delete state.checks[key][id];
    else state.checks[key][id] = true;
    persist();
    renderRoutineList();
  }

  function renderRoutineEditor() {
    const routine = getRoutine();
    const mount = $("routine-editor");
    mount.replaceChildren();
    routine.forEach((item) => {
      const siblings = routine.filter((entry) => entry.part === item.part);
      const indexInPart = siblings.findIndex((entry) => entry.id === item.id);
      const row = document.createElement("div");
      row.className = "edit-row";
      const time = document.createElement("input");
      time.value = item.time;
      time.placeholder = "시간";
      time.maxLength = 5;
      time.setAttribute("aria-label", `${item.label || "항목"} 시간`);
      const label = document.createElement("input");
      label.value = item.label;
      label.placeholder = "이름";
      label.maxLength = 80;
      label.setAttribute("aria-label", "항목 이름");
      const part = document.createElement("select");
      part.setAttribute("aria-label", "아침 또는 저녁");
      for (const [value, text] of [["morning", "아침"], ["evening", "저녁"]]) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = text;
        part.append(option);
      }
      part.value = item.part;
      const actions = document.createElement("div");
      actions.className = "edit-actions";
      actions.append(
        smallButton("위로", () => moveRoutine(item.id, -1), indexInPart === 0),
        smallButton("아래로", () => moveRoutine(item.id, 1), indexInPart === siblings.length - 1),
        smallButton("삭제", () => removeRoutine(item.id))
      );
      row.append(time, label, part, actions);
      if (item.hint) {
        const hint = document.createElement("p");
        hint.className = "fine span-all";
        hint.textContent = item.hint;
        row.append(hint);
      }
      time.addEventListener("change", () => {
        const normalized = normalizeTime(time.value);
        if (normalized == null) {
          $("routine-msg").textContent = "시간은 06:00처럼 적거나 비워 두세요.";
          time.value = item.time;
          return;
        }
        $("routine-msg").textContent = "";
        updateRoutineField(item.id, "time", normalized);
        time.value = normalized;
      });
      label.addEventListener("input", () => updateRoutineField(item.id, "label", label.value));
      part.addEventListener("change", () => setRoutinePart(item.id, part.value));
      mount.append(row);
    });
  }

  function updateRoutineField(id, field, value) {
    beginCustomRoutine();
    const item = state.routine.find((entry) => entry.id === id);
    if (!item) return;
    item[field] = value;
    persist();
    renderRoutineList();
  }

  function setRoutinePart(id, part) {
    beginCustomRoutine();
    const index = state.routine.findIndex((entry) => entry.id === id);
    if (index < 0) return;
    const [item] = state.routine.splice(index, 1);
    item.part = part === "evening" ? "evening" : "morning";
    insertRoutine(item);
    persist();
    renderRoutineList();
    renderRoutineEditor();
  }

  function insertRoutine(item) {
    if (item.part === "evening") {
      state.routine.push(item);
      return;
    }
    const index = state.routine.findIndex((entry) => entry.part === "evening");
    if (index === -1) state.routine.push(item);
    else state.routine.splice(index, 0, item);
  }

  function moveRoutine(id, direction) {
    beginCustomRoutine();
    state.routine = shapeRoutine(state.routine);
    const item = state.routine.find((entry) => entry.id === id);
    if (!item) return;
    const siblings = state.routine.filter((entry) => entry.part === item.part);
    const index = siblings.findIndex((entry) => entry.id === id);
    const target = siblings[index + direction];
    if (!target) return;
    const from = state.routine.findIndex((entry) => entry.id === id);
    const to = state.routine.findIndex((entry) => entry.id === target.id);
    [state.routine[from], state.routine[to]] = [state.routine[to], state.routine[from]];
    persist();
    renderRoutineList();
    renderRoutineEditor();
  }

  function removeRoutine(id) {
    beginCustomRoutine();
    state.routine = state.routine.filter((entry) => entry.id !== id);
    persist();
    renderRoutineList();
    renderRoutineEditor();
  }

  function skyText(code) {
    const map = {
      0: "맑음",
      1: "대체로 맑음",
      2: "구름 조금",
      3: "흐림",
      45: "안개",
      48: "안개",
      51: "이슬비",
      53: "이슬비",
      55: "이슬비",
      61: "비",
      63: "비",
      65: "강한 비",
      71: "눈",
      73: "눈",
      75: "많은 눈",
      80: "소나기",
      81: "소나기",
      82: "강한 소나기",
      85: "눈 소나기",
      95: "뇌우",
      96: "뇌우",
      99: "뇌우",
    };
    return map[code] || "날씨";
  }

  function searchLocal(raw) {
    const query = String(raw || "").trim().toLowerCase().replace(/\s+/g, "");
    if (!query) return [];
    return CITIES.filter((city) => city.keys.some((key) => key.toLowerCase().replace(/\s+/g, "").includes(query))).slice(0, 8);
  }

  function activeCity() {
    if (state.city && Number.isFinite(Number(state.city.latitude)) && Number.isFinite(Number(state.city.longitude))) {
      return {
        cityName: state.city.cityName || "선택한 도시",
        latitude: Number(state.city.latitude),
        longitude: Number(state.city.longitude),
      };
    }
    const weather = cfg.weather || {};
    return {
      cityName: weather.cityName || "서울",
      latitude: Number(weather.latitude),
      longitude: Number(weather.longitude),
    };
  }

  function resolveCity() {
    const city = activeCity();
    if (Number.isFinite(city.latitude) && Number.isFinite(city.longitude)) return city;
    const found = searchLocal(city.cityName)[0];
    if (found) return { cityName: found.cityName, latitude: found.latitude, longitude: found.longitude };
    return { cityName: "서울", latitude: 37.5665, longitude: 126.978 };
  }

  function updateCityNote() {
    const base = (cfg.weather && cfg.weather.cityName) || "서울";
    const current = resolveCity().cityName;
    $("weather-place").textContent = current;
    $("weather-city-note").textContent = state.city
      ? `이 브라우저에서는 ${current}로 보고 있습니다. 설정 파일의 기본 도시는 ${base}입니다.`
      : `기본 도시는 ${base}입니다. 다른 도시를 쓰려면 아래에서 고르거나 config.js 를 수정하세요.`;
    const reset = $("city-reset");
    reset.hidden = !state.city;
    reset.textContent = `${base} 기본값으로`;
  }

  function renderWeatherMessage(text) {
    const paragraph = document.createElement("p");
    paragraph.className = "muted";
    paragraph.textContent = text;
    $("weather-body").replaceChildren(paragraph);
    updateCityNote();
  }

  function renderWeather(city, data) {
    const current = data.current || {};
    const daily = data.daily || {};
    const wrap = document.createElement("div");
    const top = document.createElement("div");
    top.className = "weather-top";
    const temp = document.createElement("p");
    temp.className = "temp";
    const temperature = Number(current.temperature_2m);
    temp.textContent = Number.isFinite(temperature) ? `${Math.round(temperature)}°` : "-";
    const sky = document.createElement("p");
    sky.className = "sky";
    sky.textContent = skyText(current.weather_code);
    top.append(temp, sky);
    const meta = document.createElement("p");
    meta.className = "muted";
    const apparent = Number(current.apparent_temperature);
    const wind = Number(current.wind_speed_10m);
    meta.textContent = `체감 ${Number.isFinite(apparent) ? Math.round(apparent) : "-"}° · 습도 ${current.relative_humidity_2m ?? "-"}% · 바람 ${Number.isFinite(wind) ? wind.toFixed(1) : "-"}m/s`;
    const forecast = document.createElement("div");
    forecast.className = "forecast";
    (daily.time || []).forEach((date, index) => {
      const [year, month, day] = date.split("-").map(Number);
      const cell = document.createElement("div");
      const name = document.createElement("span");
      name.textContent = index === 0 ? "오늘" : WEEK[weekdayOf(year, month, day)];
      const range = document.createElement("strong");
      const max = Number(daily.temperature_2m_max && daily.temperature_2m_max[index]);
      const min = Number(daily.temperature_2m_min && daily.temperature_2m_min[index]);
      range.textContent = `${Number.isFinite(max) ? Math.round(max) : "-"}° / ${Number.isFinite(min) ? Math.round(min) : "-"}°`;
      const cond = document.createElement("span");
      cond.textContent = skyText(daily.weather_code[index]);
      const rain = document.createElement("span");
      const chance = daily.precipitation_probability_max[index];
      rain.textContent = `강수 ${chance == null ? "-" : chance}%`;
      cell.append(name, range, cond, rain);
      forecast.append(cell);
    });
    wrap.append(top, meta, forecast);
    $("weather-body").replaceChildren(wrap);
    $("weather-place").textContent = city.cityName;
    updateCityNote();
  }

  async function fetchWithTimeout(url, ms = 8000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    try {
      return await fetch(url, { signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  async function loadWeather() {
    const serial = ++weatherSerial;
    const city = resolveCity();
    renderWeatherMessage(`${city.cityName} 날씨를 확인하고 있습니다.`);
    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.searchParams.set("latitude", String(city.latitude));
    url.searchParams.set("longitude", String(city.longitude));
    url.searchParams.set("current", "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m");
    url.searchParams.set("daily", "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max");
    url.searchParams.set("timezone", "Asia/Seoul");
    url.searchParams.set("forecast_days", "3");
    url.searchParams.set("wind_speed_unit", "ms");
    try {
      const response = await fetchWithTimeout(url);
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.json();
      if (serial !== weatherSerial) return;
      renderWeather(city, data);
    } catch {
      if (serial !== weatherSerial) return;
      renderWeatherMessage("날씨를 가져오지 못했습니다. 인터넷 연결을 확인하거나 도시를 다시 찾아 주세요.");
    }
  }

  function renderCityResults(list, emptyMessage) {
    const mount = $("city-results");
    mount.replaceChildren();
    if (!list.length) {
      const note = document.createElement("p");
      note.className = "muted";
      note.textContent = emptyMessage;
      mount.append(note);
      return;
    }
    for (const city of list) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ghost";
      button.textContent = city.region && city.region !== city.cityName ? `${city.cityName} · ${city.region}` : city.cityName;
      button.addEventListener("click", () => {
        state.city = { cityName: city.cityName, latitude: city.latitude, longitude: city.longitude };
        persist();
        $("city-input").value = "";
        mount.replaceChildren();
        loadWeather();
      });
      mount.append(button);
    }
  }

  function slotState(time, now) {
    const minutes = normalizeTime(time);
    if (minutes == null || minutes === "") return "";
    const [hour, minute] = minutes.split(":").map(Number);
    const target = hour * 60 + minute;
    const current = now.hour * 60 + now.minute;
    if (current < target - 20) return "예정";
    if (current <= target + 40) return "지금 무렵";
    return "지남";
  }

  function renderSchedule() {
    const mount = $("schedule-list");
    const times = (cfg.channel && cfg.channel.shorts) || [];
    const today = seoulParts();
    const marks = state.uploads[today.key] || {};
    mount.replaceChildren();
    if (!times.length) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = "설정에 숏츠 시간이 없습니다.";
      mount.append(empty);
      return;
    }
    for (const time of times) {
      const row = document.createElement("div");
      row.className = "slot";
      const when = document.createElement("span");
      when.className = "when";
      when.textContent = time;
      const stateLabel = document.createElement("span");
      const label = slotState(time, today);
      stateLabel.className = `slot-state${label === "지금 무렵" ? " now" : ""}${label === "지남" ? " past" : ""}`;
      stateLabel.textContent = label;
      const check = document.createElement("label");
      check.className = "slot-check";
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = Boolean(marks[time]);
      const caption = document.createElement("span");
      caption.textContent = "올렸음";
      check.append(box, caption);
      box.addEventListener("change", () => {
        if (!state.uploads[today.key]) state.uploads[today.key] = {};
        if (box.checked) state.uploads[today.key][time] = true;
        else delete state.uploads[today.key][time];
        persist();
      });
      row.append(when, stateLabel, check);
      mount.append(row);
    }
  }

  function renderTodos() {
    const list = $("todo-list");
    const remaining = state.todos.filter((item) => !item.done).length;
    $("todo-count").textContent = state.todos.length ? `${remaining}개 남음` : "";
    list.replaceChildren();
    if (!state.todos.length) {
      list.append(emptyItem("아직 할 일이 없습니다."));
      return;
    }
    for (const item of state.todos) {
      const li = document.createElement("li");
      li.className = "todo-row";
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = Boolean(item.done);
      box.setAttribute("aria-label", `${item.text} 완료`);
      box.addEventListener("change", () => {
        item.done = box.checked;
        persist();
        renderTodos();
      });
      const text = document.createElement("span");
      text.textContent = item.text;
      if (item.done) text.className = "done-text";
      li.append(box, text, smallButton("삭제", () => {
        state.todos = state.todos.filter((entry) => entry.id !== item.id);
        persist();
        renderTodos();
      }));
      list.append(li);
    }
  }

  function updateMemoStatus() {
    $("memo-status").textContent = state.memo.trim()
      ? "이 브라우저에 저장되어 있습니다."
      : "아직 비어 있습니다.";
  }

  function renderCalendar() {
    const now = seoulParts();
    $("cal-title").textContent = `${viewYear}년 ${viewMonth}월`;
    const grid = $("cal-grid");
    grid.replaceChildren();
    WEEK.forEach((name, index) => {
      const cell = document.createElement("div");
      cell.className = index === 0 ? "dow sun" : "dow";
      cell.textContent = name;
      grid.append(cell);
    });
    const first = weekdayOf(viewYear, viewMonth, 1);
    const count = daysInMonth(viewYear, viewMonth);
    for (let i = 0; i < first; i += 1) grid.append(document.createElement("div"));
    for (let day = 1; day <= count; day += 1) {
      const key = `${viewYear}-${pad(viewMonth)}-${pad(day)}`;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "day-btn";
      if (key === now.key) button.classList.add("today");
      if (key === selectedKey) button.classList.add("selected");
      const events = state.events[key] || [];
      button.setAttribute("aria-label", events.length ? `${formatKey(key)}, 일정 ${events.length}개` : formatKey(key));
      button.setAttribute("aria-pressed", key === selectedKey ? "true" : "false");
      const number = document.createElement("span");
      number.textContent = String(day);
      button.append(number);
      if (events.length) {
        const dot = document.createElement("span");
        dot.className = "dot";
        button.append(dot);
      }
      button.addEventListener("click", () => {
        selectedKey = key;
        renderCalendar();
      });
      grid.append(button);
    }
    $("cal-day-label").textContent = formatKey(selectedKey);
    const list = $("cal-events");
    const events = [...(state.events[selectedKey] || [])].sort((a, b) => {
      if (!a.time && !b.time) return 0;
      if (!a.time) return 1;
      if (!b.time) return -1;
      return String(a.time).localeCompare(String(b.time));
    });
    list.replaceChildren();
    if (!events.length) {
      list.append(emptyItem("이 날짜에 적어 둔 일정이 없습니다."));
      return;
    }
    for (const event of events) {
      const li = document.createElement("li");
      li.className = "event-row";
      const text = document.createElement("span");
      text.textContent = event.time ? `${event.time}  ${event.title}` : event.title;
      li.append(text, smallButton("삭제", () => {
        state.events[selectedKey] = (state.events[selectedKey] || []).filter((entry) => entry.id !== event.id);
        if (!state.events[selectedKey].length) delete state.events[selectedKey];
        persist();
        renderCalendar();
      }));
      list.append(li);
    }
  }

  function shiftMonth(delta) {
    const date = new Date(Date.UTC(viewYear, viewMonth - 1 + delta, 1));
    viewYear = date.getUTCFullYear();
    viewMonth = date.getUTCMonth() + 1;
    renderCalendar();
  }

  function renderFetchedNews() {
    const list = $("news-list");
    const cache = state.newsCache;
    list.replaceChildren();
    if (!cache || !cache.items.length) return;
    for (const item of cache.items) {
      const li = document.createElement("li");
      li.append(makeLink(item.url, item.title));
      list.append(li);
    }
  }

  function renderSavedNews() {
    const list = $("news-saved");
    list.replaceChildren();
    for (const item of state.manualNews) {
      const li = document.createElement("li");
      li.append(makeLink(item.url, item.title), smallButton("삭제", () => {
        state.manualNews = state.manualNews.filter((entry) => entry.id !== item.id);
        persist();
        renderSavedNews();
      }));
      list.append(li);
    }
  }

  function newsStatus(text) {
    $("news-status").textContent = text;
  }

  async function loadNews(force) {
    const feed = cfg.news && cfg.news.feedUrl;
    const cache = state.newsCache;
    const fresh = cache && Date.now() - Number(cache.fetchedAt) < 2 * 60 * 60 * 1000;
    if (!feed) {
      newsStatus("자동으로 불러올 뉴스 주소가 없습니다. 아래에서 직접 적을 수 있습니다.");
      renderFetchedNews();
      return;
    }
    if (!force && fresh) {
      const when = seoulParts(new Date(cache.fetchedAt));
      newsStatus(`${pad(when.hour)}:${pad(when.minute)}에 불러온 제목입니다.`);
      renderFetchedNews();
      return;
    }
    if (cache && cache.items.length) renderFetchedNews();
    const button = $("news-refresh");
    button.disabled = true;
    newsStatus("헤드라인을 불러오고 있습니다.");
    try {
      const endpoint = new URL("https://api.rss2json.com/v1/api.json");
      endpoint.searchParams.set("rss_url", feed);
      endpoint.searchParams.set("count", "8");
      if (force) endpoint.searchParams.set("_", String(Date.now()));
      const response = await fetchWithTimeout(endpoint);
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.json();
      if (!data || data.status !== "ok" || !Array.isArray(data.items)) throw new Error("news");
      const items = data.items.slice(0, 8).map((item) => ({
        title: String(item.title || "").trim(),
        url: safeUrl(String(item.link || item.url || "").trim()),
      })).filter((item) => item.title && item.url);
      if (!items.length) throw new Error("empty");
      state.newsCache = { fetchedAt: Date.now(), items };
      persist();
      const when = seoulParts();
      newsStatus(`${pad(when.hour)}:${pad(when.minute)}에 불러왔습니다.`);
      renderFetchedNews();
    } catch {
      if (state.newsCache && state.newsCache.items.length) {
        newsStatus("새로고침에 실패해, 이전에 불러온 제목을 보여 줍니다. 아래에서 직접 추가할 수도 있습니다.");
      } else {
        newsStatus("헤드라인을 불러오지 못했습니다. 인터넷을 확인한 뒤 다시 누르거나, 제목과 주소를 직접 적으세요.");
      }
    } finally {
      button.disabled = false;
    }
  }

  function renderMeetings() {
    const list = $("meeting-list");
    list.replaceChildren();
    if (!state.meetings.length) {
      list.append(emptyItem("저장된 회의 메모가 없습니다."));
      return;
    }
    for (const note of state.meetings) {
      const li = document.createElement("li");
      li.className = "note-row";
      const copy = document.createElement("div");
      copy.className = "note-copy";
      const title = document.createElement("strong");
      title.textContent = note.title;
      const when = document.createElement("div");
      when.className = "muted";
      when.textContent = formatKey(note.date);
      copy.append(title, when);
      if (note.body) {
        const body = document.createElement("p");
        body.className = "pre";
        body.textContent = note.body;
        copy.append(body);
      }
      li.append(copy, smallButton("삭제", () => {
        state.meetings = state.meetings.filter((entry) => entry.id !== note.id);
        persist();
        renderMeetings();
      }));
      list.append(li);
    }
  }

  function renderProjects() {
    const list = $("project-list");
    list.replaceChildren();
    if (!state.projects.length) {
      list.append(emptyItem("적어 둔 프로젝트가 없습니다."));
      return;
    }
    for (const project of state.projects) {
      const li = document.createElement("li");
      li.className = "project-row";
      const copy = document.createElement("div");
      copy.className = "project-copy";
      const title = document.createElement("strong");
      title.textContent = project.name;
      const pill = document.createElement("span");
      pill.className = "pill";
      if (project.status === "잠시 멈춤") pill.classList.add("pause");
      if (project.status === "마침") pill.classList.add("done");
      pill.textContent = project.status || "진행";
      const line = document.createElement("div");
      line.append(title, document.createTextNode(" "), pill);
      copy.append(line);
      if (project.note) {
        const note = document.createElement("p");
        note.className = "muted";
        note.textContent = project.note;
        copy.append(note);
      }
      li.append(copy, smallButton("삭제", () => {
        state.projects = state.projects.filter((entry) => entry.id !== project.id);
        persist();
        renderProjects();
      }));
      list.append(li);
    }
  }

  function updateKpiNote() {
    const filled = KPI_KEYS.some((key) => String(state.kpis[key] || "").trim());
    $("kpi-note").textContent = filled
      ? "이 브라우저에 저장된 내 메모입니다. 예시 데이터가 아닙니다."
      : "예시 숫자는 넣지 않았습니다. 적는 즉시 이 브라우저에 저장됩니다.";
  }

  function defaultLinks() {
    const list = [];
    const channel = cfg.channel || {};
    const channelUrl = safeUrl(channel.url || "");
    if (channelUrl) {
      list.push({
        id: "channel-health",
        title: channel.title ? `${channel.title} 유튜브` : "유튜브",
        url: channelUrl,
        note: channel.handle || "",
      });
    }
    const amongUrl = safeUrl(cfg.amongChannelUrl || "");
    if (amongUrl) {
      list.push({ id: "channel-among", title: "아몽 채널", url: amongUrl, note: "같은 구글 계정" });
    }
    for (const link of cfg.links || []) {
      const url = safeUrl(link && link.url);
      if (!link || !link.title || !url) continue;
      list.push({
        id: String(link.id || uid()),
        title: String(link.title),
        url,
        note: String(link.note || ""),
      });
    }
    return list;
  }

  function renderLinks() {
    const list = $("link-list");
    list.replaceChildren();
    const hidden = new Set(state.hiddenLinks);
    const defaults = defaultLinks().filter((link) => !hidden.has(link.id));
    const combined = [
      ...defaults.map((link) => ({ ...link, source: "default" })),
      ...state.links.map((link) => ({ ...link, source: "user" })),
    ];
    if (!combined.length) {
      list.append(emptyItem("링크가 없습니다. 아래에서 추가하세요."));
    }
    for (const link of combined) {
      const li = document.createElement("li");
      const copy = document.createElement("div");
      copy.append(makeLink(link.url, link.title));
      if (link.note) {
        const note = document.createElement("div");
        note.className = "muted";
        note.textContent = link.note;
        copy.append(note);
      }
      li.append(copy, smallButton("삭제", () => {
        if (link.source === "default") {
          if (!state.hiddenLinks.includes(link.id)) state.hiddenLinks.push(link.id);
        } else {
          state.links = state.links.filter((entry) => entry.id !== link.id);
        }
        persist();
        renderLinks();
      }));
      list.append(li);
    }
    $("link-restore").hidden = state.hiddenLinks.length === 0;
  }

  function fillSavedFields() {
    $("memo").value = state.memo || "";
    for (const input of document.querySelectorAll("[data-kpi]")) {
      input.value = state.kpis[input.dataset.kpi] || "";
    }
    if (!$("meeting-date").value) $("meeting-date").value = seoulParts().key;
    updateMemoStatus();
    updateKpiNote();
  }

  function bind() {
    $("routine-add").addEventListener("submit", (event) => {
      event.preventDefault();
      const label = $("routine-new-label").value.trim();
      const time = normalizeTime($("routine-new-time").value.trim());
      const part = $("routine-new-part").value === "evening" ? "evening" : "morning";
      if (!label) {
        $("routine-msg").textContent = "이름을 적어 주세요.";
        return;
      }
      if (time == null) {
        $("routine-msg").textContent = "시간은 06:00처럼 적거나 비워 두세요.";
        return;
      }
      $("routine-msg").textContent = "";
      beginCustomRoutine();
      insertRoutine({ id: uid(), time, label, part, hint: "" });
      persist();
      event.target.reset();
      $("routine-new-part").value = part;
      renderRoutineList();
      renderRoutineEditor();
    });

    $("routine-reset").addEventListener("click", () => {
      const ok = window.confirm("화면에서 고친 루틴을 지우고, config.js에 적힌 루틴으로 되돌립니다.");
      if (!ok) return;
      state.routine = null;
      persist();
      $("routine-msg").textContent = "";
      renderRoutineList();
      renderRoutineEditor();
    });

    $("city-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const query = $("city-input").value.trim();
      if (!query) {
        renderCityResults([], "도시 이름을 적어 주세요.");
        return;
      }
      const local = searchLocal(query);
      if (local.length) {
        renderCityResults(local);
        return;
      }
      renderCityResults([], "도시를 찾고 있습니다.");
      try {
        const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
        url.searchParams.set("name", query);
        url.searchParams.set("count", "8");
        url.searchParams.set("language", "ko");
        url.searchParams.set("format", "json");
        url.searchParams.set("countryCode", "KR");
        const response = await fetchWithTimeout(url);
        if (!response.ok) throw new Error(String(response.status));
        const data = await response.json();
        const remote = (data.results || [])
          .filter((item) => item.country_code === "KR" && String(item.feature_code || "").startsWith("PPL"))
          .slice(0, 6)
          .map((item) => ({
            cityName: item.name,
            region: item.admin1 || "",
            latitude: item.latitude,
            longitude: item.longitude,
          }));
        renderCityResults(remote, "목록에 없습니다. 서울, 부산, 제주처럼 시 이름으로 찾거나 config.js에 위도와 경도를 적으세요.");
      } catch {
        renderCityResults([], "도시를 찾지 못했습니다. config.js에 위도와 경도를 직접 적을 수 있습니다.");
      }
    });

    $("city-reset").addEventListener("click", () => {
      state.city = null;
      persist();
      $("city-results").replaceChildren();
      loadWeather();
    });

    $("todo-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const text = $("todo-input").value.trim();
      if (!text) return;
      state.todos.unshift({ id: uid(), text, done: false });
      persist();
      event.target.reset();
      renderTodos();
      $("todo-input").focus();
    });

    $("memo").addEventListener("input", () => {
      state.memo = $("memo").value;
      persist();
      updateMemoStatus();
    });

    $("cal-prev").addEventListener("click", () => shiftMonth(-1));
    $("cal-next").addEventListener("click", () => shiftMonth(1));
    $("cal-today").addEventListener("click", () => {
      const now = seoulParts();
      viewYear = now.year;
      viewMonth = now.month;
      selectedKey = now.key;
      renderCalendar();
    });

    $("cal-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const title = $("cal-text").value.trim();
      const time = normalizeTime($("cal-time").value.trim());
      if (!title) return;
      if (time == null) {
        $("cal-msg").textContent = "시간은 14:00처럼 적거나 비워 두세요.";
        return;
      }
      $("cal-msg").textContent = "";
      if (!state.events[selectedKey]) state.events[selectedKey] = [];
      state.events[selectedKey].push({ id: uid(), time, title });
      persist();
      event.target.reset();
      renderCalendar();
    });

    $("news-refresh").addEventListener("click", () => loadNews(true));
    $("news-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const title = $("news-title").value.trim();
      const url = normalizeUrl($("news-url").value);
      if (!title || !url) {
        $("news-msg").textContent = "제목과 http 주소를 적어 주세요.";
        return;
      }
      $("news-msg").textContent = "";
      state.manualNews.unshift({ id: uid(), title, url });
      persist();
      event.target.reset();
      renderSavedNews();
    });

    $("meeting-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const title = $("meeting-title").value.trim();
      const date = $("meeting-date").value || seoulParts().key;
      const body = $("meeting-body").value.trim();
      if (!title) return;
      state.meetings.unshift({ id: uid(), title, date, body });
      persist();
      event.target.reset();
      $("meeting-date").value = seoulParts().key;
      renderMeetings();
    });

    $("project-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const name = $("project-name").value.trim();
      if (!name) return;
      state.projects.unshift({
        id: uid(),
        name,
        status: $("project-status").value,
        note: $("project-note").value.trim(),
      });
      persist();
      event.target.reset();
      $("project-status").value = "진행";
      renderProjects();
    });

    for (const input of document.querySelectorAll("[data-kpi]")) {
      input.addEventListener("input", () => {
        const key = input.dataset.kpi;
        if (!KPI_KEYS.includes(key)) return;
        state.kpis[key] = input.value;
        persist();
        updateKpiNote();
      });
    }

    $("link-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const title = $("link-title").value.trim();
      const url = normalizeUrl($("link-url").value);
      if (!title || !url) {
        $("link-msg").textContent = "이름과 http 주소를 적어 주세요.";
        return;
      }
      $("link-msg").textContent = "";
      state.links.unshift({ id: uid(), title, url, note: "" });
      persist();
      event.target.reset();
      renderLinks();
    });

    $("link-restore").addEventListener("click", () => {
      state.hiddenLinks = [];
      persist();
      renderLinks();
    });

    $("reset-all").addEventListener("click", () => {
      const ok = window.confirm("이 브라우저에 저장된 할 일, 메모, 루틴 수정, 체크, 일정, 회의 메모, 실적 메모, 프로젝트, 직접 추가한 링크를 지웁니다. config.js 는 바뀌지 않습니다.");
      if (!ok) return;
      state = emptyState();
      persist();
      const now = seoulParts();
      viewYear = now.year;
      viewMonth = now.month;
      selectedKey = now.key;
      fillSavedFields();
      renderRoutineList();
      renderRoutineEditor();
      renderSchedule();
      renderTodos();
      renderCalendar();
      renderMeetings();
      renderProjects();
      renderLinks();
      renderSavedNews();
      renderFetchedNews();
      $("city-results").replaceChildren();
      loadWeather();
      loadNews(false);
    });
  }

  function startClock() {
    const now = paintClock();
    seenKey = now.key;
    seenMinute = now.minute;
    window.setInterval(() => {
      const next = paintClock();
      if (next.key !== seenKey) {
        seenKey = next.key;
        seenMinute = next.minute;
        renderRoutineList();
        renderCalendar();
        renderSchedule();
      } else if (next.minute !== seenMinute) {
        seenMinute = next.minute;
        const active = document.activeElement;
        if (!active || !active.closest("#schedule-list")) renderSchedule();
      }
    }, 1000);
  }

  function init() {
    pruneOld();
    const now = seoulParts();
    viewYear = now.year;
    viewMonth = now.month;
    selectedKey = now.key;
    paintIdentity();
    fillSavedFields();
    bind();
    renderRoutineList();
    renderRoutineEditor();
    renderSchedule();
    renderTodos();
    renderCalendar();
    renderMeetings();
    renderProjects();
    renderLinks();
    renderSavedNews();
    startClock();
    loadWeather();
    loadNews(false);
  }

  try {
    init();
  } catch (error) {
    console.error(error);
    if (bootError) bootError.hidden = false;
  }
})();
