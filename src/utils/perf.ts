/**
 * Device / performance helpers shared by every animated component.
 *
 * IS_TOUCH     – phones & tablets (no hover, coarse pointer). Mouse-only
 *                effects (custom cursor, parallax) are turned off and touch
 *                input drives the fluid effects instead.
 * IS_LOW_POWER – touch devices, weak CPUs/low memory, or users who asked for
 *                reduced motion. Heavy canvas loops run slower / lighter.
 */

const mq = (q: string) =>
  typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia(q).matches
    : false;

export const IS_TOUCH: boolean =
  mq("(hover: none)") || mq("(pointer: coarse)") ||
  (typeof window !== "undefined" && window.innerWidth < 768 && "ontouchstart" in window);

export const PREFERS_REDUCED_MOTION: boolean = mq("(prefers-reduced-motion: reduce)");

const nav: any = typeof navigator !== "undefined" ? navigator : {};
const LOW_CPU = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4;
const LOW_MEM = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;

export const IS_LOW_POWER: boolean = IS_TOUCH || LOW_CPU || LOW_MEM || PREFERS_REDUCED_MOTION;

/**
 * Listen for pointer movement from a mouse *or* a finger.
 * Calls `cb(x, y, isStart)`; isStart is true on touchstart so callers can
 * reset their "previous position" and avoid a huge jump velocity.
 * Returns a cleanup function.
 */
export function onPointerMove(cb: (x: number, y: number, isStart: boolean) => void): () => void {
  const onMouse = (e: MouseEvent) => {
    // Mobile browsers emit a synthetic mousemove after a tap – ignore it.
    if ((e as any).sourceCapabilities?.firesTouchEvents) return;
    cb(e.clientX, e.clientY, false);
  };
  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    if (t) cb(t.clientX, t.clientY, true);
  };
  const onTouchMove = (e: TouchEvent) => {
    const t = e.touches[0];
    if (t) cb(t.clientX, t.clientY, false);
  };
  window.addEventListener("mousemove", onMouse, { passive: true });
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchmove", onTouchMove, { passive: true });
  return () => {
    window.removeEventListener("mousemove", onMouse);
    window.removeEventListener("touchstart", onTouchStart);
    window.removeEventListener("touchmove", onTouchMove);
  };
}

/**
 * Animated film-grain for a <canvas>. Instead of generating 480k random
 * pixels every other frame (very slow on non-Apple laptops), we build ONE
 * noise tile up-front and blit it at a random offset each tick – visually
 * identical, ~100x cheaper. Pauses while the tab is hidden.
 */
export function startGrain(canvas: HTMLCanvasElement, w = 800, h = 600): () => void {
  const fps = IS_LOW_POWER ? 12 : 24;
  const scale = IS_LOW_POWER ? 0.5 : 1;
  const W = Math.round(w * scale);
  const H = Math.round(h * scale);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  // Noise tile twice the size of the canvas so any offset still covers it.
  const tile = document.createElement("canvas");
  tile.width = W * 2;
  tile.height = H * 2;
  const tctx = tile.getContext("2d")!;
  const img = tctx.createImageData(tile.width, tile.height);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = (Math.random() * 255) | 0;
    d[i] = d[i + 1] = d[i + 2] = v;
    d[i + 3] = 255;
  }
  tctx.putImageData(img, 0, 0);

  let raf = 0;
  let last = 0;
  const frameMs = 1000 / fps;
  const draw = (now: number) => {
    raf = requestAnimationFrame(draw);
    if (now - last < frameMs || document.hidden) return;
    last = now;
    ctx.drawImage(tile, -((Math.random() * W) | 0), -((Math.random() * H) | 0));
  };
  raf = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(raf);
}
