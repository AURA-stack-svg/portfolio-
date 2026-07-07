import { useEffect, useRef, useState } from "react";
import "../../galekto.css";

/* ═══════════════════════════════════════════════════════════
   TV PRELOADER — exact port of galekto.com HTML + CSS
   HTML structure: index.html lines 42-138
   JS logic: adapted from transition.js / galekto preloader
   BIOS content: SHIVAM_OS identity
   ═══════════════════════════════════════════════════════════ */

interface TVPreloaderProps { onDone: () => void; }

/* ── BIOS lines (exact galekto sequence, adapted text) ── */
const BIOS_LOGO      = "S  H  I  V  A  M  _  O  S";
const BIOS_LOGO_TAG  = "CREATIVE COMPUTING SYSTEM  ■  v2026";
const BIOS_SEQ_TITLE = "NEURAL BOOT SEQUENCE  v3.0  //  AURA-STACK";

/* Each check: 52 chars wide, dots fill the gap */
function makeLine(label: string, result: string): string {
  const total = 46;
  const dots = total - label.length;
  return label + " " + ".".repeat(Math.max(4, dots)) + " ";
}

const BIOS_CHECKS: { label: string; result: string }[] = [
  { label: "DEEP SIGNAL SCAN",      result: "LOCKED"      },
  { label: "COSMIC NETWORK LINK",   result: "ESTABLISHED" },
  { label: "CREATIVE MATRIX",       result: "ONLINE"      },
  { label: "VISUAL CORTEX",         result: "RENDERING"   },
  { label: "AURA-STACK ENGINE",     result: "ACTIVE"      },
  { label: "NEURAL MANIFOLD",       result: "LOADED"      },
  { label: "IDENTITY CORE",         result: "VERIFIED"    },
  { label: "PORTFOLIO GATEWAY",     result: "UNLOCKED"    },
];

type BiosItem =
  | { t: "logo"    }
  | { t: "header"  }
  | { t: "sep"     }
  | { t: "check";  label: string; result: string }
  | { t: "empty"   }
  | { t: "access"  }
  | { t: "desc1"   }
  | { t: "desc2"   }
  | { t: "welcome" }
  | { t: "enter"   };

const BIOS_SEQUENCE: BiosItem[] = [
  { t: "logo"    },
  { t: "header"  },
  { t: "sep"     },
  ...BIOS_CHECKS.map(c => ({ t: "check" as const, ...c })),
  { t: "empty"   },
  { t: "access"  },
  { t: "desc1"   },
  { t: "desc2"   },
  { t: "welcome" },
  { t: "enter"   },
];

