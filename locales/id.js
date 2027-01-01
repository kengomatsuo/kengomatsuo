import { openRoom, run } from "./retype.js";

const SETTLE_MIN = 500;
const SETTLE_MAX = 900;
const SETTLE_CHAR_MS = 5;

// The text's own letters in random order, settling from left to right.
export default function scrambleEl(el, target, delay) {
  const pool = [...new Set(target)];
  const pick = () => pool[Math.floor(Math.random() * pool.length)];
  const noise = Array.from(target, pick);
  const duration = Math.min(
    SETTLE_MAX,
    Math.max(SETTLE_MIN, target.length * SETTLE_CHAR_MS),
  );
  const typed = openRoom(el, target).lastChild;

  run(el, target, delay, duration, (elapsed) => {
    const left = 1 - elapsed / duration;
    const lockProgress = (1 - left * left) * target.length;
    const resolved = Math.floor(lockProgress);
    for (let i = resolved; i < target.length; i++)
      if (Math.random() < (i - lockProgress) / 2) noise[i] = pick();
    typed.textContent = target.slice(0, resolved) + noise.slice(resolved).join("");
  });
}
