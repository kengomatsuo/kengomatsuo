import {
  KOJIN_IME,
  SHIGOTO_IME,
  GAKKOU_IME,
  KENKYUU_IME,
  SHIKAKU_IME,
  CLIENT_WORK_IME,
  MATSUO_KENGO_IME,
  HERO_SUB_IME,
} from "./ja-ime.js";
import { retype } from "./retype.js";

const IME_KEYSTROKE_MS = 35; // base ms per keypress
const IME_MORA_MS = 28; // completing a mora (fast burst)
const IME_CANDIDATE_MS = 70; // pause while kanji candidate shows
const IME_BOUNDARY_MS = 30; // gap between confirmed words

// The nav has no frames: けんきゅう is wider than 研究 and would run into the next label.
const IME_MAP = {
  "section-personal": KOJIN_IME,
  "section-client-work": CLIENT_WORK_IME,
  "section-school": GAKKOU_IME,
  "section-research": KENKYUU_IME,
  "section-certifications": SHIKAKU_IME,
  "hero-alias": MATSUO_KENGO_IME,
  "hero-sub": HERO_SUB_IME,
};

export function imeDelay(frames, i) {
  const [, comp] = frames[i];
  const nextComp = frames[i + 1]?.[1] ?? "";
  // Kanji candidate — user reads before confirming
  if (/[一-鿿]/.test(comp))
    return IME_CANDIDATE_MS + Math.random() * IME_CANDIDATE_MS;
  // Katakana candidate — familiar loanword, confirm faster
  if (/[゠-ヿ]/.test(comp))
    return IME_CANDIDATE_MS * 0.6 + Math.random() * IME_CANDIDATE_MS * 0.4;
  // Word boundary — brief pause before starting next word
  if (comp === "" && nextComp !== "")
    return IME_BOUNDARY_MS + Math.random() * IME_BOUNDARY_MS;
  // Completing a mora (ends in kana) — fast muscle-memory burst
  if (!/[a-z]$/.test(comp) && comp !== "")
    return IME_MORA_MS + Math.random() * IME_MORA_MS;
  // Partial romaji mid-sequence
  return IME_KEYSTROKE_MS + Math.random() * IME_KEYSTROKE_MS;
}

export default (el, target, delay) =>
  retype(el, target, IME_MAP[el.dataset.i18n], imeDelay, delay);
