import { Children } from "react";

/**
 * One full-viewport scene. The pin stays on screen; the spacer is the
 * extra scroll distance needed to read content taller than the viewport.
 * The next pin then slides up over this one.
 */
export function SceneTrack({ children }) {
  return (
    <div className="m9-scene-track">
      <div className="m9-scene-pin">
        <div className="m9-scene-shift">{children}</div>
      </div>
      <div className="m9-scene-spacer" aria-hidden="true" />
    </div>
  );
}

export default function SceneStack({ children }) {
  return Children.toArray(children)
    .filter(Boolean)
    .map((child, index) => <SceneTrack key={index}>{child}</SceneTrack>);
}

function layoutTop(element) {
  let top = 0;
  let node = element;

  while (node) {
    top += node.offsetTop;
    node = node.offsetParent;
  }

  return top;
}

function readNavOffset(root) {
  const header = root.parentElement?.querySelector(":scope > header");

  if (!header) return 0;

  const position = window.getComputedStyle(header).position;

  if (position === "absolute" || position === "fixed") return 0;

  return Math.round(header.getBoundingClientRect().height);
}

/**
 * The footer is the last child of the scroll root and slides over the
 * last pinned scene. Its height is reserved as padding inside that scene
 * so the footer never hides real content.
 */
function readFooterHeight(root) {
  const footer = root.lastElementChild;

  if (!footer || footer.classList.contains("m9-route-content")) return 0;

  return Math.round(footer.getBoundingClientRect().height);
}

/**
 * Keeps each pinned scene aligned with the page scroll.
 * Tall scenes move through their own content first; the following scene
 * then travels over the pinned one. Short scenes hand off immediately.
 */
