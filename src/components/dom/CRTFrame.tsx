import React, { useEffect, useLayoutEffect, useRef } from "react";
import { startGrain, IS_LOW_POWER } from "@/utils/perf";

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
        // Real frame is up — drop the placeholder bezel drawn by index.html
        document.getElementById("crtBoot")?.remove();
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

    // Draw the frame immediately (before first paint) so it never flickers
    // away while the page loads; start the scanner sweeps a frame later.
    applyShape();
    requestAnimationFrame(() => initScanners());

    let timer: number;
    let lastW = 0, lastH = 0;
    const onResize = () => {
      cancelAnimationFrame(timer);
      timer = requestAnimationFrame(() => {
        // Only rebuild the clip-path when the size really changed (mobile
        // browsers fire resize constantly while the URL bar slides).
        const W = window.innerWidth, H = window.innerHeight;
        if (W === lastW && Math.abs(H - lastH) < 2) return;
        lastW = W; lastH = H;
        applyShape();
      });
    };
    window.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(timer);
      window.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
      timers.forEach(clearTimeout);
    };
  }, []);

  /* ── initScanners — exact tv-overlay.js lines 113-157 ── */
  const timers: number[] = [];
  function initScanners() {
    if (IS_LOW_POWER) return; // blend-mode sweeps are expensive on weak GPUs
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
      timers.push(window.setTimeout(randomizeCount, 10000 + Math.random() * 12000));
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
      timers.push(window.setTimeout(triggerGroupBurst, 14000 + Math.random() * 16000));
    }

    // Stagger initial so they don't all sweep at once
    spans.forEach((span, i) => restartFromTop(span, i * 0.25));
    timers.push(window.setTimeout(randomizeCount,    2000 + Math.random() * 3000));
    timers.push(window.setTimeout(triggerGroupBurst, 7000 + Math.random() * 8000));
  }

  /* ── Page grain canvas (exact initPageGrain from tv-overlay.js) ── */
  useEffect(() => {
    const canvas = grainRef.current;
    if (!canvas) return;
    return startGrain(canvas);
  }, []);

  return (
    <>
      {/* ── Page TV overlay (exact galekto structure) ── */}
      <div className="page-tv-overlay" aria-hidden="true">
        <div className="page-scanlines" />
        <canvas ref={grainRef} className="page-grain-canvas" />
        <div className="page-scanner-lines" style={IS_LOW_POWER ? { display: "none" } : undefined}>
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
