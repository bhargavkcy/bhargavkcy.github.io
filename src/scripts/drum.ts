import { GRID, heightField, type Figure } from "./membrane";

const figures: Figure[] = [
  { rings: 6, petals: 12, order: 2, mix: 2.2 },
  { rings: 5, petals: 10, order: 2, mix: 2.4 },
  { rings: 5, petals: 8, order: 2, mix: 1.8 },
  { rings: 4, petals: 8, order: 1, mix: 1.4 },
  { rings: 3, petals: 6, order: 1, mix: 1.2 },
  { rings: 2, petals: 4, order: 1, mix: 0.9 },
  { rings: 3, petals: 5, order: 1, mix: 1.3 },
];

const FRAMES_TO_SETTLE = 110;
const PATTERN_INTERVAL = 2500;

function startDrum(stage: HTMLElement, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const count = innerWidth < 900 ? 6500 : 13000;
  const x = new Float32Array(count);
  const y = new Float32Array(count);
  const vx = new Float32Array(count);
  const vy = new Float32Array(count);
  const level = new Float32Array(count); // resting height; the spread gives lines thickness
  const size = new Float32Array(count);
  const fields = new Map<number, Float32Array>();
  let current = 0;
  let field = fieldFor(0);
  let framesLeft = 0;
  let animation: number | undefined;
  let timer: number | undefined;
  let visible = false;
  let paused = false;
  let pointer: { x: number; y: number } | undefined;
  const toggle = stage.querySelector<HTMLButtonElement>("[data-toggle]");
  if (!toggle) return;

  for (let i = 0; i < count; i++) {
    const r = Math.sqrt(Math.random()) * 0.99;
    const a = Math.random() * Math.PI * 2;
    x[i] = r * Math.cos(a);
    y[i] = r * Math.sin(a);
    level[i] = (Math.random() + Math.random() + Math.random() - 1.5) * 0.09;
    size[i] = 0.8 + Math.random() * 0.9;
  }

  function fieldFor(index: number) {
    let cached = fields.get(index);
    if (!cached) fields.set(index, (cached = heightField(figures[index])));
    return cached;
  }

  function heightAt(px: number, py: number) {
    const gx = Math.min(GRID - 1.001, Math.max(0, ((px + 1) / 2) * (GRID - 1)));
    const gy = Math.min(GRID - 1.001, Math.max(0, ((py + 1) / 2) * (GRID - 1)));
    const cell = (gy | 0) * GRID + (gx | 0);
    const fx = gx % 1;
    const fy = gy % 1;
    const top = field[cell] * (1 - fx) + field[cell + 1] * fx;
    const bottom = field[cell + GRID] * (1 - fx) + field[cell + GRID + 1] * fx;
    return top * (1 - fy) + bottom * fy;
  }

  function step() {
    const h = 0.008;
    for (let i = 0; i < count; i++) {
      if (pointer) {
        const dx = x[i] - pointer.x;
        const dy = y[i] - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 0.19) {
          const push = ((0.19 - distance) * 0.035) / (distance + 0.001);
          vx[i] += dx * push;
          vy[i] += dy * push;
        }
      }
      const height = heightAt(x[i], y[i]) - level[i];
      const dx = (heightAt(x[i] + h, y[i]) - heightAt(x[i] - h, y[i])) / (2 * h);
      const dy = (heightAt(x[i], y[i] + h) - heightAt(x[i], y[i] - h)) / (2 * h);
      // Newton's method towards the still line, slowed so the eye can follow it.
      const pull = (-0.09 * height) / (dx * dx + dy * dy + 0.6);
      const shake = Math.min(1, Math.abs(height)) * 0.012;
      x[i] += Math.max(-0.02, Math.min(0.02, pull * dx)) + vx[i] + (Math.random() - 0.5) * shake;
      y[i] += Math.max(-0.02, Math.min(0.02, pull * dy)) + vy[i] + (Math.random() - 0.5) * shake;
      vx[i] *= 0.88;
      vy[i] *= 0.88;
      const r = Math.hypot(x[i], y[i]);
      if (r > 0.99) {
        x[i] *= 0.99 / r;
        y[i] *= 0.99 / r;
      }
    }
  }

  function draw() {
    const width = canvas.width;
    const scale = (width / canvas.clientWidth) * Math.max(1, canvas.clientWidth / 620);
    ctx.clearRect(0, 0, width, width);
    ctx.fillStyle = "#fdf1e7";
    for (let i = 0; i < count; i++) {
      const grain = size[i] * scale;
      ctx.fillRect(((x[i] + 1) / 2) * width, ((y[i] + 1) / 2) * width, grain, grain);
    }
  }

  function frame() {
    animation = undefined;
    step();
    draw();
    framesLeft--;
    if (pointer || framesLeft > 0) animation = requestAnimationFrame(frame);
  }

  function settle() {
    if (reducedMotion.matches || paused) {
      for (let i = 0; i < FRAMES_TO_SETTLE; i++) step();
      draw();
      return;
    }
    framesLeft = FRAMES_TO_SETTLE;
    if (animation === undefined) animation = requestAnimationFrame(frame);
  }

  function show(index: number) {
    current = index;
    field = fieldFor(index);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const kick = Math.random() * 0.035;
      vx[i] += Math.cos(angle) * kick;
      vy[i] += Math.sin(angle) * kick;
    }
    settle();
  }

  new ResizeObserver(() => {
    const width = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2));
    if (!width || width === canvas.width) return;
    canvas.width = canvas.height = width;
    draw();
  }).observe(canvas);

  function nextPattern() {
    show((current + 1) % figures.length);
  }

  const updatePlayback = () => {
    clearInterval(timer);
    if (animation !== undefined) cancelAnimationFrame(animation);
    animation = undefined;
    pointer = undefined;
    toggle.hidden = reducedMotion.matches;
    toggle.textContent = paused ? "Resume animation" : "Pause animation";
    if (!visible || document.hidden || paused) return;
    settle();
    if (!reducedMotion.matches) timer = window.setInterval(nextPattern, PATTERN_INTERVAL);
  };

  function disturb(event: PointerEvent) {
    if (paused || reducedMotion.matches || !visible) return;
    const box = canvas.getBoundingClientRect();
    pointer = {
      x: (2 * (event.clientX - box.left)) / box.width - 1,
      y: (2 * (event.clientY - box.top)) / box.height - 1,
    };
    settle();
  }
  canvas.addEventListener("pointerenter", disturb);
  canvas.addEventListener("pointermove", disturb);
  function release() {
    pointer = undefined;
    framesLeft = FRAMES_TO_SETTLE;
  }
  canvas.addEventListener("pointerleave", release);
  canvas.addEventListener("pointercancel", release);
  stage.querySelector("[data-strike]")?.addEventListener("click", nextPattern);
  toggle.addEventListener("click", () => {
    paused = !paused;
    updatePlayback();
  });
  reducedMotion.addEventListener("change", () => {
    paused = false;
    updatePlayback();
  });
  document.addEventListener("visibilitychange", updatePlayback);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(canvas);
}

const stage = document.querySelector<HTMLElement>("[data-drum]");
const canvas = stage?.querySelector("canvas");
const ctx = canvas?.getContext("2d");
if (stage && canvas && ctx) startDrum(stage, canvas, ctx);