export const TVPreloader = ({ onDone }: TVPreloaderProps) => {
  const [progress,   setProgress]   = useState(0);
  const [skipVis,    setSkipVis]    = useState(false);
  const [showBios,   setShowBios]   = useState(false);
  const [biosItems,  setBiosItems]  = useState<BiosItem[]>([]);
  const [loaded,     setLoaded]     = useState(false);

  const grainRef  = useRef<HTMLCanvasElement>(null);
  const glitchRef = useRef<HTMLCanvasElement>(null);
  const fillRef   = useRef<HTMLDivElement>(null);
  const doneRef   = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setLoaded(true);
    setTimeout(onDone, 620);
  };

  /* ── Grain canvas — every 2 frames, exact galekto initTvGrain ── */
  useEffect(() => {
    const canvas = grainRef.current;
    if (!canvas) return;
    canvas.width = 800; canvas.height = 600;
    const ctx = canvas.getContext("2d")!;
    const img = ctx.createImageData(800, 600);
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

  /* ── Glitch canvas — occasional horizontal tears ── */
  useEffect(() => {
    const canvas = glitchRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext("2d")!;
    let raf: number;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (Math.random() < 0.15) {
        const n = 1 + Math.floor(Math.random() * 3);
        for (let i = 0; i < n; i++) {
          ctx.fillStyle = `rgba(255,255,255,${0.02 + Math.random() * 0.06})`;
          ctx.fillRect(
            Math.random() * canvas.width,
            Math.random() * canvas.height,
            20 + Math.random() * canvas.width * 0.35,
            1 + Math.random() * 4
          );
        }
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* ── Progress — rAF driven, eases to 100, galekto style ── */
  useEffect(() => {
    let p = 0;
    const start = Date.now();
    let raf: number;
    function tick() {
      const nat = Math.min((Date.now() - start) / 2600, 1);
      const target = nat < 0.8 ? nat * 74 : 74 + (nat - 0.8) * 130;
      p = Math.min(p + (target - p) * 0.07 + 0.25, 100);
      const pct = Math.floor(p);
      setProgress(pct);
      if (fillRef.current) fillRef.current.style.width = pct + "%";
      if (p < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setShowBios(true), 180);
      }
    }
    raf = requestAnimationFrame(tick);
    const st = setTimeout(() => setSkipVis(true), 900);
    return () => { cancelAnimationFrame(raf); clearTimeout(st); };
  }, []);

  /* ── BIOS typeout — line by line ── */
  useEffect(() => {
    if (!showBios) return;
    let idx = 0;
    function addLine() {
      if (idx >= BIOS_SEQUENCE.length) { setTimeout(finish, 1400); return; }
      const item = BIOS_SEQUENCE[idx++];
      setBiosItems(prev => [...prev, item]);
      // Galekto-style: slower = more welcoming & cinematic
      const delay =
        item.t === "logo"    ? 500 :
        item.t === "header"  ? 300 :
        item.t === "sep"     ? 100 :
        item.t === "empty"   ? 200 :
        item.t === "access"  ? 500 :
        item.t === "desc1"   ? 700 :   // give user time to read
        item.t === "desc2"   ? 700 :   // give user time to read
        item.t === "welcome" ? 500 :
        item.t === "enter"   ? 500 :
        240;  // check lines
      setTimeout(addLine, delay);
    }
    setTimeout(addLine, 150);
  }, [showBios]);

  /* ── Skip ── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === " " || e.key === "Escape") finish(); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", finish, { once: true });
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    /* exact .preloader structure from galekto */
    <div className={`preloader${loaded ? " loaded" : ""}`} aria-hidden="true" role="presentation">
      <div className="tv-outer">
        <div className="tv-screen">

          {/* tv-inner — glitch host */}
          <div className="tv-inner">

            {/* SMPTE Color Bars */}
            <div className="tv-bars" aria-hidden="true">
              <div className="tv-bar tv-bar--w" />
              <div className="tv-bar tv-bar--y" />
              <div className="tv-bar tv-bar--c" />
              <div className="tv-bar tv-bar--g" />
              <div className="tv-bar tv-bar--m" />
              <div className="tv-bar tv-bar--r" />
              <div className="tv-bar tv-bar--b" />
            </div>

            {/* Scanlines inside preloader */}
            <div className="tv-scanlines" aria-hidden="true" />

            {/* Bottom strip */}
            <div className="tv-bars-bottom" aria-hidden="true">
              <div className="tv-bar-b tv-bar-b--1" />
              <div className="tv-bar-b tv-bar-b--2" />
              <div className="tv-bar-b tv-bar-b--3" />
              <div className="tv-bar-b tv-bar-b--4" />
              <div className="tv-bar-b tv-bar-b--5" />
              <div className="tv-bar-b tv-bar-b--6" />
              <div className="tv-bar-b tv-bar-b--7" />
            </div>

            {/* Barcode patterns */}
            <div className="tv-barcode tv-barcode--left"  aria-hidden="true" />
            <div className="tv-barcode tv-barcode--right" aria-hidden="true" />

            {/* Chaos blocks — all 30 + 3 crosshairs */}
            <div className="tv-chaos" aria-hidden="true">
              {Array.from({ length: 30 }, (_, i) => (
                <div key={i} className={`tv-cb tv-cb-${i+1}`} />
              ))}
              <div className="tv-cross tv-cross-1" />
              <div className="tv-cross tv-cross-2" />
              <div className="tv-cross tv-cross-3" />
            </div>

            {/* Center content */}
            <div className="tv-center">
              <div className="tv-panel">
                <div className="tv-msg">STREAM<br />STARTING<br />SOON</div>
                <div className="tv-panel-bar">
                  <div className="tv-progress">
                    <div className="tv-progress-fill" ref={fillRef} />
                  </div>
                  <span className="tv-pct">{progress}%</span>
                </div>
                <div className={`tv-skip-hint${skipVis ? " is-visible is-pulsing" : ""}`} aria-hidden="true">
                  <span className="tv-skip-desktop">PRESS SPACE OR ESC TO SKIP</span>
                  <span className="tv-skip-mobile">TAP TO SKIP</span>
                </div>
              </div>
            </div>
          </div>{/* /tv-inner */}

          {/* BIOS screen */}
          <div className={`tv-bios${showBios ? " is-visible" : ""}`} id="tvBios">
            {biosItems.map((item, i) => {
              if (item.t === "logo") return (
                <div key={i}>
                  <span className="bios-line bios-line--logo">{BIOS_LOGO}</span>
                  <span className="bios-line bios-line--logo-tag">{BIOS_LOGO_TAG}</span>
                </div>
              );
              if (item.t === "header") return (
                <span key={i} className="bios-line bios-line--header">{BIOS_SEQ_TITLE}</span>
              );
              if (item.t === "sep") return (
                <span key={i} className="bios-line bios-line--sep">
                  {"─".repeat(60)}
                </span>
              );
              if (item.t === "check") return (
                <span key={i} className="bios-line">
                  <span className="bl-label">{makeLine(item.label, item.result)}</span>
                  <span className="bl-ok">[{item.result}]</span>
                </span>
              );
              if (item.t === "empty") return (
                <span key={i} className="bios-line bios-line--empty">&nbsp;</span>
              );
              if (item.t === "access") return (
                <span key={i} className="bios-line bios-line--access">
                  ACCESS GRANTED  //  WELCOME, EXPLORER
                </span>
              );
              if (item.t === "desc1") return (
                <span key={i} className="bios-line bios-line--section" style={{ marginTop: 6 }}>
                  &gt;  FULL-STACK ENGINEER  ■  ML DEVELOPER  ■  AGENTIC SYSTEMS
                </span>
              );
              if (item.t === "desc2") return (
                <span key={i} className="bios-line bios-line--section">
                  &gt;  PROJECTS  ■  TOOLKIT  ■  CONTACT  —  ALL INSIDE
                </span>
              );
              if (item.t === "welcome") return (
                <span key={i} className="bios-line bios-line--welcome">
                  INITIATING PORTFOLIO GATEWAY...
                </span>
              );
              if (item.t === "enter") return (
                <span key={i} className="bios-line bios-line--enter">
                  ENTERING THE VOID...
                  {i === biosItems.length - 1 && (
                    <span className="bios-cursor" />
                  )}
                </span>
              );
              return null;
            })}
          </div>

          {/* Fixed overlays — always above everything */}
          <div className="tv-scanlines" aria-hidden="true" />
          <canvas ref={grainRef}  className="tv-grain-canvas"  aria-hidden="true" />
          <canvas ref={glitchRef} className="tv-glitch-canvas" aria-hidden="true" />
          <div className="tv-scanner-lines" aria-hidden="true">
            <span style={{ "--dur": "9s",  "--del": "0s"  } as React.CSSProperties} />
            <span style={{ "--dur": "13s", "--del": "-5s" } as React.CSSProperties} />
            <span style={{ "--dur": "17s", "--del": "-10s"} as React.CSSProperties} />
          </div>
          <div className="tv-inner-glow" aria-hidden="true" />
          <div className="tv-vignette"   aria-hidden="true" />

        </div>
      </div>
    </div>
  );
};
