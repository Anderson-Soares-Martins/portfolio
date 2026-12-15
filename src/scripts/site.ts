import { initDust } from "./dust";
import { circularReveal, initCountUp, initMagnetic, initReveal, initScramble, initTileGlow, prefersReducedMotion, withViewTransition } from "./motion";

type Theme = "light" | "dark";

const THEME_KEY = "theme";

function currentTheme(): Theme {
  const attribute = document.documentElement.getAttribute("data-theme");
  if (attribute === "light" || attribute === "dark") return attribute;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function initTheme() {
  const button = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
  button?.addEventListener("click", (event) => {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    const rect = button.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    withViewTransition(
      () => {
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch {}
      },
      (transition) => circularReveal(transition, x, y),
      "data-theme-switching"
    );
  });
}

function initMenu(signal: AbortSignal) {
  const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const panel = document.querySelector<HTMLElement>("[data-menu-panel]");
  if (!toggle || !panel) return;

  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const setOpen = (open: boolean) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) ?? "");
    panel.hidden = !open;
  };

  toggle.addEventListener("click", () => setOpen(!isOpen()));
  panel.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));

  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    },
    { signal }
  );
}

function spy(sections: HTMLElement[], links: Map<string, HTMLElement>, signal: AbortSignal) {
  if (sections.length === 0 || links.size === 0) return;
  const visible = new Set<string>();

  const update = () => {
    const active = sections.find((section) => visible.has(section.id))?.id ?? null;
    links.forEach((link, id) => {
      if (id === active) {
        link.setAttribute("data-active", "");
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("data-active");
        link.removeAttribute("aria-current");
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      });
      update();
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
  signal.addEventListener("abort", () => observer.disconnect());
}

function initScrollSpy(signal: AbortSignal) {
  const navLinks = new Map<string, HTMLElement>();
  document.querySelectorAll<HTMLElement>("[data-nav-link]").forEach((link) => {
    if (link.getAttribute("href")?.startsWith("#")) navLinks.set(link.dataset.navLink!, link);
  });
  const navSections = [...navLinks.keys()]
    .map((id) => document.getElementById(id))
    .filter((section): section is HTMLElement => section !== null);
  spy(navSections, navLinks, signal);

  const tocLinks = new Map<string, HTMLElement>();
  document.querySelectorAll<HTMLElement>("[data-toc-link]").forEach((link) => tocLinks.set(link.dataset.tocLink!, link));
  spy([...document.querySelectorAll<HTMLElement>("[data-toc-section]")], tocLinks, signal);
}

function initLightbox() {
  const dialog = document.querySelector<HTMLDialogElement>("[data-lightbox]");
  if (!dialog) return;
  const image = dialog.querySelector<HTMLImageElement>("[data-lightbox-img]")!;
  const caption = dialog.querySelector<HTMLElement>("[data-lightbox-caption]")!;
  const close = dialog.querySelector<HTMLButtonElement>("[data-lightbox-close]")!;
  let opener: HTMLElement | null = null;

  document.querySelectorAll<HTMLAnchorElement>("[data-lightbox-trigger]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      opener = trigger;
      image.src = trigger.href;
      image.alt = trigger.dataset.alt ?? "";
      caption.textContent = trigger.dataset.caption ?? "";
      dialog.showModal();
      close.focus();
    });
  });

  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    opener?.focus();
    opener = null;
  });
}

function initQueueDemo(root: HTMLElement) {
  const timeline = JSON.parse(root.dataset.timeline ?? "[]") as string[][];
  const states = JSON.parse(root.dataset.states ?? "{}") as Record<string, string>;
  const steps = [...root.querySelectorAll<HTMLElement>("[data-step]")];
  const rows = [...root.querySelectorAll<HTMLElement>("[data-row]")];
  const counter = root.querySelector<HTMLElement>("[data-queue-counter]")!;
  const live = root.querySelector<HTMLElement>("[data-queue-live]")!;
  const previous = root.querySelector<HTMLButtonElement>("[data-queue-prev]")!;
  const next = root.querySelector<HTMLButtonElement>("[data-queue-next]")!;
  const total = timeline.length;
  let index = 0;

  const render = (announce: boolean) => {
    steps.forEach((step, i) => {
      if (i === index) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });
    timeline[index].forEach((state, i) => {
      const row = rows[i];
      if (!row) return;
      row.dataset.state = state;
      const chip = row.querySelector<HTMLElement>("[data-chip]");
      if (chip) {
        chip.dataset.chip = state;
        chip.textContent = states[state] ?? "";
      }
    });
    counter.textContent = `${root.dataset.stepLabel} ${index + 1} ${root.dataset.of} ${total}`;
    previous.disabled = index === 0;
    next.textContent = (index === total - 1 ? root.dataset.restart : root.dataset.next) ?? "";
    if (announce) live.textContent = `${counter.textContent}. ${steps[index]?.textContent ?? ""}`;
  };

  next.addEventListener("click", () => {
    index = index === total - 1 ? 0 : index + 1;
    render(true);
  });

  previous.addEventListener("click", () => {
    index = Math.max(0, index - 1);
    render(true);
    if (index === 0) next.focus();
  });

  render(false);
}

