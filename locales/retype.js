const CURSOR = "|";
const DELETE_MIN = 280;
const DELETE_MAX = 320;
const TYPE_MIN = 500;
const TYPE_MAX = 1000;

const still = matchMedia("(prefers-reduced-motion: reduce)");
const pendingFrame = new WeakMap();
const root = document.documentElement;
const press = [];
let roomFrame;
let hold;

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

// How far the text that holds the view lies from the page's top, without what an entrance or
// a tilt draws it off by, and how much page lies under it.
function place() {
  let top = hold.el.getBoundingClientRect().top + scrollY;
  for (let box = hold.el; box; box = box.parentElement)
    top -= new DOMMatrix(getComputedStyle(box).transform).m42;
  return { top, under: root.scrollHeight - top };
}

function spare() {
  return Math.max(0, Math.floor(root.scrollHeight - root.clientHeight - scrollY));
}

function jumpTo(top) {
  if (top !== scrollY) scrollTo({ top, behavior: "instant" });
}

function giveAnchoringBack() {
  root.style.overflowAnchor = "";
  removeEventListener("click", endAtClick);
}

function endHold() {
  hold = undefined;
  giveAnchoringBack();
}

// A link or button may start a smooth scroll, which moves nothing in its first frame and
// which a jump would stop. The language buttons start none.
function endAtClick({ target }) {
  if (!target.closest(".lang-toggle")) endHold();
}

// The page stands where the last frame did not leave it, unless it got shorter and its end
// pushed the view back.
function endIfScrolled() {
  const moved = hold ? scrollY - hold.scroll : 0;
  if (moved > 0 || (moved < 0 && spare())) endHold();
}

// The rooms of one press take their sizes from one clock, which ends with its first text: one
// that grows and one that shrinks step in the same frame, so what lies under both stays still.
// Whole pixels, as Chrome keeps the scroll in them: a fraction shakes the page.
// The view is held here until the reader moves it: the browser's scroll anchoring may take
// another anchor halfway, leaves out frames, and follows a page that gets too short only once
// it is.
function passRooms() {
  const rooms = press.splice(0);
  cancelAnimationFrame(roomFrame);
  endIfScrolled();
  root.style.overflowAnchor = "none";
  addEventListener("click", endAtClick);
  const scroll = scrollY;
  const edge = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
  const first = rooms.find(({ el }) => el.getBoundingClientRect().top >= edge);
  hold ??= { el: (first ?? rooms.at(-1)).el, scroll };
  const before = place();
  hold.chosen ??= before.top - scroll;
  const left = spare();
  const changes = rooms.flatMap(({ room }) => {
    const now = getComputedStyle(room);
    const next = getComputedStyle(room.children[1]);
    return ["inlineSize", "blockSize"]
      .map((side) => [room, side, parseFloat(now[side]), parseFloat(next[side])])
      .filter(([, , from, to]) => to - from);
  });
  const size = (progress) =>
    changes.forEach(([room, side, from, to]) => {
      room.style[side] =
        progress < 1 ? `${from + Math.trunc((to - from) * progress)}px` : "";
    });

  // At its end the page can be too short to hold the view, and a press that cuts in gives back
  // what the one before lacked. Either is spread over the steps in which the page under the
  // hold changes, so nothing in view goes back on itself.
  rooms.forEach(({ room }) => {
    room.firstChild.remove();
    room.style.inlineSize = room.style.blockSize = "";
  });
  const shrinks = Math.round(before.under - place().under);
  const lacked = Math.round(before.top - scroll - hold.chosen);
  const gives = Math.max(0, shrinks + lacked - left) - lacked;
  size(0);
  jumpTo(scroll); // measuring the shorter page can have moved it

  const start = performance.now();
  const end = Math.min(...rooms.map((waiting) => waiting.end));
  (function frame() {
    const now = performance.now();
    const progress = now < end ? (now - start) / (end - start) : 1;
    endIfScrolled();
    size(progress);
    if (hold) {
      const { top, under } = place();
      const given = shrinks
        ? (gives * Math.round(before.under - under)) / shrinks
        : gives * progress;
      // From where the press found it: what the page's end cuts off in one frame comes back.
      jumpTo(scroll + Math.round(top - before.top) - Math.ceil(given));
      hold.scroll = scrollY;
    }
    if (progress < 1) roomFrame = requestAnimationFrame(frame);
    else giveAnchoringBack();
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
  if (!document.querySelector(".typing-room")) hold = undefined;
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

  if (!still.matches && room.firstChild.textContent !== target) {
    typed.before(addSpan(room, target));
    // Once every text of the press has written, so the page is laid out once to measure.
    if (!press.length) queueMicrotask(passRooms);
    press.push({ el, room, end: performance.now() + delay + duration });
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
