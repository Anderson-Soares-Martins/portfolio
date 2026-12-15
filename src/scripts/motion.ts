export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const hasFinePointer = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

const easeOutExpo = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));

const inViewport = (element: Element) => {
  const rect = element.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight && rect.width > 0;
};

const activeMarkers = new Map<string, number>();

export function withViewTransition(update: () => void, decorate?: (transition: ViewTransition) => void, marker?: string) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    update();
    return;
  }
  const root = document.documentElement;
  if (marker) {
    activeMarkers.set(marker, (activeMarkers.get(marker) ?? 0) + 1);
    root.setAttribute(marker, "");
  }
  const transition = document.startViewTransition(update);
  decorate?.(transition);
  transition.finished.finally(() => {
    if (!marker) return;
    const remaining = (activeMarkers.get(marker) ?? 1) - 1;
    activeMarkers.set(marker, remaining);
    if (remaining <= 0) root.removeAttribute(marker);
  });
}

export function circularReveal(transition: ViewTransition, x: number, y: number) {
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 680, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    })
    .catch(() => {});
}

export function initScramble() {
  if (prefersReducedMotion()) return;
  const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+/<>=";
  document.querySelectorAll<HTMLElement>("[data-scramble]").forEach((element) => {
    const text = element.textContent ?? "";
    const settleAt = [...text].map((_, i) => 260 + i * (620 / text.length) + Math.random() * 180);
    const started = performance.now();
    const render = (now: number) => {
      const elapsed = now - started;
      let done = true;
      element.textContent = [...text]
        .map((char, i) => {
          if (char === " " || elapsed >= settleAt[i]) return char;
          done = false;
          return glyphs[Math.floor(Math.random() * glyphs.length)];
        })
        .join("");
      if (!done) requestAnimationFrame(render);
    };
    requestAnimationFrame(render);
  });
}

export function initMagnetic(signal: AbortSignal) {
  if (prefersReducedMotion() || !hasFinePointer()) return;
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((element) => {
    element.addEventListener(
      "pointermove",
      (event) => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        element.style.setProperty("--mag-x", `${((x - 0.5) * 10).toFixed(2)}px`);
        element.style.setProperty("--mag-y", `${((y - 0.5) * 8).toFixed(2)}px`);
        element.style.setProperty("--shine-x", `${(x * 100).toFixed(1)}%`);
        element.style.setProperty("--shine-y", `${(y * 100).toFixed(1)}%`);
      },
      { signal }
    );
    element.addEventListener(
      "pointerleave",
      () => {
        element.style.setProperty("--mag-x", "0px");
        element.style.setProperty("--mag-y", "0px");
        element.style.setProperty("--shine-y", "-200%");
      },
      { signal }
    );
  });
}

export function initReveal(signal: AbortSignal) {
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;
  const targets = [
    ...document.querySelectorAll<HTMLElement>("[data-reveal]"),
    ...document.querySelectorAll<HTMLElement>("[data-reveal-group] > *")
  ].filter((element) => !inViewport(element));
  if (targets.length === 0) return;

  const settle = (element: HTMLElement, delay: number) => {
    window.setTimeout(() => {
      element.removeAttribute("data-reveal-state");
      element.style.removeProperty("--reveal-delay");
    }, delay + 1300);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const entering = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target as HTMLElement);
      entering
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
        .forEach((element, i) => {
          const delay = Math.min(i, 6) * 85;
          element.style.setProperty("--reveal-delay", `${delay}ms`);
          element.setAttribute("data-reveal-state", "shown");
          observer.unobserve(element);
          settle(element, delay);
        });
    },
    { rootMargin: "0px 0px -6% 0px" }
  );

  targets.forEach((element) => {
    element.setAttribute("data-reveal-state", "pending");
    observer.observe(element);
  });

  signal.addEventListener("abort", () => {
    observer.disconnect();
    targets.forEach((element) => element.removeAttribute("data-reveal-state"));
  });
}

export function initCountUp(signal: AbortSignal) {
  if (prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>("[data-count]").forEach((element) => {
    const match = (element.textContent ?? "").match(/^(\D*)(\d+)(.*)$/);
    if (!match) return;
    const [, prefix, digits, suffix] = match;
    const target = Number(digits);
    if (inViewport(element)) return;
    element.textContent = `${prefix}0${suffix}`;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const started = performance.now();
        const render = (now: number) => {
          const progress = Math.min(1, (now - started) / 1500);
          element.textContent = `${prefix}${Math.round(target * easeOutExpo(progress))}${suffix}`;
          if (progress < 1) requestAnimationFrame(render);
        };
        window.setTimeout(() => requestAnimationFrame(render), 250);
      },
      { threshold: 0.6 }
    );
    observer.observe(element);
    signal.addEventListener("abort", () => observer.disconnect());
  });
}

export function initTileGlow(signal: AbortSignal) {
  if (!hasFinePointer()) return;
  const tilt = !prefersReducedMotion();
  document.querySelectorAll<HTMLElement>("[data-glow-grid]").forEach((grid) => {
    const tiles = [...grid.querySelectorAll<HTMLElement>(":scope > *")];
    let frame = 0;
    let lastEvent: PointerEvent | null = null;

    const paint = () => {
      frame = 0;
      if (!lastEvent) return;
      const { clientX, clientY } = lastEvent;
      const visibleTiles = tiles.filter((tile) => !tile.hidden);
      const rects = visibleTiles.map((tile) => tile.getBoundingClientRect());
      visibleTiles.forEach((tile, i) => {
        const rect = rects[i];
        tile.style.setProperty("--gx", `${(clientX - rect.left).toFixed(0)}px`);
        tile.style.setProperty("--gy", `${(clientY - rect.top).toFixed(0)}px`);
        if (tilt && tile.hasAttribute("data-tilt")) {
          const inside = clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
          tile.style.setProperty("--tx", inside ? ((clientX - rect.left) / rect.width - 0.5).toFixed(3) : "0");
          tile.style.setProperty("--ty", inside ? ((clientY - rect.top) / rect.height - 0.5).toFixed(3) : "0");
        }
      });
    };

    grid.addEventListener(
      "pointermove",
      (event) => {
        lastEvent = event;
        grid.setAttribute("data-glow", "");
        if (!frame) frame = requestAnimationFrame(paint);
      },
      { signal }
    );
    grid.addEventListener(
      "pointerleave",
      () => {
        grid.removeAttribute("data-glow");
        tiles.forEach((tile) => {
          tile.style.setProperty("--tx", "0");
          tile.style.setProperty("--ty", "0");
        });
      },
      { signal }
    );
  });
}
