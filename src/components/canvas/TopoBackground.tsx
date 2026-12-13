import { useEffect, useRef } from "react";
import { IS_LOW_POWER } from "@/utils/perf";

/**
 * TopoBackground — Animated topographic contour lines
 * Adapted from galekto.com/assets/js/main.js
 * Uses marching-squares on a Gaussian height field with drifting peaks
 * Palette: cyan/UV on void black instead of amber on cream
 */
export const TopoBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);
  const bgTimeRef = useRef(0);
  const lastRef   = useRef<number>(0);
  const hGridRef  = useRef<Float32Array | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    // The contours drift very slowly, so 20–30 fps looks identical to 60 fps
    // while costing half the CPU (this loop was a big source of lag).
    const FRAME_MS = 1000 / (IS_LOW_POWER ? 15 : 30);
    let lastDraw = -Infinity;
    let visible = true;

    const resize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      // Ignore tiny height changes from the mobile URL bar
      if (canvas.width === w && Math.abs(canvas.height - h) < 120) return;
      canvas.width  = w;
      canvas.height = h;
      lastDraw = -Infinity; // redraw right away
    };
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    window.addEventListener("resize", resize);

    // Pause when scrolled out of view
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    if (canvas.parentElement) io.observe(canvas.parentElement);

    // Peak data: [normalX, normalY, sigmaX, sigmaY, amplitude]
    const PEAKS = [
      [0.20, 0.40, 0.22, 0.28, 1.00],
      [0.72, 0.28, 0.26, 0.30, 1.00],
      [0.48, 0.72, 0.24, 0.20, 0.90],
      [0.05, 0.60, 0.18, 0.24, 0.80],
      [0.92, 0.55, 0.20, 0.26, 0.80],
      [0.38, 0.05, 0.22, 0.18, 0.70],
      [0.75, 0.90, 0.20, 0.22, 0.70],
      [0.15, 0.92, 0.18, 0.20, 0.60],
      [0.46, 0.34, 0.14, 0.18, 0.50],
    ];

    const draw = (now: number) => {
      rafRef.current = requestAnimationFrame(draw);
      if (document.hidden || !visible) { lastRef.current = now; return; }
      if (now - lastDraw < FRAME_MS) return;
      lastDraw = now;
      const dt = Math.min((now - lastRef.current) / 1000, 0.1);
      lastRef.current = now;
      bgTimeRef.current += dt;
      const t = bgTimeRef.current;
      const bs = t * 0.5;

      const W = canvas.width;
      const H = canvas.height;

      const GW = isMobile ? 60 : 130;
      const GH = isMobile ? 40 : 90;
      const GW1 = GW + 1;
      const TOTAL = GW1 * (GH + 1);

      if (!hGridRef.current || hGridRef.current.length !== TOTAL) {
        hGridRef.current = new Float32Array(TOTAL);
      }
      const hGrid = hGridRef.current;

      const cellW = W / GW;
      const cellH = H / GH;

      // Build height field
      for (let row = 0; row <= GH; row++) {
        const ny = row / GH;
        const base = row * GW1;
        for (let col = 0; col <= GW; col++) {
          const nx = col / GW;
          let h = 0;
          for (let p = 0; p < PEAKS.length; p++) {
            const pk = PEAKS[p];
            const driftX = 0.014 * Math.sin(bs * 0.08 + p * 2.1);
            const driftY = 0.010 * Math.cos(bs * 0.10 + p * 1.7);
            const amp = pk[4] * (1.0 + 0.18 * Math.sin(bs * 0.28 + p * 0.9));
            const dx = (nx - pk[0] - driftX) / pk[2];
            const dy = (ny - pk[1] - driftY) / pk[3];
            h += amp * Math.exp(-0.5 * (dx * dx + dy * dy));
          }
          hGrid[base + col] = h;
        }
      }

      ctx.clearRect(0, 0, W, H);
      ctx.lineCap  = "round";
      ctx.lineJoin = "round";

      const lv_min = 0.22, lv_max = 2.58, nL = isMobile ? 10 : 14;
      const spacing = (lv_max - lv_min) / (nL - 1);

      for (let li = 0; li < nL; li++) {
        const lv    = lv_min + li * spacing;
        const isIdx = li % 4 === 0;
        const alpha = isIdx ? 0.38 : 0.14;

        ctx.beginPath();
        ctx.lineWidth   = isIdx ? 1.3 : 0.6;
        // Adapted to match original amber on light background
        ctx.strokeStyle = isIdx
          ? `rgba(160,115,20,${alpha})`
          : `rgba(180,140,50,${alpha})`;

        // Marching squares
        for (let row = 0; row < GH; row++) {
          const r0 = row * GW1, r1 = (row + 1) * GW1;
          const y0 = row * cellH, y1 = y0 + cellH;

          for (let col = 0; col < GW; col++) {
            const h00 = hGrid[r0 + col],   h10 = hGrid[r0 + col + 1];
            const h11 = hGrid[r1 + col + 1], h01 = hGrid[r1 + col];

            const b0 = h00 > lv ? 1 : 0, b1 = h10 > lv ? 1 : 0;
            const b2 = h11 > lv ? 1 : 0, b3 = h01 > lv ? 1 : 0;
            const mc = b0 | (b1 << 1) | (b2 << 2) | (b3 << 3);
            if (mc === 0 || mc === 15) continue;

            const x0 = col * cellW, x1 = x0 + cellW;

            switch (mc) {
              case 1: case 14: { const tT=(lv-h00)/(h10-h00), tL=(lv-h00)/(h01-h00); ctx.moveTo(x0+tT*cellW,y0); ctx.lineTo(x0,y0+tL*cellH); break; }
              case 2: case 13: { const tT=(lv-h00)/(h10-h00), tR=(lv-h10)/(h11-h10); ctx.moveTo(x0+tT*cellW,y0); ctx.lineTo(x1,y0+tR*cellH); break; }
              case 3: case 12: { const tL=(lv-h00)/(h01-h00), tR=(lv-h10)/(h11-h10); ctx.moveTo(x0,y0+tL*cellH); ctx.lineTo(x1,y0+tR*cellH); break; }
              case 4: case 11: { const tR=(lv-h10)/(h11-h10), tB=(lv-h01)/(h11-h01); ctx.moveTo(x1,y0+tR*cellH); ctx.lineTo(x0+tB*cellW,y1); break; }
              case 5: { const tT=(lv-h00)/(h10-h00), tL=(lv-h00)/(h01-h00), tR=(lv-h10)/(h11-h10), tB=(lv-h01)/(h11-h01); ctx.moveTo(x0+tT*cellW,y0); ctx.lineTo(x0,y0+tL*cellH); ctx.moveTo(x1,y0+tR*cellH); ctx.lineTo(x0+tB*cellW,y1); break; }
              case 6: case 9: { const tT=(lv-h00)/(h10-h00), tB=(lv-h01)/(h11-h01); ctx.moveTo(x0+tT*cellW,y0); ctx.lineTo(x0+tB*cellW,y1); break; }
              case 7: case 8: { const tL=(lv-h00)/(h01-h00), tB=(lv-h01)/(h11-h01); ctx.moveTo(x0,y0+tL*cellH); ctx.lineTo(x0+tB*cellW,y1); break; }
              case 10: { const tT=(lv-h00)/(h10-h00), tR=(lv-h10)/(h11-h10), tL=(lv-h00)/(h01-h00), tB=(lv-h01)/(h11-h01); ctx.moveTo(x0+tT*cellW,y0); ctx.lineTo(x1,y0+tR*cellH); ctx.moveTo(x0,y0+tL*cellH); ctx.lineTo(x0+tB*cellW,y1); break; }
            }
          }
        }
        ctx.stroke();
      }
    };

    lastRef.current = performance.now();
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="topo-canvas"
      aria-hidden="true"
    />
  );
};
