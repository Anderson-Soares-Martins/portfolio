const VIEW_W = 1600;
const VIEW_H = 800;
const SAMPLES = 160;
const REACH = 150;
const REPEL = 5200;
const SPRING = 9;
const DAMPING = 4.2;
const LINK_REACH = 200;
const LINK_GAP = 92;
const QUIET = 0.22;
const FEATHER = 56;

interface Arc {
  points: Float32Array;
  envelope: (t: number) => number;
}

interface Mote {
  stream: boolean;
  arc: number;
  t: number;
  speed: number;
  offset: number;
  wobble: number;
  phase: number;
  twinkle: number;
  size: number;
  alpha: number;
  warm: boolean;
  x: number;
  y: number;
  rise: number;
  dx: number;
  dy: number;
  vx: number;
  vy: number;
  sx: number;
  sy: number;
  glow: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
}

interface Ring {
  x: number;
  y: number;
  age: number;
}

interface Zone {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const smooth = (edge0: number, edge1: number, value: number) => {
  const x = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
  return x * x * (3 - 2 * x);
};

const gaussian = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

const envelopes: Record<string, (t: number) => number> = {
  a: (t) => smooth(0.04, 0.38, t) * (1 - 0.6 * smooth(0.86, 1, t)),
  b: (t) => smooth(0.22, 0.72, t) * (1 - 0.4 * smooth(0.93, 1, t))
};

function sampleArc(path: SVGPathElement): Float32Array {
  const length = path.getTotalLength();
  const points = new Float32Array((SAMPLES + 1) * 2);
  for (let i = 0; i <= SAMPLES; i += 1) {
    const point = path.getPointAtLength((i / SAMPLES) * length);
    points[i * 2] = point.x;
    points[i * 2 + 1] = point.y;
  }
  return points;
}

function makeSprite(core: string, mid: string, edge: string): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = 64;
  sprite.height = 64;
  const context = sprite.getContext("2d")!;
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, core);
  gradient.addColorStop(0.26, mid);
  gradient.addColorStop(0.58, edge);
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);
  return sprite;
}