interface OfflineCopy {
  online: string;
  offline: string;
  goOffline: string;
  goOnline: string;
  item: string;
  pending: string;
  synced: string;
  savedOffline: string;
  savedOnline: string;
  reconnected: string;
}

function initOfflineDemo(root: HTMLElement) {
  const copy = JSON.parse(root.dataset.copy ?? "{}") as OfflineCopy;
  const toggle = root.querySelector<HTMLButtonElement>("[data-offline-toggle]")!;
  const record = root.querySelector<HTMLButtonElement>("[data-offline-record]")!;
  const dot = root.querySelector<HTMLElement>("[data-conn-dot]")!;
  const label = root.querySelector<HTMLElement>("[data-conn-label]")!;
  const deviceList = root.querySelector<HTMLElement>("[data-device-list]")!;
  const serverList = root.querySelector<HTMLElement>("[data-server-list]")!;
  const live = root.querySelector<HTMLElement>("[data-offline-live]")!;
  let online = true;
  let count = deviceList.children.length;
  let pending: HTMLElement[] = [];

  const addToServer = (name: string) => {
    const item = document.createElement("li");
    item.textContent = name;
    serverList.append(item);
  };

  const markSynced = (state: HTMLElement) => {
    state.dataset.synced = "true";
    state.textContent = copy.synced;
  };

  toggle.addEventListener("click", () => {
    online = !online;
    dot.dataset.online = String(online);
    label.textContent = online ? copy.online : copy.offline;
    toggle.textContent = online ? copy.goOffline : copy.goOnline;

    if (online && pending.length > 0) {
      pending.forEach((state) => {
        markSynced(state);
        addToServer(state.dataset.name ?? "");
      });
      pending = [];
      live.textContent = copy.reconnected;
    } else {
      live.textContent = label.textContent;
    }
  });

  record.addEventListener("click", () => {
    count += 1;
    const name = `${copy.item} ${count}`;
    const item = document.createElement("li");
    item.className = "flex flex-wrap justify-between gap-x-3";
    const title = document.createElement("span");
    title.textContent = name;
    const state = document.createElement("span");
    state.className = "item-state";
    state.dataset.name = name;
    item.append(title, state);
    deviceList.append(item);

    if (online) {
      markSynced(state);
      addToServer(name);
      live.textContent = `${name} ${copy.savedOnline}`;
    } else {
      state.dataset.synced = "false";
      state.textContent = copy.pending;
      pending.push(state);
      live.textContent = `${name} ${copy.savedOffline}`;
    }
  });
}

function initContactForm() {
  const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
  if (!form) return;
  const status = form.querySelector<HTMLElement>("[data-form-status]")!;
  const submit = form.querySelector<HTMLButtonElement>("button[type='submit']")!;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    submit.disabled = true;
    status.dataset.state = "sending";
    status.textContent = form.dataset.sending ?? "";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      status.dataset.state = "success";
      status.textContent = form.dataset.success ?? "";
      form.reset();
    } catch {
      status.dataset.state = "error";
      status.textContent = form.dataset.error ?? "";
    } finally {
      submit.disabled = false;
    }
  });
}

function initHeroLight(signal: AbortSignal) {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero || prefersReducedMotion() || !matchMedia("(pointer: fine)").matches) return;
  let frame = 0;
  hero.addEventListener(
    "pointermove",
    (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        hero.style.setProperty("--px", ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3));
        hero.style.setProperty("--py", ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3));
      });
    },
    { signal }
  );
  hero.addEventListener(
    "pointerleave",
    () => {
      hero.style.setProperty("--px", "0");
      hero.style.setProperty("--py", "0");
    },
    { signal }
  );
}

