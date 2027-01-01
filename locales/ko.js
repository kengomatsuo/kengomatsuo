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
import { retype } from "./retype.js";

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

function hangulDelay(frames, i) {
  const [curDone, comp] = frames[i];
  const [nextDone, nextComp] = frames[i + 1] ?? [curDone, ""];
  // Word boundary — next frame adds a space to confirmed text
  if (comp === "" && nextDone.length > curDone.length && nextDone[curDone.length] === " ")
    return HANGUL_WORD_MS + Math.random() * HANGUL_WORD_MS;
  // Syllable boundary — automatic IME commit, nearly instant
  if (comp === "" && nextComp !== "")
    return HANGUL_SYLLABLE_MS + Math.random() * HANGUL_SYLLABLE_MS;
  // Regular jamo keystroke
  return HANGUL_KEYSTROKE_MS + Math.random() * HANGUL_KEYSTROKE_MS;
}

export default (el, target, delay) =>
  retype(el, target, IME_MAP[el.dataset.i18n], hangulDelay, delay);