export function initDust(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const host = canvas.closest<HTMLElement>("[data-dust-host]");
  const context = canvas.getContext("2d");
  if (!host || !context) return;

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const interactive = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const arcs: Arc[] = [...host.querySelectorAll<SVGPathElement>("[data-dust-path]")].map((path) => ({
    points: sampleArc(path),
    envelope: envelopes[path.dataset.dustPath ?? "a"] ?? envelopes.a
  }));
  const quietTargets = [...host.querySelectorAll<HTMLElement>("[data-dust-quiet]")];

  const warmSprite = makeSprite("rgba(255, 236, 210, 1)", "rgba(246, 190, 132, 0.62)", "rgba(214, 140, 86, 0.14)");
  const deepSprite = makeSprite("rgba(248, 196, 144, 1)", "rgba(214, 138, 82, 0.5)", "rgba(176, 98, 56, 0.1)");

  let width = 0;
  let height = 0;
  let scale = 1;
  let originX = 0;
  let originY = 0;
  let zones: Zone[] = [];
  let motes: Mote[] = [];
  const sparks: Spark[] = [];
  const rings: Ring[] = [];
  const pointer = { x: 0, y: 0, active: false, influence: 0 };
  let frame = 0;
  let last = 0;
  let clock = 0;
  let visible = true;

  const toScreen = (arc: Arc, t: number, offset: number) => {
    const f = Math.min(SAMPLES - 1, Math.max(0, t * SAMPLES));
    const i = Math.floor(f);
    const k = f - i;
    const p = arc.points;
    const x0 = p[i * 2];
    const y0 = p[i * 2 + 1];
    const x1 = p[i * 2 + 2];
    const y1 = p[i * 2 + 3];
    const tx = x1 - x0;
    const ty = y1 - y0;
    const len = Math.hypot(tx, ty) || 1;
    const x = x0 + tx * k - (ty / len) * offset;
    const y = y0 + ty * k + (tx / len) * offset;
    return [originX + x * scale, originY + y * scale];
  };

  const quietFactor = (x: number, y: number) => {
    let factor = 1;
    for (const zone of zones) {
      const outX = Math.max(zone.left - x, 0, x - zone.right);
      const outY = Math.max(zone.top - y, 0, y - zone.bottom);
      const distance = Math.hypot(outX, outY);
      factor = Math.min(factor, QUIET + (1 - QUIET) * Math.min(1, distance / FEATHER));
    }
    return factor;
  };

  const createStream = (arcIndex: number, spread: boolean): Mote => {
    const halo = Math.random() < 0.28;
    return {
      stream: true,
      arc: arcIndex,
      t: spread ? Math.random() : 0,
      speed: 0.012 + Math.random() * 0.03,
      offset: gaussian() * (halo ? 64 : 18),
      wobble: 3 + Math.random() * 9,
      phase: Math.random() * Math.PI * 2,
      twinkle: 0.6 + Math.random() * 2.2,
      size: halo ? 1 + Math.random() * 1.5 : 1.3 + Math.random() * 2.6,
      alpha: halo ? 0.45 + Math.random() * 0.35 : 0.7 + Math.random() * 0.3,
      warm: Math.random() < 0.55,
      x: 0,
      y: 0,
      rise: 0,
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
      sx: 0,
      sy: 0,
      glow: 0
    };
  };

  const createDrift = (bokeh: boolean): Mote => ({
    stream: false,
    arc: 0,
    t: 0,
    speed: 0,
    offset: 0,
    wobble: 6 + Math.random() * 16,
    phase: Math.random() * Math.PI * 2,
    twinkle: 0.4 + Math.random() * 1.4,
    size: bokeh ? 5 + Math.random() * 6 : 0.8 + Math.random() * 1.6,
    alpha: bokeh ? 0.08 + Math.random() * 0.1 : 0.22 + Math.random() * 0.33,
    warm: Math.random() < 0.5,
    x: width * (0.3 + Math.random() * 0.7),
    y: Math.random() * height,
    rise: bokeh ? 3 + Math.random() * 5 : 5 + Math.random() * 12,
    dx: 0,
    dy: 0,
    vx: 0,
    vy: 0,
    sx: 0,
    sy: 0,
    glow: 0
  });

  const populate = () => {
    const area = width * height;
    const streams = arcs.length > 0 ? Math.round(Math.min(240, Math.max(70, area / 5000))) : 0;
    const drifts = Math.round(Math.min(90, Math.max(26, area / 19000)));
    const bokeh = width > 640 ? 7 : 3;
    motes = [];
    for (let i = 0; i < streams; i += 1) motes.push(createStream(i % arcs.length, true));
    for (let i = 0; i < drifts; i += 1) motes.push(createDrift(false));
    for (let i = 0; i < bokeh; i += 1) motes.push(createDrift(true));
  };

  const measure = () => {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    scale = Math.max(width / VIEW_W, height / VIEW_H);
    originX = (width - VIEW_W * scale) / 2;
    originY = (height - VIEW_H * scale) / 2;
    zones = quietTargets
      .filter((target) => target.offsetParent !== null && getComputedStyle(target).getPropertyValue("--dust-quiet").trim() !== "off")
      .map((target) => {
        const box = target.getBoundingClientRect();
        return { left: box.left - rect.left, top: box.top - rect.top, right: box.right - rect.left, bottom: box.bottom - rect.top };
      });
    populate();
  };

  const step = (dt: number) => {
    clock += dt;
    pointer.influence += ((pointer.active ? 1 : 0) - pointer.influence) * Math.min(1, dt * 5);
    const damp = Math.exp(-DAMPING * dt);

    for (const mote of motes) {
      if (mote.stream) {
        mote.t += mote.speed * dt;
        if (mote.t > 1) {
          Object.assign(mote, createStream(mote.arc, false));
        }
        const [bx, by] = toScreen(arcs[mote.arc], mote.t, mote.offset + Math.sin(clock * 0.9 + mote.phase) * mote.wobble);
        mote.x = bx;
        mote.y = by;
      } else {
        mote.y -= mote.rise * dt;
        mote.x += Math.sin(clock * 0.35 + mote.phase) * mote.wobble * dt * 0.6;
        if (mote.y < -20) {
          mote.y = height + 20;
          mote.x = width * (0.3 + Math.random() * 0.7);
        }
      }

      if (pointer.influence > 0.01) {
        const rx = mote.x + mote.dx - pointer.x;
        const ry = mote.y + mote.dy - pointer.y;
        const distance = Math.hypot(rx, ry) || 1;
        if (distance < REACH) {
          const f = 1 - distance / REACH;
          const push = f * f * REPEL * pointer.influence * dt;
          mote.vx += (rx / distance) * push;
          mote.vy += (ry / distance) * push;
        }
        mote.glow = Math.max(0, 1 - distance / (REACH * 1.5)) * pointer.influence;
      } else {
        mote.glow = 0;
      }

      mote.vx += -mote.dx * SPRING * dt;
      mote.vy += -mote.dy * SPRING * dt;
      mote.vx *= damp;
      mote.vy *= damp;
      mote.dx += mote.vx * dt;
      mote.dy += mote.vy * dt;
      mote.sx = mote.x + mote.dx;
      mote.sy = mote.y + mote.dy;
    }

    const sparkDamp = Math.exp(-2.6 * dt);
    for (let i = sparks.length - 1; i >= 0; i -= 1) {
      const spark = sparks[i];
      spark.life -= dt;
      if (spark.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      spark.vx *= sparkDamp;
      spark.vy = spark.vy * sparkDamp - 26 * dt;
      spark.x += spark.vx * dt;
      spark.y += spark.vy * dt;
    }

    for (let i = rings.length - 1; i >= 0; i -= 1) {
      rings[i].age += dt;
      if (rings[i].age > 1) rings.splice(i, 1);
    }
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = "lighter";

    if (pointer.influence > 0.01) {
      const strength = 0.11 * pointer.influence * (0.5 + 0.5 * quietFactor(pointer.x, pointer.y));
      const halo = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 240);
      halo.addColorStop(0, `rgba(232, 160, 102, ${strength.toFixed(3)})`);
      halo.addColorStop(1, "rgba(232, 160, 102, 0)");
      context.fillStyle = halo;
      context.fillRect(pointer.x - 240, pointer.y - 240, 480, 480);
    }

    if (pointer.influence > 0.05) {
      const near = motes.filter((mote) => mote.glow > 0 && Math.hypot(mote.sx - pointer.x, mote.sy - pointer.y) < LINK_REACH);
      context.lineWidth = 0.8;
      for (let i = 0; i < near.length; i += 1) {
        for (let j = i + 1; j < near.length; j += 1) {
          const a = near[i];
          const b = near[j];
          const gap = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (gap > LINK_GAP) continue;
          const strength = (1 - gap / LINK_GAP) * Math.min(a.glow, b.glow) * 0.7 * quietFactor((a.sx + b.sx) / 2, (a.sy + b.sy) / 2);
          context.strokeStyle = `rgba(240, 180, 124, ${strength.toFixed(3)})`;
          context.beginPath();
          context.moveTo(a.sx, a.sy);
          context.lineTo(b.sx, b.sy);
          context.stroke();
        }
      }
    }

    for (const mote of motes) {
      const envelope = mote.stream ? arcs[mote.arc].envelope(mote.t) : 1;
      const twinkle = 0.62 + 0.38 * Math.sin(clock * mote.twinkle + mote.phase * 3);
      const alpha = Math.min(1, (mote.alpha * envelope * twinkle + mote.glow * 0.8) * quietFactor(mote.sx, mote.sy));
      if (alpha < 0.01) continue;
      const radius = mote.size * (1 + mote.glow * 0.9) * 3.4;
      context.globalAlpha = alpha;
      context.drawImage(mote.warm ? warmSprite : deepSprite, mote.sx - radius, mote.sy - radius, radius * 2, radius * 2);
    }

    for (const spark of sparks) {
      const life = spark.life / spark.max;
      const radius = spark.size * (0.6 + life * 0.6) * 3.2;
      context.globalAlpha = Math.pow(life, 1.4);
      context.drawImage(warmSprite, spark.x - radius, spark.y - radius, radius * 2, radius * 2);
    }

    context.globalAlpha = 1;
    for (const ring of rings) {
      const progress = 1 - Math.pow(1 - ring.age, 3);
      context.strokeStyle = `rgba(240, 180, 124, ${(0.5 * (1 - ring.age)).toFixed(3)})`;
      context.lineWidth = 1.2;
      context.beginPath();
      context.arc(ring.x, ring.y, 8 + progress * 190, 0, Math.PI * 2);
      context.stroke();
    }

    context.globalCompositeOperation = "source-over";
  };

  const tick = (now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    step(dt);
    draw();
    frame = requestAnimationFrame(tick);
  };

  const start = () => {
    if (still || frame || !visible || document.hidden) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const renderStill = () => {
    for (const mote of motes) {
      if (mote.stream) {
        const [x, y] = toScreen(arcs[mote.arc], mote.t, mote.offset);
        mote.sx = x;
        mote.sy = y;
      } else {
        mote.sx = mote.x;
        mote.sy = mote.y;
      }
    }
    draw();
  };

  const burst = (x: number, y: number) => {
    for (const mote of motes) {
      const rx = mote.sx - x;
      const ry = mote.sy - y;
      const distance = Math.hypot(rx, ry) || 1;
      if (distance > 280) continue;
      const f = 1 - distance / 280;
      mote.vx += (rx / distance) * f * f * 900;
      mote.vy += (ry / distance) * f * f * 900;
    }
    const count = 26;
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const speed = 90 + Math.random() * 300;
      const max = 0.7 + Math.random() * 0.8;
      sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: max, max, size: 0.8 + Math.random() * 1.6 });
    }
    if (sparks.length > 160) sparks.splice(0, sparks.length - 160);
    rings.push({ x, y, age: 0 });
  };

  const resizeObserver = new ResizeObserver(() => {
    measure();
    if (still) renderStill();
  });
  resizeObserver.observe(canvas);

  const visibilityObserver = new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
    if (visible) start();
    else stop();
  });
  visibilityObserver.observe(canvas);

  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()), { signal });

  if (!still) {
    if (interactive) {
      host.addEventListener(
        "pointermove",
        (event) => {
          if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
          const rect = canvas.getBoundingClientRect();
          pointer.x = event.clientX - rect.left;
          pointer.y = event.clientY - rect.top;
          pointer.active = true;
        },
        { signal }
      );
      host.addEventListener("pointerleave", () => (pointer.active = false), { signal });
    }

    host.addEventListener(
      "click",
      (event) => {
        const target = event.target as HTMLElement;
        if (target.closest("a, button, input, textarea, select, label, [data-dust-ignore]")) return;
        if (String(window.getSelection() ?? "").length > 0) return;
        const rect = canvas.getBoundingClientRect();
        burst(event.clientX - rect.left, event.clientY - rect.top);
      },
      { signal }
    );
  }

  measure();
  if (still) renderStill();
  else start();
  requestAnimationFrame(() => canvas.setAttribute("data-ready", ""));

  signal.addEventListener("abort", () => {
    stop();
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
  });
}
