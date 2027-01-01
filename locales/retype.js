const CURSOR = "|";
const DELETE_MIN = 280;
const DELETE_MAX = 320;
const TYPE_MIN = 500;
const TYPE_MAX = 1000;

const still = matchMedia("(prefers-reduced-motion: reduce)");
const pendingFrame = new WeakMap();
const press = [];
let roomFrame;

function addSpan(parent, text, className = "") {
  const span = document.createElement("span");
  span.className = className;
  span.textContent = text;
  return parent.appendChild(span);
}

// The typed line over the unseen text that holds the element's room (typing-room.css). A
// typing that is cut off leaves its room and its letters to the next one.
export function openRoom(el, target) {
  const open = el.querySelector(".typing-room");
  if (open) return open;
  const text = el.textContent;
  el.textContent = "";
  const room = addSpan(el, "", "typing-room");
  addSpan(room, text);
  addSpan(room, text === target ? "" : text);
  return room;
}

// The rooms of one press take their sizes from one clock, which ends with its first text: one
// that grows and one that shrinks step in the same frame, so what lies under both stays still.
// Whole pixels, as Chrome keeps the scroll in them: a fraction shakes the page.
function passRooms() {
  const rooms = press.splice(0);
  const changes = rooms.flatMap(({ room }) => {
    const now = getComputedStyle(room);
    const next = getComputedStyle(room.children[1]);
    return ["inlineSize", "blockSize"]
      .map((side) => [room, side, parseFloat(now[side]), parseFloat(next[side])])
      .filter(([, , from, to]) => to - from);
  });
  rooms.forEach(({ room }) => room.firstChild.remove());

  cancelAnimationFrame(roomFrame);
  const start = performance.now();
  const end = Math.min(...rooms.map((waiting) => waiting.end));
  (function frame() {
    const now = performance.now();
    const progress = now < end ? (now - start) / (end - start) : 1;
    changes.forEach(([room, side, from, to]) => {
      room.style[side] =
        progress < 1 ? `${from + Math.trunc((to - from) * progress)}px` : "";
    });
    if (progress < 1) roomFrame = requestAnimationFrame(frame);
  })();
}

// Draws each frame from the time since one start, so a late frame delays nothing after it.
// An element runs one at a time: a newer run ends the one before.
export function run(el, target, delay, duration, draw) {
  cancelAnimationFrame(pendingFrame.get(el));
  const start = performance.now() + delay;
  (function frame() {
    const elapsed = Math.max(0, performance.now() - start);
    if (still.matches || elapsed >= duration) {
      el.textContent = target;
      return;
    }
    draw(elapsed);
    pendingFrame.set(el, requestAnimationFrame(frame));
  })();
}

// Deletes the old text if there is one, then plays the IME frames; with none, types
// character by character. An element that already reads `target` is typed from empty.
export function retype(el, target, frames, frameDelay, delay = 0) {
  const room = openRoom(el, target);
  const typed = room.lastChild;
  typed.querySelector(".ime-cursor")?.remove();
  const rest = [...typed.textContent];
  const deleteMs =
    (DELETE_MIN + Math.random() * (DELETE_MAX - DELETE_MIN)) /
    Math.max(1, rest.length);
  const typeMs =
    (TYPE_MIN + Math.random() * (TYPE_MAX - TYPE_MIN)) /
    Math.max(1, target.length);
  const erased = rest.map((_, i) => [rest.slice(0, i).join(""), "", deleteMs]).reverse();
  const steps = [
    ...(rest.length ? [[rest.join(""), "", deleteMs]] : []),
    ...erased,
    ...(frames
      ? frames.map((frame, i) => [...frame, frameDelay(frames, i)])
      : Array.from({ length: target.length }, (_, i) => [
          target.slice(0, i + 1),
          "",
          typeMs * (0.3 + Math.random() * 1.2),
        ])),
  ];
  let duration = 0;
  const ends = steps.map(([, , ms]) => (duration += ms));

  if (room.firstChild.textContent !== target) {
    typed.before(addSpan(room, target));
    // Once every text of the press has written, so the page is laid out once to measure.
    if (!press.length) queueMicrotask(passRooms);
    press.push({ room, end: performance.now() + delay + duration });
  }

  let shown = -1;
  run(el, target, delay, duration, (elapsed) => {
    const i = ends.findIndex((end) => elapsed < end);
    if (i === shown) return;
    shown = i;
    const [done, composing] = steps[i];
    typed.textContent = done;
    if (composing) addSpan(typed, composing, "ime-composing");
    addSpan(typed, CURSOR, "ime-cursor").setAttribute("aria-hidden", "true");
  });
}
