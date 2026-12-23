import {
  GAEIN_IME,
  EOPMU_IME,
  HAKGYO_IME,
  YEONGU_IME,
  JAGYEOK_IME,
  YEOLLAK_IME,
  CLIENT_WORK_KO_IME,
  MATSUO_KENGO_KO_IME,
  HERO_SUB_KO_IME,
} from "./ko-ime.js";

const CURSOR = "|";
const DELETE_MIN = 280;
const DELETE_MAX = 320;
const TYPE_MIN = 500;
const TYPE_MAX = 1000;
const HANGUL_KEYSTROKE_MS = 30;   // base ms per jamo keypress
const HANGUL_SYLLABLE_MS = 8;     // automatic syllable commit (no user pause)
const HANGUL_WORD_MS = 50;        // spacebar between words

const IME_MAP = {
  "nav-personal": GAEIN_IME,
  "nav-work": EOPMU_IME,
  "nav-school": HAKGYO_IME,
  "nav-research": YEONGU_IME,
  "nav-certifications": JAGYEOK_IME,
  "nav-contact": YEOLLAK_IME,
  "section-personal": GAEIN_IME,
  "section-client-work": CLIENT_WORK_KO_IME,
  "section-school": HAKGYO_IME,
  "section-research": YEONGU_IME,
  "section-certifications": JAGYEOK_IME,
  "hero-alias": MATSUO_KENGO_KO_IME,
  "hero-sub": HERO_SUB_KO_IME,
};

function scrambleEl(el, target, imeFrames) {
  const source = el.textContent.trim();
  const DELETE_MS =
    (DELETE_MIN + Math.random() * (DELETE_MAX - DELETE_MIN)) /
    Math.max(1, source.length);
  const TYPE_MS =
    (TYPE_MIN + Math.random() * (TYPE_MAX - TYPE_MIN)) /
    Math.max(1, target.length);

  el.style.position = "relative";
  const cur = document.createElement("span");
  cur.setAttribute("aria-hidden", "true");
  cur.style.cssText = "position:absolute;user-select:none;pointer-events:none";
  cur.textContent = CURSOR;

  function show(done, composing) {
    el.textContent = done;
    if (composing) {
      const span = document.createElement("span");
      span.style.cssText =
        "text-decoration:underline;text-underline-offset:3px";
      span.textContent = composing;
      el.appendChild(span);
    }
    el.appendChild(cur);
  }

  function hangulDelay(i) {
    const [curDone, comp] = imeFrames[i];
    const next = i + 1 < imeFrames.length ? imeFrames[i + 1] : null;
    const nextDone = next ? next[0] : curDone;
    const nextComp = next ? next[1] : "";
    // Word boundary — next frame adds a space to confirmed text
    if (comp === "" && nextDone.length > curDone.length && nextDone[curDone.length] === " ")
      return HANGUL_WORD_MS + Math.random() * HANGUL_WORD_MS;
    // Syllable boundary — automatic IME commit, nearly instant
    if (comp === "" && nextComp !== "")
      return HANGUL_SYLLABLE_MS + Math.random() * HANGUL_SYLLABLE_MS;
    // Regular jamo keystroke
    return HANGUL_KEYSTROKE_MS + Math.random() * HANGUL_KEYSTROKE_MS;
  }

  function startTyping() {
    if (imeFrames) {
      let fi = 0;
      function imeStep() {
        if (fi >= imeFrames.length) {
          el.textContent = target;
          return;
        }
        const [done, composing] = imeFrames[fi];
        show(done, composing);
        setTimeout(imeStep, hangulDelay(fi++));
      }
      imeStep();
    } else {
      let typed = [];
      function type() {
        if (typed.length < target.length) {
          typed.push(target[typed.length]);
          show(typed.join(""), "");
          setTimeout(type, TYPE_MS * (0.3 + Math.random() * 1.2));
        } else {
          el.textContent = target;
        }
      }
      type();
    }
  }

  let remaining = [...source];

  function del() {
    if (remaining.length > 0) {
      remaining.pop();
      show(remaining.join(""), "");
      setTimeout(del, DELETE_MS);
    } else {
      startTyping();
    }
  }

  show(source, "");
  setTimeout(del, DELETE_MS);
}