export function mountCinematicScroll(root, isEnabled = () => true) {
  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let tracks = [];
  let frame = 0;
  let measureFrame = 0;

  // Native flow when the user prefers reduced motion OR scenes are switched off (non-home pages).
  const prefersReducedMotion = () => reducedQuery.matches || !isEnabled();

  const collect = () => {
    tracks = Array.from(root.querySelectorAll(".m9-scene-track"))
      .map((track) => ({
        pin: track.querySelector(":scope > .m9-scene-pin"),
        shift: track.querySelector(":scope > .m9-scene-pin > .m9-scene-shift"),
        spacer: track.querySelector(":scope > .m9-scene-spacer"),
        overflow: 0,
        layoutTop: 0,
      }))
      .filter((item) => item.pin && item.shift && item.spacer);
  };

  const sync = () => {
    if (prefersReducedMotion()) return;

    const nav = readNavOffset(root);
    const scrollY = window.scrollY;

    tracks.forEach((item) => {
      const start = item.layoutTop - nav;
      const into = Math.min(item.overflow, Math.max(0, scrollY - start));

      if (Math.abs(item.pin.scrollTop - into) > 0.5) {
        item.pin.scrollTop = into;
      }
    });
  };

  const measure = () => {
    collect();

    const nav = readNavOffset(root);
    const pinHeight = Math.max(320, Math.round(window.innerHeight - nav));

    root.style.setProperty("--m9-scene-top", `${nav}px`);
    root.style.setProperty("--m9-scene-pin-height", `${pinHeight}px`);

    if (prefersReducedMotion()) {
      document.documentElement.classList.add("m9-scenes-native");
      tracks.forEach((item) => {
        item.pin.scrollTop = 0;
        item.shift.style.paddingBottom = "0px";
        item.spacer.style.height = "0px";
        item.overflow = 0;
      });
      return;
    }

    document.documentElement.classList.remove("m9-scenes-native");

    /* Reserve the footer's height at the bottom of the last scene. */
    const lastPad = Math.min(
      readFooterHeight(root),
      Math.round(pinHeight * 0.6)
    );

    tracks.forEach((item, index) => {
      const pad = index === tracks.length - 1 ? lastPad : 0;
      const value = `${pad}px`;

      if (item.shift.style.paddingBottom !== value) {
        item.shift.style.paddingBottom = value;
      }
    });

    tracks.forEach((item) => {
      const overflow = Math.max(0, item.pin.scrollHeight - item.pin.clientHeight);
      const used = overflow > 12 ? overflow : 0;
      const nextHeight = `${used}px`;

      if (item.spacer.style.height !== nextHeight) {
        item.spacer.style.height = nextHeight;
      }
    });

    tracks.forEach((item) => {
      const overflow = Math.max(0, item.pin.scrollHeight - item.pin.clientHeight);
      item.overflow = overflow > 12 ? overflow : 0;
      item.layoutTop = layoutTop(item.pin);
    });

    sync();
  };

  const scheduleMeasure = () => {
    window.cancelAnimationFrame(measureFrame);
    measureFrame = window.requestAnimationFrame(measure);
  };

  const scrollToId = (id, behavior = "auto") => {
    measure();

    if (!id) {
      window.scrollTo({ top: 0, left: 0, behavior });
      return;
    }

    const target = document.getElementById(id);

    if (!target) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }

    const nav = readNavOffset(root);

    if (prefersReducedMotion()) {
      window.scrollTo({
        top: Math.max(0, layoutTop(target) - nav - 12),
        left: 0,
        behavior: "auto",
      });
      return;
    }

    const item = tracks.find(({ pin }) => pin.contains(target));

    if (!item) {
      window.scrollTo({
        top: Math.max(0, layoutTop(target) - nav),
        left: 0,
        behavior,
      });
      return;
    }

    const within = layoutTop(target) - item.layoutTop;
    const into = Math.min(item.overflow, Math.max(0, within - 24));

    window.scrollTo({
      top: Math.max(0, item.layoutTop - nav + into),
      left: 0,
      behavior,
    });
  };

  root.__scrollToSceneId = scrollToId;

  const resizeObserver = new ResizeObserver(scheduleMeasure);

  const observe = () => {
    resizeObserver.disconnect();
    collect();
    tracks.forEach(({ shift, pin }) => {
      resizeObserver.observe(shift);
      resizeObserver.observe(pin);
    });

    /* Footer height changes (responsive wrap, fonts) must re-measure too. */
    if (root.lastElementChild) {
      resizeObserver.observe(root.lastElementChild);
    }

    measure();
  };

  observe();

  const mutationObserver = new MutationObserver(scheduleMeasure);
  // subtree nahi: Hero headline ka key-remount har 3s measure na chalaye.
  // Route change pe root ka direct child replace hota hai, wo kaafi hai.
  mutationObserver.observe(root, { childList: true });

  const onScroll = () => {
    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(sync);
  };

  const onClick = (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.target.closest?.("a[href^='#']");

    if (!link || !root.contains(link)) return;

    const href = link.getAttribute("href");

    if (!href || href === "#") return;

    let id = href.slice(1);

    try {
      id = decodeURIComponent(id);
    } catch {
      /* keep the raw id */
    }

    if (!id || !document.getElementById(id)) return;

    event.preventDefault();
    scrollToId(id, prefersReducedMotion() ? "auto" : "smooth");

    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, "", `#${id}`);
    }
  };

  const onFocusIn = (event) => {
    if (prefersReducedMotion()) return;

    const target = event.target;

    if (!(target instanceof Element)) return;

    const item = tracks.find(({ pin }) => pin.contains(target));

    if (!item || item.overflow <= 0) return;

    const within = layoutTop(target) - item.layoutTop;
    const visibleTop = item.pin.scrollTop;
    const visibleBottom = visibleTop + item.pin.clientHeight;

    if (within >= visibleTop + 8 && within <= visibleBottom - 64) return;

    const into = Math.min(
      item.overflow,
      Math.max(0, within - item.pin.clientHeight * 0.25)
    );

    window.scrollTo({
      top: Math.max(0, item.layoutTop - readNavOffset(root) + into),
      left: 0,
      behavior: "auto",
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", scheduleMeasure);
  reducedQuery.addEventListener("change", scheduleMeasure);
  root.addEventListener("click", onClick);
  root.addEventListener("focusin", onFocusIn);
  document.fonts?.ready?.then(scheduleMeasure);

  return () => {
    window.cancelAnimationFrame(frame);
    window.cancelAnimationFrame(measureFrame);
    resizeObserver.disconnect();
    mutationObserver.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", scheduleMeasure);
    reducedQuery.removeEventListener("change", scheduleMeasure);
    root.removeEventListener("click", onClick);
    root.removeEventListener("focusin", onFocusIn);
    delete root.__scrollToSceneId;
  };
}