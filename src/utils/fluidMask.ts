// Map to cache offscreen canvases for each element
const _maskCanvases = new Map<HTMLElement, HTMLCanvasElement>();

export function initFluidText(el: HTMLElement) {
  if (!el) return;
  el.style.backgroundImage = 'linear-gradient(rgba(255,255,255,0.85),rgba(255,255,255,0.85))';
  el.style.webkitBackgroundClip = 'text';
  el.style.backgroundClip = 'text';
  el.style.webkitTextFillColor = 'transparent';
}

export function applyFluidTextMask(el: HTMLElement) {
  if (!el || !(window as any).FluidSim || !(window as any).FluidSim.getRegionPixels) return;
  
  // Skip on Safari or touch devices to save performance if needed, 
  // but let's try to run it everywhere first.
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const rw = Math.ceil(rect.width);
  const rh = Math.ceil(rect.height);
  const CW = rw;
  const CH = rh;

  const raw = (window as any).FluidSim.getRegionPixels(rect.left, rect.top, rw, rh);
  if (!raw) return;

  let canvas = _maskCanvases.get(el);
  if (!canvas) {
    canvas = document.createElement('canvas');
    _maskCanvases.set(el, canvas);
  }
  if (canvas.width !== CW || canvas.height !== CH) {
    canvas.width = CW;
    canvas.height = CH;
  }
  
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  
  const imgData = ctx.createImageData(CW, CH);
  const data = imgData.data;

  const THRESHOLD = 0.06;
  const EDGE = 0.025;

  for (let cy = 0; cy < CH; cy++) {
    // WebGL y-flip
    const rawRow = rh - 1 - Math.round((cy / CH) * (rh - 1));
    for (let cx = 0; cx < CW; cx++) {
      const rawCol = Math.round((cx / CW) * (rw - 1));
      const rawIdx = (rawRow * rw + rawCol) * 4;
      const alpha = raw[rawIdx + 3] / 255;

      // Smoothstep
      const t = Math.max(0, Math.min(1, (alpha - (THRESHOLD - EDGE)) / (EDGE * 2)));
      const smooth = t * t * (3 - 2 * t);

      const dstIdx = (cy * CW + cx) * 4;
      // When fluid is present (smooth=1), text becomes black (42,42,42) and opaque.
      // When no fluid (smooth=0), text is white (255,255,255).
      data[dstIdx] = Math.round(255 - smooth * (255 - 42));
      data[dstIdx + 1] = Math.round(255 - smooth * (255 - 42));
      data[dstIdx + 2] = Math.round(255 - smooth * (255 - 42));
      // Base opacity 217 (approx 0.85) up to 255 (solid)
      data[dstIdx + 3] = Math.round(217 + smooth * (255 - 217));
    }
  }

  ctx.putImageData(imgData, 0, 0);
  el.style.backgroundImage = `url(${canvas.toDataURL()})`;
  el.style.backgroundSize = '100% 100%';
}
