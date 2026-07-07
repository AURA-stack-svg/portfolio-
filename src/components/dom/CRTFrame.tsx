import React, { useEffect, useLayoutEffect, useRef } from "react";

/**
 * CRTFrame — exact port of galekto's page TV overlay
 * HTML structure: index.html lines 208-227
 * JS logic:       tv-overlay.js (barrel clip-path + grain + scanners)
 *
 * CRITICAL: clip-path applied in useLayoutEffect (synchronous, before paint)
 * to match galekto's inline <script> approach — no barrel-opening flash.
 */
export const CRTFrame = () => {
  const grainRef  = useRef<HTMLCanvasElement>(null);
  const frameRef  = useRef<HTMLDivElement>(null);
  const bevelRef  = useRef<HTMLDivElement>(null);
  const strokeRef = useRef<SVGSVGElement>(null);

  /* ── Barrel clip-path (exact tv-overlay.js computeBarrelPaths)
     useLayoutEffect = synchronous before paint, matches galekto inline script ── */
  useLayoutEffect(() => {
    function computeBarrelPaths() {
      const vv = window.visualViewport;
      const W = vv ? Math.round(vv.width)  : window.innerWidth;
      const H = vv ? Math.round(vv.height) : window.innerHeight;
      const isMobile = W <= 768;

      const MC = isMobile ? 12 : 38;
      const MM = isMobile ? 4  : 8;
      const R  = isMobile
        ? Math.min(Math.max(18, W * 0.030), 28)
        : Math.min(Math.max(40, W * 0.042), 70);

      const inner = [
        `M ${MC+R},${MC}`,
        `Q ${W/2},${MM} ${W-MC-R},${MC}`,
        `Q ${W-MC},${MC} ${W-MC},${MC+R}`,
        `Q ${W-MM},${H/2} ${W-MC},${H-MC-R}`,
        `Q ${W-MC},${H-MC} ${W-MC-R},${H-MC}`,
        `Q ${W/2},${H-MM} ${MC+R},${H-MC}`,
        `Q ${MC},${H-MC} ${MC},${H-MC-R}`,
        `Q ${MM},${H/2} ${MC},${MC+R}`,
        `Q ${MC},${MC} ${MC+R},${MC}`,
        `Z`,
      ].join(" ");

      const outer = `M 0,0 L ${W},0 L ${W},${H} L 0,${H} Z`;
      return { inner, outer, W, H };
    }

    function applyShape() {
      const { inner, outer, W, H } = computeBarrelPaths();

      const frame  = frameRef.current;
      const bevel  = bevelRef.current;
      const stroke = strokeRef.current;

      if (frame) {
        frame.style.clipPath  = `path(evenodd, '${outer} ${inner}')`;
        frame.style.visibility = "visible";
      }
      if (bevel) {
        bevel.style.clipPath = `path('${inner}')`;
      }
      if (stroke) {
        stroke.setAttribute("viewBox", `0 0 ${W} ${H}`);
        stroke.style.clipPath = `path('${inner}')`;
        // clear old path
        while (stroke.firstChild) stroke.removeChild(stroke.firstChild);
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute("d", inner);
        p.setAttribute("fill", "none");
        p.setAttribute("stroke", "rgba(30,28,26,0.10)");
        p.setAttribute("stroke-width", "6");
        stroke.appendChild(p);
      }
    }

    // Delay one rAF so txOverlay is painted first (exact galekto comment)
    requestAnimationFrame(() => {
      applyShape();
      initScanners();
    });

    let timer: number;
    const onResize = () => { cancelAnimationFrame(timer); timer = requestAnimationFrame(applyShape); };
    window.addEventListener("resize", onResize);
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", onResize);
      window.visualViewport.addEventListener("scroll", onResize);
    }
    return () => { window.removeEventListener("resize", onResize); };
  }, []);

  /* ── initScanners — exact tv-overlay.js lines 113-157 ── */
  function initScanners() {
    const container = document.querySelector(".page-scanner-lines");
    if (!container) return;
    const spans = Array.from(container.querySelectorAll("span")) as HTMLElement[];
    if (!spans.length) return;

    function restartFromTop(span: HTMLElement, delayS: number) {
      span.style.setProperty("--del", (delayS || 0).toFixed(3) + "s");
      span.style.animationName = "none";
      void span.offsetWidth; // reflow
      span.style.animationName = "";
    }

    function randomizeCount() {
      if (spans[2]) spans[2].style.visibility = Math.random() > 0.45 ? "visible" : "hidden";
      setTimeout(randomizeCount, 10000 + Math.random() * 12000);
    }

    function triggerGroupBurst() {
      const count = Math.random() > 0.45 ? 3 : 2;
      for (let i = 0; i < count && i < spans.length; i++) {
        ((span: HTMLElement, offsetS: number) => {
          setTimeout(() => {
            span.style.visibility = "visible";
            restartFromTop(span, offsetS);
          }, offsetS * 1000);
        })(spans[i], i * 0.07);
      }
      setTimeout(triggerGroupBurst, 14000 + Math.random() * 16000);
    }

    // Stagger initial so they don't all sweep at once
    spans.forEach((span, i) => restartFromTop(span, i * 0.25));
    setTimeout(randomizeCount,    2000 + Math.random() * 3000);
    setTimeout(triggerGroupBurst, 7000 + Math.random() * 8000);
  }

  /* ── Page grain canvas (exact initPageGrain from tv-overlay.js) ── */
  useEffect(() => {
    const canvas = grainRef.current;
    if (!canvas) return;
    const W = 800, H = 600;
    canvas.width = W; canvas.height = H;
    const ctx  = canvas.getContext("2d")!;
    const img  = ctx.createImageData(W, H);
    const data = img.data;
    let tick = 0, raf: number;
    function draw() {
      tick++;
      if (tick % 2 === 0) {
        for (let i = 0; i < data.length; i += 4) {
          const v = (Math.random() * 255) | 0;
          data[i] = data[i+1] = data[i+2] = v; data[i+3] = 255;
        }
        ctx.putImageData(img, 0, 0);
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      {/* ── Page TV overlay (exact galekto structure) ── */}
      <div className="page-tv-overlay" aria-hidden="true">
        <div className="page-scanlines" />
        <canvas ref={grainRef} className="page-grain-canvas" />
        <div className="page-scanner-lines">
          <span style={{ "--dur": "10s", "--op": "0.10" } as React.CSSProperties} />
          <span style={{ "--dur": "13s", "--op": "0.07" } as React.CSSProperties} />
          <span style={{ "--dur": "17s", "--op": "0.04" } as React.CSSProperties} />
        </div>
        <div className="page-inner-glow" />
        <div className="page-vignette" />
      </div>

      {/* ── CRT glass bevel ── */}
      <div ref={bevelRef} className="page-crt-bevel" aria-hidden="true" />

      {/* ── CRT corner frame (dark bezel, evenodd barrel) ── */}
      <div ref={frameRef} className="page-tv-frame" aria-hidden="true" />

      {/* ── CRT inner stroke ── */}
      <svg ref={strokeRef} className="page-tv-stroke" aria-hidden="true" />
    </>
  );
};