function initProjectFilters(signal: AbortSignal) {
  const group = document.querySelector<HTMLElement>("[data-project-filters]");
  const grid = document.querySelector<HTMLElement>("[data-project-grid]");
  const status = document.querySelector<HTMLElement>("[data-filter-status]");
  if (!group || !grid || !status) return;
  const buttons = [...group.querySelectorAll<HTMLButtonElement>("[data-filter]")];
  const tiles = [...grid.querySelectorAll<HTMLElement>(":scope > li")];
  const template = status.dataset.template ?? "# / #";

  const apply = (filter: string) => {
    let shown = 0;
    tiles.forEach((tile) => {
      const match = filter === "all" || (tile.dataset.tags ?? "").split(" ").includes(filter);
      tile.hidden = !match;
      if (match) shown += 1;
    });
    grid.toggleAttribute("data-filtered", filter !== "all");
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.filter === filter)));
    let index = 0;
    status.textContent = template.replace(/#/g, () => String(index++ === 0 ? shown : tiles.length));
  };

  const named = (on: boolean) =>
    tiles.forEach((tile, i) => {
      tile.style.viewTransitionName = on ? `project-tile-${i}` : "";
      if (on) tile.style.setProperty("view-transition-class", "project-tile");
      else tile.style.removeProperty("view-transition-class");
    });

  let generation = 0;

  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-pressed") === "true") return;
      const filter = button.dataset.filter ?? "all";
      const current = ++generation;
      named(true);
      withViewTransition(
        () => apply(filter),
        (transition) =>
          transition.finished.finally(() => {
            if (current === generation) named(false);
          }),
        "data-filtering"
      );
      if (!document.startViewTransition || prefersReducedMotion()) named(false);
    })
  );

  document.addEventListener(
    "click",
    (event) => {
      if (event.target !== document.documentElement || !document.documentElement.hasAttribute("data-filtering")) return;
      const hit = buttons.find((button) => {
        const rect = button.getBoundingClientRect();
        return event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
      });
      hit?.click();
    },
    { signal }
  );
}

function initDuck(root: HTMLElement) {
  const lines = JSON.parse(root.dataset.lines ?? "[]") as string[];
  const button = root.querySelector<HTMLButtonElement>("[data-duck-poke]");
  const balloon = root.querySelector<HTMLElement>("[data-duck-balloon]");
  const live = root.querySelector<HTMLElement>("[data-duck-live]");
  const stage = root.querySelector<HTMLElement>(".duck-stage");
  const walker = root.querySelector<HTMLElement>("[data-duck-walker]");
  if (!button || !balloon || !live || !stage || !walker || lines.length === 0) return;

  const placeBalloon = () => {
    root.removeAttribute("data-side");
    const stageRect = stage.getBoundingClientRect();
    const walkerRect = walker.getBoundingClientRect();
    const center = walkerRect.left + walkerRect.width / 2 - stageRect.left;
    const half = balloon.offsetWidth / 2;
    if (center - half < 0) root.setAttribute("data-side", "start");
    else if (center + half > stageRect.width) root.setAttribute("data-side", "end");
  };
  button.disabled = false;
  let index = 0;
  let timer = 0;

  button.addEventListener("click", () => {
    const line = lines[index % lines.length];
    index += 1;
    balloon.textContent = line;
    root.setAttribute("data-talking", "");
    balloon.hidden = false;
    placeBalloon();
    live.textContent = line;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      balloon.hidden = true;
      root.removeAttribute("data-talking");
    }, 3200);
  });
}

interface PipelineCopy {
  start: string;
  pause: string;
  dbDown: string;
  dbUp: string;
  dbOnline: string;
  dbOffline: string;
  announceDown: string;
  announceUp: string;
  announceDrained: string;
}

