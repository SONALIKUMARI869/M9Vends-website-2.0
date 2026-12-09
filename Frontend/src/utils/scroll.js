/**
 * Smoothly scrolls to a target anchor element or top,
 * respecting the sticky header and section offsets.
 */
export function mountCinematicScroll(root) {
  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const readNavOffset = () => {
    if (window.location.pathname === "/") return 0;
    const header = document.querySelector("header");
    if (!header) return 0;
    const style = window.getComputedStyle(header);
    if (style.position === "absolute") return 0;
    return Math.round(header.getBoundingClientRect().height) || 76;
  };

  const scrollToId = (id, behavior = "smooth") => {
    if (!id) {
      window.scrollTo({ top: 0, left: 0, behavior });
      return;
    }

    const target = document.getElementById(id);
    if (!target) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }

    const nav = readNavOffset();
    const top = target.getBoundingClientRect().top + window.scrollY - nav;
    window.scrollTo({
      top: Math.max(0, top),
      left: 0,
      behavior: reducedQuery.matches ? "auto" : behavior,
    });
  };

  root.__scrollToSceneId = scrollToId;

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
      /* keep raw id */
    }

    if (!id || !document.getElementById(id)) return;

    event.preventDefault();
    scrollToId(id, reducedQuery.matches ? "auto" : "smooth");

    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, "", `#${id}`);
    }
  };

  root.addEventListener("click", onClick);

  return () => {
    root.removeEventListener("click", onClick);
    delete root.__scrollToSceneId;
  };
}
