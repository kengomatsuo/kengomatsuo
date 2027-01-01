// LANG, its typing and the page's classes come from the head of index.html, which shows
// the whole page if anything here throws.
let play;
if (LANG) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = STRINGS[LANG][el.dataset.i18n];
  });
  // Cutling's site has no Korean.
  if (LANG !== "ko")
    document.querySelector('a[href="https://cutling.matsuokengo.com/"]').href += `${LANG}/`;
  typing.then((module) => {
    play = module.default;
  });
  root.classList.remove("loading");
}

// The one place an element enters: its fade and the typing of its texts are set in the same
// frame and wait the same delay. Typing that has not loaded by then is left out.
function show(el) {
  el.classList.add("visible");
  if (!play) return;
  const delay = (parseFloat(el.style.getPropertyValue("--appear-delay")) || 0) * 1000;
  const texts = el.matches("[data-i18n]") ? [el] : el.querySelectorAll("[data-i18n]");
  texts.forEach((text) => play(text, STRINGS[LANG][text.dataset.i18n], delay));
}

document.addEventListener("DOMContentLoaded", () => {
  const loadTime = Date.now();
  // Hero sequence ends at ~100ms settle + 280ms last element + 900ms animation
  const HERO_DONE = 550;

  const appearObserver = new IntersectionObserver(
    (entries) => {
      // The first card seen brings its whole grid.
      const seen = new Set(
        entries
          .filter((entry) => entry.isIntersecting)
          .flatMap(({ target }) => [
            ...(target.closest(".project-grid")?.children ?? [target]),
          ]),
      );
      seen.forEach((el) => appearObserver.unobserve(el));
      const wait = Math.max(0, HERO_DONE - (Date.now() - loadTime));
      setTimeout(() => requestAnimationFrame(() => seen.forEach(show)), wait);
    },
    { threshold: 0.08, rootMargin: "0px 0px -20px 0px" },
  );

  const orientationTargets = [];

  document.querySelectorAll(".project-card").forEach((card, index) => {
    // +90 converts JS atan2 (0=right) to CSS angle convention (0=top)
    function cornerAngle() {
      const r = card.getBoundingClientRect();
      return (
        ((Math.atan2(-r.height / 2, -r.width / 2) * 180) / Math.PI + 90 + 360) %
        360
      );
    }

    let home = cornerAngle();
    let current = home,
      target = home;
    let tiltX = 0,
      tiltY = 0,
      targetTiltX = 0,
      targetTiltY = 0;
    let hovered = false;
    let intro = false;
    let rafId = null;

    card.style.setProperty("--card-light-angle", current + "deg");

    setTimeout(
      () => {
        home = cornerAngle();
        current = home - 90;
        target = home;
        card.style.setProperty("--card-light-angle", current + "deg");
        card.style.setProperty("--card-glow", "1");
        intro = true;
        if (!rafId) rafId = requestAnimationFrame(tick);
      },
      400 + index * 250,
    );

    function applyTransform() {
      const lift = hovered ? "translateY(-6px) scale(1.02)" : "";
      card.style.transform = `perspective(800px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) ${lift}`;
    }

    function tick() {
      const lerpFactor = intro ? 0.04 : 0.18;
      const angleDiff = target - current;
      if (Math.abs(angleDiff) > 0.2) current += angleDiff * lerpFactor;
      else {
        current = target;
        intro = false;
      }
      card.style.setProperty("--card-light-angle", current + "deg");

      tiltX += (targetTiltX - tiltX) * 0.7;
      tiltY += (targetTiltY - tiltY) * 0.7;
      applyTransform();

      const stillMoving =
        Math.abs(angleDiff) > 0.2 ||
        Math.abs(targetTiltX - tiltX) > 0.05 ||
        Math.abs(targetTiltY - tiltY) > 0.05;

      if (stillMoving) {
        rafId = requestAnimationFrame(tick);
      } else {
        if (!hovered) card.style.removeProperty("transform");
        rafId = null;
      }
    }

    function setTargetNorm(relX, relY) {
      const r = card.getBoundingClientRect();
      // Sweep from top-left corner angle to top-right corner angle
      const rightAngle =
        ((Math.atan2(-r.height / 2, r.width / 2) * 180) / Math.PI + 90 + 360) %
        360;
      const span = ((rightAngle - home + 180 + 360) % 360) - 180;
      const raw = home + relX * span;
      const delta = ((((raw - target + 180) % 360) + 360) % 360) - 180;
      target += delta;
      const sizeScale = Math.min(1, 200 / r.width);
      targetTiltY = (relX - 0.5) * 12 * sizeScale;
      targetTiltX = -(relY - 0.5) * 6 * sizeScale;
      hovered = true;
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function setTarget(x, y) {
      const r = card.getBoundingClientRect();
      setTargetNorm((x - r.left) / r.width, (y - r.top) / r.height);
    }

    function reset() {
      home = cornerAngle();
      const delta = ((((home - target + 180) % 360) + 360) % 360) - 180;
      target += delta;
      targetTiltX = 0;
      targetTiltY = 0;
      hovered = false;
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    new ResizeObserver(() => {
      home = cornerAngle();
      current = home;
      target = home;
      card.style.setProperty("--card-light-angle", home + "deg");
    }).observe(card);

    const wrapper = card.parentNode;
    appearObserver.observe(wrapper);

    if (!window.matchMedia("(hover: none)").matches) {
      wrapper.addEventListener("mousemove", (e) =>
        setTarget(e.clientX, e.clientY),
      );
      wrapper.addEventListener("mouseleave", reset);
    } else {
      orientationTargets.push(setTargetNorm);
    }
  });

  // Device-orientation highlight for mobile
  if (
    window.matchMedia("(hover: none)").matches &&
    window.DeviceOrientationEvent
  ) {
    const TILT_RANGE = 25;
    let baseGamma = null,
      baseBeta = null;

    function handleOrientation(e) {
      if (e.gamma === null) return;
      if (baseGamma === null) {
        baseGamma = e.gamma;
        baseBeta = e.beta ?? 45;
      }
      const relX = Math.min(
        1,
        Math.max(0, 0.5 + (e.gamma - baseGamma) / (TILT_RANGE * 2)),
      );
      const relY = Math.min(
        1,
        Math.max(0, 0.5 + ((e.beta ?? 45) - baseBeta) / (TILT_RANGE * 2)),
      );
      orientationTargets.forEach((fn) => fn(relX, relY));
    }

    if (typeof DeviceOrientationEvent.requestPermission !== "function") {
      window.addEventListener("deviceorientation", handleOrientation);
    }
  }

  document.querySelectorAll(".hero-btn").forEach((btn, index) => {
    function cornerAngle() {
      const r = btn.getBoundingClientRect();
      return (
        ((Math.atan2(-r.height / 2, -r.width / 2) * 180) / Math.PI + 90 + 360) %
        360
      );
    }

    let home = cornerAngle();
    let current = home - 90,
      target = home;
    let intro = false;
    let rafId = null;

    btn.style.setProperty("--card-light-angle", current + "deg");
    setTimeout(
      () => {
        btn.style.setProperty("--card-glow", "1");
        intro = true;
        if (!rafId) rafId = requestAnimationFrame(tick);
      },
      100 + index * 250,
    );

    function tick() {
      const lerpFactor = intro ? 0.04 : 0.18;
      const diff = target - current;
      if (Math.abs(diff) > 0.2) current += diff * lerpFactor;
      else {
        current = target;
        intro = false;
      }
      btn.style.setProperty("--card-light-angle", current + "deg");
      if (Math.abs(diff) > 0.2) rafId = requestAnimationFrame(tick);
      else rafId = null;
    }

    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const relX = (e.clientX - r.left) / r.width;
      const rightAngle =
        ((Math.atan2(-r.height / 2, r.width / 2) * 180) / Math.PI + 90 + 360) %
        360;
      const span = ((rightAngle - home + 180 + 360) % 360) - 180;
      const raw = home + relX * span;
      const delta = ((((raw - target + 180) % 360) + 360) % 360) - 180;
      target += delta;
      if (!rafId) rafId = requestAnimationFrame(tick);
    });

    btn.addEventListener("mouseleave", () => {
      home = cornerAngle();
      const delta = ((((home - target + 180) % 360) + 360) % 360) - 180;
      target += delta;
      if (!rafId) rafId = requestAnimationFrame(tick);
    });
  });

  // Wait for first paint before triggering appear animations
  requestAnimationFrame(() =>
    setTimeout(() => {
      // Nav slides down, then hero content rises up
      document.querySelectorAll("nav, #hero .appear").forEach(show);

      document
        .querySelectorAll(".section-title, .pub, footer")
        .forEach((el) => appearObserver.observe(el));

      // Navbar scroll class + back-to-top visibility
      const nav = document.querySelector("nav");
      const backToTop = document.getElementById("back-to-top");
      const onScroll = () => {
        nav.classList.toggle("scrolled", window.scrollY > 60);
        backToTop.classList.toggle("visible", window.scrollY > 300);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();

      backToTop.addEventListener("click", () => {
        window.scrollTo(0, 0);
      });
    }, 100),
  );
});