function initPipeline(root: HTMLElement, signal: AbortSignal) {
  const copy = JSON.parse(root.dataset.copy ?? "{}") as PipelineCopy;
  const format = new Intl.NumberFormat(root.dataset.locale ?? "pt-BR");
  const run = root.querySelector<HTMLButtonElement>("[data-pipe-run]")!;
  const db = root.querySelector<HTMLButtonElement>("[data-pipe-db]")!;
  const history = root.querySelector<HTMLElement>(".pipe-history")!;
  const dbLabel = root.querySelector<HTMLElement>("[data-pipe-db-label]")!;
  const live = root.querySelector<HTMLElement>("[data-pipe-live]")!;
  const out = {
    incoming: root.querySelector<HTMLElement>("[data-pipe-in]")!,
    map: root.querySelector<HTMLElement>("[data-pipe-map]")!,
    written: root.querySelector<HTMLElement>("[data-pipe-written]")!,
    queued: root.querySelector<HTMLElement>("[data-pipe-queued]")!
  };
  const state = { running: false, dbUp: true, incoming: 0, map: 0, written: 0, queued: 0 };
  const perTick = 40;
  let timer = 0;

  const render = () => {
    out.incoming.textContent = format.format(state.incoming);
    out.map.textContent = format.format(state.map);
    out.written.textContent = format.format(state.written);
    out.queued.textContent = format.format(state.queued);
    run.textContent = state.running ? copy.pause : copy.start;
    db.textContent = state.dbUp ? copy.dbDown : copy.dbUp;
    db.setAttribute("aria-pressed", String(!state.dbUp));
    history.dataset.dbState = state.dbUp ? "up" : "down";
    dbLabel.textContent = state.dbUp ? copy.dbOnline : copy.dbOffline;
  };

  const tick = () => {
    if (state.running) {
      state.incoming += perTick;
      state.map += perTick;
      state.queued += perTick;
    }
    if (state.dbUp && state.queued > 0) {
      const hadBacklog = state.queued > perTick;
      const drained = Math.min(state.queued, perTick * 4);
      state.queued -= drained;
      state.written += drained;
      if (hadBacklog && state.queued === 0) live.textContent = copy.announceDrained;
    }
    render();
    schedule();
  };

  const schedule = () => {
    window.clearTimeout(timer);
    if (state.running || (state.dbUp && state.queued > 0)) timer = window.setTimeout(tick, 600);
  };

  run.addEventListener("click", () => {
    state.running = !state.running;
    render();
    schedule();
  });

  db.addEventListener("click", () => {
    state.dbUp = !state.dbUp;
    if (!state.running) state.running = true;
    live.textContent = state.dbUp ? copy.announceUp : copy.announceDown;
    render();
    schedule();
  });

  signal.addEventListener("abort", () => window.clearTimeout(timer));
  render();
}

function initExperiments(root: HTMLElement) {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>("[data-exp-tab]")];
  const panels = [...root.querySelectorAll<HTMLElement>("[data-exp-panel]")];
  if (tabs.length === 0 || tabs.length !== panels.length) return;

  panels.forEach((panel, i) => {
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tabs[i].id);
    panel.tabIndex = 0;
  });

  const select = (index: number, focus: boolean) => {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    const panel = panels[index];
    panel.setAttribute("data-entering", "");
    requestAnimationFrame(() => requestAnimationFrame(() => panel.removeAttribute("data-entering")));
    if (focus) tabs[index].focus();
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(i, false));
    tab.addEventListener("keydown", (event) => {
      const keys: Record<string, number> = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i - 1 + tabs.length) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      };
      if (event.key in keys) {
        event.preventDefault();
        select(keys[event.key], true);
      }
    });
  });

  select(0, false);
}

let controller: AbortController | null = null;

document.addEventListener("astro:page-load", () => {
  controller?.abort();
  controller = new AbortController();
  const { signal } = controller;

  initTheme();
  initHeroLight(signal);
  initMenu(signal);
  initScrollSpy(signal);
  initLightbox();
  document.querySelectorAll<HTMLElement>("[data-queue-demo]").forEach(initQueueDemo);
  document.querySelectorAll<HTMLElement>("[data-offline-demo]").forEach(initOfflineDemo);
  initProjectFilters(signal);
  document.querySelectorAll<HTMLElement>("[data-duck-demo]").forEach(initDuck);
  document.querySelectorAll<HTMLElement>("[data-pipeline-demo]").forEach((root) => initPipeline(root, signal));
  document.querySelectorAll<HTMLElement>("[data-experiments]").forEach(initExperiments);
  initContactForm();
  initScramble();
  initMagnetic(signal);
  initTileGlow(signal);
  initReveal(signal);
  initCountUp(signal);
  document.querySelectorAll<HTMLCanvasElement>("[data-dust]").forEach((canvas) => initDust(canvas, signal));
});
