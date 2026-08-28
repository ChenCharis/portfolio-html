export function calculateProgress(scrollY, scrollHeight, viewportHeight) {
  const scrollableDistance = Math.max(scrollHeight - viewportHeight, 1);
  return Math.min(1, Math.max(0, scrollY / scrollableDistance));
}

export function applyProgress(element, progress, viewportHeight) {
  const normalized = Math.min(1, Math.max(0, progress));
  const percentage = Math.round(normalized * 100);
  const markerTravel = Math.max(viewportHeight - 88, 0);

  element.setAttribute("aria-valuenow", String(percentage));
  element.style.setProperty("--progress", String(normalized));
  element.style.setProperty("--progress-y", `${Math.round(markerTravel * normalized)}px`);
  element.style.setProperty("--progress-rotation", `${Math.round(720 * normalized)}deg`);

  const label = element.querySelector?.("[data-progress-label]");
  if (label) label.textContent = `${String(percentage).padStart(2, "0")}%`;
}

export function initScrollProgress(doc = document, win = window) {
  const element = doc.querySelector("[data-scroll-progress]");
  if (!element) return () => {};

  let frame = 0;
  const update = () => {
    frame = 0;
    applyProgress(
      element,
      calculateProgress(win.scrollY, doc.documentElement.scrollHeight, win.innerHeight),
      win.innerHeight,
    );
  };

  const requestUpdate = () => {
    if (!frame) frame = win.requestAnimationFrame(update);
  };

  win.addEventListener("scroll", requestUpdate, { passive: true });
  win.addEventListener("resize", requestUpdate, { passive: true });
  update();

  return () => {
    if (frame) win.cancelAnimationFrame(frame);
    win.removeEventListener("scroll", requestUpdate);
    win.removeEventListener("resize", requestUpdate);
  };
}

if (typeof document !== "undefined" && typeof window !== "undefined") {
  initScrollProgress();
}