const STRINGS = {
  "nav-personal": "개인",
  "nav-work": "업무",
  "nav-school": "학교",
  "nav-research": "연구",
  "nav-certifications": "자격",
  "nav-contact": "연락",
  "hero-alias": "마쓰오 겐고",
  "hero-sub": "앱, 툴, 읽을 가치가 있는 것들을 만드는 개발자 겸 연구자.",
  "hero-btn-email": "이메일",
  "section-personal": "개인",
  "section-client-work": "클라이언트 작업",
  "section-school": "학교",
  "section-research": "연구",
  "section-certifications": "자격",
  "tag-cloud": "클라우드",
  "tag-language": "어학",
  "aca-cloud-engineer-desc":
    "Alibaba Cloud 어소시에이트 등급 인증. 2025년 5월에 72점으로 합격했으며 2027년 5월까지 유효합니다.",
  "aws-compute-desc":
    "AWS Educate 트레이닝 배지. 컴퓨팅 서비스 기초 과정을 수료했습니다.",
  "aws-cloud101-desc":
    "AWS Educate 트레이닝 배지. 클라우드 컴퓨팅 입문 과정을 수료했습니다.",
  "ielts-desc":
    "아카데믹 모듈에서 오버올 밴드 스코어 8.0 (CEFR C1). 리스닝 8.0, 리딩 8.5, 라이팅 6.5, 스피킹 8.0.",
  "card-link-credly": "Credly에서 확인 →",
  "tag-web": "웹",
  "tag-mobile": "모바일",
  "tag-game": "게임",
  "tag-logistics-pwa": "물류 PWA",
  "tag-desktop": "데스크톱",
  "tag-pos": "POS 플랫폼",
  "card-title-cutling": "컷링",
  "cutling-desc":
    "iPhone, iPad, Mac용 클립보드 관리 앱. 저장한 텍스트와 이미지를 iPhone과 iPad의 지원되는 입력란에서는 Cutling 키보드로, Mac에서는 메뉴 막대에서 다시 쓸 수 있다.",
  "card-link-website": "웹사이트 →",
  "card-link-app-store": "App Store →",
  "what-desc":
    "화면 스트리밍 영상에 텍스트 번역을 실시간으로 덮어씌우는 iOS 앱. 완전 오프라인 지원.",
  "badge-in-progress": "제작 중",
  "badge-pilot": "파일럿",
  "badge-coming-soon": "출시 예정",
  "img-coming-soon": "출시 예정",
  "itinerary-id-desc": "인도네시아 여행자를 위한 여행 일정 플래너.",
  "saf-desc":
    "강의 슬라이드와 PDF로 요약과 Anki 플래시카드를 만드는 로컬 AI 도구. 인터넷도 API 키도 필요 없다.",
  "stya-desc":
    "카페와 레스토랑을 위한 화이트라벨 POS. 휴대폰과 태블릿, 카운터 단말까지 앱 하나로 쓴다.",
  "card-link-visit": "사이트 방문 →",
  "courier-desc":
    "택배 회사를 위한 운영 앱. 배송 추적, 배송 상태 관리, 매출 대시보드를 갖췄다.",
  "card-link-visit-site": "사이트 방문 →",
  "events-desc":
    "회사 행사를 둘러보고 신청하고, 참여할 행사를 확인하는 직원용 앱.",
  "card-link-learn-more": "자세히 보기 →",
  "recycling-desc":
    "재활용 공장의 종이 업무를 디지털로 옮긴 앱. 원료 입고부터 출하까지 다룬다.",
  "itinerary-gen-desc":
    "고객에게 줄 여행 일정을 만들고 공유하고 내보내는 사내용 웹 앱.",
  "warehouse-ops-desc":
    "온라인 자전거 부품 판매점을 위한 창고 앱. 배송 라벨이 곧 피킹 목록이 되고, 모든 재고 변동이 기록된다.",
  "mahjong-booking-desc":
    "마작 클럽 예약 사이트. 테이블을 한 시간 단위로 잡을 수 있다.",
  "erp-desc":
    "중국어 학원을 위한 ERP. 등록, 시간표, 결제, 출결, 성적표까지 한곳에서 관리한다.",
  "parts-desc":
    "오토바이 부품·정비 매장을 위한 관리 시스템. 재고, 판매, 매입, 세무 보고서를 다룬다.",
  "emergency-desc":
    "일본 방재 담당자가 지도 위에서 재난 대응을 조율하는 대시보드 프로토타입.",
  "leaderboard-desc":
    "마작 클럽의 순위표. 스태프가 대국이 끝날 때마다 입력하고 누구나 볼 수 있다.",
  "undirect-desc":
    "켜 둔 사이트에서 원치 않는 리디렉션과 팝업을 차단하는 데 도움을 주는 Safari 확장 프로그램. 기록된 이동 대상도 확인할 수 있다.",
  "learn-desc":
    "동영상 강의와 퀴즈를 갖춘 어린이용 학습 사이트. 스트릭과 보상으로 지속을 유도.",
  "card-link-play": "플레이 →",
  "last-minute-desc":
    "학생들이 수업에 참여하고 P2P 화상통화를 할 수 있는 온라인 학습 플랫폼.",
  "let-me-rest-desc": "픽셀 아트 브라우저 미니게임. 모바일 버전도 있음.",
  "sporocarp-desc":
    "식용 버섯과 독버섯을 구별하는 이미지 분류기. Hugging Face에 라이브 데모 있음.",
  "card-link-live-demo": "라이브 데모 →",
  "research-link": "IEEE Xplore에서 읽기 →",
};

export default function () {
  document.documentElement.lang = "ko";

  const appStore = document.querySelector(
    'a[href*="apps.apple.com/app/cutling"]',
  );
  if (appStore)
    appStore.href = "https://apps.apple.com/app/apple-store/id6759476314?pt=127609326&ct=matsuokengo&mt=8";

  const cutlingSite = document.querySelector(
    'a[href*="cutling.matsuokengo.com"]',
  );
  if (cutlingSite)
    cutlingSite.href = "https://cutling.matsuokengo.com/";

  const els = Array.from(document.querySelectorAll("[data-i18n]"))
    .map((el, i) => ({ el, i, target: STRINGS[el.dataset.i18n] }))
    .filter(({ el, target }) => target && target !== el.textContent);

  els.forEach(({ el, i, target }) => {
    const imeFrames = IME_MAP[el.dataset.i18n] ?? null;
    setTimeout(() => scrambleEl(el, target, imeFrames), i * 35);
  });
}
