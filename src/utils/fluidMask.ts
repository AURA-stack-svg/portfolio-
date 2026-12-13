import { IS_LOW_POWER } from "./perf";

/**
 * Fluid text mask: text turns dark where the WebGL fluid passes over it.
 *
 * The old version read the GPU pixels for every masked element, looped over
 * every pixel and PNG-encoded the result (toDataURL) on EVERY frame — that
 * alone made the About / Projects / Contact pages stutter on most laptops.
 *
 * Now it:
 *   • only runs while the fluid simulation is awake (recent mouse/touch),
 *   • is throttled (~12 fps desktop / ~7 fps phones),
 *   • skips elements that are off-screen,
 *   • builds the mask at 1/3 resolution (it is a soft blob anyway),
 *   • resets to plain text once the fluid has gone idle.
 */

type MaskState = { canvas: HTMLCanvasElement; last: number; dirty: boolean };
const _state = new Map<HTMLElement, MaskState>();

const PLAIN_BG = "linear-gradient(rgba(255,255,255,0.85),rgba(255,255,255,0.85))";
const MIN_INTERVAL = IS_LOW_POWER ? 140 : 80; // ms between mask updates per element
const DOWNSAMPLE = 3;

export function initFluidText(el: HTMLElement) {
  if (!el) return;
  el.style.backgroundImage = PLAIN_BG;
  el.style.webkitBackgroundClip = "text";
  el.style.backgroundClip = "text";
  (el.style as any).webkitTextFillColor = "transparent";
}

export function applyFluidTextMask(el: HTMLElement) {
  const sim = (window as any).FluidSim;
  if (!el || !sim || !sim.getRegionPixels) return;

  let st = _state.get(el);
  if (!st) {
    st = { canvas: document.createElement("canvas"), last: 0, dirty: false };
    _state.set(el, st);
  }

  const now = performance.now();
  const active = typeof sim.isActive === "function" ? sim.isActive() : true;

  if (!active) {
    // Fluid is asleep — restore the plain text once and stop working.
    if (st.dirty) {
      el.style.backgroundImage = PLAIN_BG;
      el.style.backgroundSize = "";
      st.dirty = false;
    }
    return;
  }
  if (now - st.last < MIN_INTERVAL) return;
  st.last = now;

  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  if (rect.bottom < 0 || rect.top > window.innerHeight) return; // off-screen

  const rw = Math.ceil(rect.width);
  const rh = Math.ceil(rect.height);
  const raw: Uint8Array | null = sim.getRegionPixels(rect.left, rect.top, rw, rh);
  if (!raw) return;

  const CW = Math.max(1, Math.ceil(rw / DOWNSAMPLE));
  const CH = Math.max(1, Math.ceil(rh / DOWNSAMPLE));
  const canvas = st.canvas;
  if (canvas.width !== CW || canvas.height !== CH) {
    canvas.width = CW;
    canvas.height = CH;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const imgData = ctx.createImageData(CW, CH);
  const data = imgData.data;
  const THRESHOLD = 0.06;
  const EDGE = 0.025;
  let any = false;

  for (let cy = 0; cy < CH; cy++) {
    // WebGL rows are bottom-to-top
    const rawRow = rh - 1 - Math.min(rh - 1, cy * DOWNSAMPLE);
    const rowBase = rawRow * rw;
    for (let cx = 0; cx < CW; cx++) {
      const rawCol = Math.min(rw - 1, cx * DOWNSAMPLE);
      const alpha = raw[(rowBase + rawCol) * 4 + 3] / 255;
      const t = Math.max(0, Math.min(1, (alpha - (THRESHOLD - EDGE)) / (EDGE * 2)));
      const smooth = t * t * (3 - 2 * t);
      if (smooth > 0) any = true;
      const v = 255 - smooth * 213; // white → #2a2a2a
      const i = (cy * CW + cx) * 4;
      data[i] = data[i + 1] = data[i + 2] = v;
      data[i + 3] = 217 + smooth * 38;
    }
  }

  if (!any) {
    // Nothing over this element — keep the cheap plain gradient.
    if (st.dirty) {
      el.style.backgroundImage = PLAIN_BG;
      el.style.backgroundSize = "";
      st.dirty = false;
    }
    return;
  }

  ctx.putImageData(imgData, 0, 0);
  el.style.backgroundImage = `url(${canvas.toDataURL()})`;
  el.style.backgroundSize = "100% 100%";
  st.dirty = true;
}
