import { useEffect, useState, useRef } from "react";
import { PROFILE, EDUCATION } from "@/data/resume";
import { ArrowDown, Github, Linkedin, Download } from "lucide-react";
import { FluidPortrait } from "../../components/dom/FluidPortrait";
import { TopoBackground } from "../../components/canvas/TopoBackground";
import { onPointerMove, IS_TOUCH } from "@/utils/perf";

/* ═══════════════════════════════════════════════════════════
   SLOT MACHINE NAME — exact port of galekto.com/main.js
   Font: Barlow Condensed 900, clamp(110px, 15vw, 220px), lh 0.82
   ═══════════════════════════════════════════════════════════ */
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// galekto exact: --name-fs: clamp(110px, 15vw, 220px)
function getSlotFontSize() {
  const w = window.innerWidth;
  // Phones: scale with width so "KHARAT" fits a 360px screen
  if (w < 768) return Math.min(Math.max(64, w * 0.24), 150);
  return Math.min(Math.max(110, w * 0.15), 220);
}

// Measure char width exactly the same way galekto does (getCharWidth)
function measureCharWidth(ch: string, fontSize: number): number {
  const span = document.createElement("span");
  span.style.cssText = [
    `font-family:'Barlow Condensed','Arial Black',Impact,sans-serif`,
    `font-weight:900`,
    `font-size:${fontSize}px`,
    `line-height:0.82`,
    `position:absolute`,
    `visibility:hidden`,
    `top:-9999px`,
    `left:-9999px`,
    `white-space:nowrap`,
    `letter-spacing:-0.01em`,
  ].join(";");
  span.textContent = ch;
  document.body.appendChild(span);
  const w = span.getBoundingClientRect().width;
  document.body.removeChild(span);
  return w;
}

/* ── Single letter slot ── */
interface SlotProps { targetChar: string; animate: boolean; fontSize: number; delay?: number; }

const NameSlot = ({ targetChar, animate, fontSize, delay = 0 }: SlotProps) => {
  const lh = 0.82; // galekto --name-lh
  const h  = fontSize * lh;

  const [chars,  setChars]  = useState<string[]>([targetChar]);
  const [offset, setOffset] = useState(0);
  const [width,  setWidth]  = useState<number | undefined>(undefined);
  const [visible, setVisible] = useState(false);

  // Measure width
  useEffect(() => {
    const w = measureCharWidth(targetChar, fontSize);
    setWidth(w);
  }, [targetChar, fontSize]);

  // Spin animation (exact galekto logic)
  useEffect(() => {
    if (!animate) {
      setChars([targetChar]);
      setOffset(0);
      setVisible(true);
      return;
    }

    const spinCount = 2 + Math.floor(Math.random() * 3);
    const reel: string[] = [];
    for (let s = 0; s < spinCount; s++) {
      reel.push(CHARS[Math.floor(Math.random() * CHARS.length)]);
    }
    reel.push(targetChar);
    setChars(reel);
    setOffset(0);
    setVisible(false);

    const startDelay = delay;
    const dur = 380 + spinCount * 130;

    const t1 = setTimeout(() => {
      setVisible(true);
      requestAnimationFrame(() => {
        setTimeout(() => {
          setOffset(spinCount * h);
          setTimeout(() => {
            setChars([targetChar]);
            setOffset(0);
          }, dur + 15);
        }, 10);
      });
    }, startDelay);

    return () => clearTimeout(t1);
  }, [animate, targetChar]);

  return (
    <div
      style={{
        height: h,
        width: width,
        overflow: "hidden",
        position: "relative",
        flexShrink: 0,
        opacity: visible ? 1 : 0,
        transition: `opacity 0.2s, width 0.35s cubic-bezier(0.22,1,0.36,1)`,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          transform: `translateY(-${offset}px)`,
          transition: offset > 0
            ? `transform ${380 + (chars.length - 1) * 130}ms cubic-bezier(0.25,0.46,0.45,0.94)`
            : "none",
          willChange: "transform",
        }}
      >
        {chars.map((ch, i) => (
          <span
            key={i}
            style={{
              fontFamily: "'Barlow Condensed','Arial Black',Impact,sans-serif",
              fontWeight: 900,
              fontSize: fontSize,
              lineHeight: lh,
              letterSpacing: "-0.01em",
              color: "#ff003c",
              textShadow: "0 0 20px rgba(255,0,60,0.8), 0 0 40px rgba(255,0,60,0.4)",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              height: h,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            {ch}
          </span>
        ))}
      </div>
    </div>
  );
};

/* ── Slot machine name — renders all letters ── */
const SlotMachineName = ({ name, animate }: { name: string; animate: boolean }) => {
  const [fontSize, setFontSize] = useState(getSlotFontSize);

  useEffect(() => {
    // Mobile URL bar fires resize constantly — only react to width changes
    let lastW = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      setFontSize(getSlotFontSize());
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 0 }}>
      {name.split("").map((ch, i) => (
        <NameSlot
          key={i}
          targetChar={ch === " " ? "\u00A0" : ch}
          animate={animate}
          fontSize={fontSize}
          delay={i * 70 + Math.random() * 35}
        />
      ))}
    </div>
  );
};

/* ── Typewriter hook ── */
function useTypewriter(text: string, speed = 50, startDelay = 1200) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0;
    const st = setTimeout(() => {
      const iv = setInterval(() => {
        setDisplayed(text.slice(0, ++i));
        if (i >= text.length) { clearInterval(iv); setDone(true); }
      }, speed);
      return () => clearInterval(iv);
    }, startDelay);
    return () => clearTimeout(st);
  }, [text, speed, startDelay]);
  return { displayed, done };
}

/* ── Data stream decorations ── */
const DataStream = ({ x, delay }: { x: string; delay: number }) => {
  const chars = "01アイウエオABCDEF01";
  const col = Array.from({ length: 20 }, () => chars[Math.floor(Math.random() * chars.length)]);
  return (
    <div
      className="absolute top-0 bottom-0 pointer-events-none select-none"
      style={{
        left: x,
        animation: `data-stream ${6 + delay}s linear ${delay}s infinite`,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "10px",
        color: "rgba(0,245,255,0.06)",
        writingMode: "vertical-rl",
        letterSpacing: "0.1em",
      }}
    >
      {col.join("")}
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════
   GENESIS PORTAL — galekto-style: name fills viewport center
   ═══════════════════════════════════════════════════════════ */
export const GenesisPortal = () => {
  const { displayed, done } = useTypewriter(PROFILE.title, 50, 1600);
  const nameContainerRef = useRef<HTMLDivElement>(null);

  const [nameVisible, setNameVisible] = useState(false);
  const [nameAnimate, setNameAnimate] = useState(false);
  const [currentName, setCurrentName] = useState(PROFILE.name.split(" ")[0].toUpperCase());

  useEffect(() => {
    const prevMouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const [first, last] = PROFILE.name.toUpperCase().split(" ");
    const onMove = (cx: number, cy: number, isStart: boolean) => {
      const e = { clientX: cx, clientY: cy };
      if (isStart) { prevMouse.x = cx; prevMouse.y = cy; }
      const isRight = e.clientX > window.innerWidth / 2;
      setCurrentName(isRight ? first : last);
      if (IS_TOUCH) {
        // side-label hover states are desktop-only
        if ((window as any).FluidSim) {
          const dx = (e.clientX - prevMouse.x) / window.innerWidth;
          const dy = (e.clientY - prevMouse.y) / window.innerHeight;
          (window as any).FluidSim.splat(e.clientX, e.clientY, dx, dy);
        }
        prevMouse.x = e.clientX; prevMouse.y = e.clientY;
        return;
      }

      const threshold = window.innerWidth * 0.3; // 30% from the edge
      if (e.clientX < threshold) {
        document.body.classList.add("cursor-near-left");
        document.body.classList.remove("cursor-near-right");
      } else if (e.clientX > window.innerWidth - threshold) {
        document.body.classList.add("cursor-near-right");
        document.body.classList.remove("cursor-near-left");
      } else {
        document.body.classList.remove("cursor-near-left");
        document.body.classList.remove("cursor-near-right");
      }

      if ((window as any).FluidSim) {
        const dx = (e.clientX - prevMouse.x) / window.innerWidth;
        const dy = (e.clientY - prevMouse.y) / window.innerHeight;
        (window as any).FluidSim.splat(e.clientX, e.clientY, dx, dy);
      }
      prevMouse.x = e.clientX;
      prevMouse.y = e.clientY;
    };
    const off = onPointerMove(onMove);
    return () => {
      off();
      document.body.classList.remove("cursor-near-left", "cursor-near-right");
    };
  }, []);

  useEffect(() => {
    const t1 = setTimeout(() => setNameVisible(true), 80);
    const t2 = setTimeout(() => setNameAnimate(true), 350);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  useEffect(() => {
    // Initialize WebGL Fluid Sim
    if ((window as any).FluidSim && (window as any).FluidSim.init) {
      (window as any).FluidSim.init();
      (window as any).FluidSim.setBgImage("/background_blue.jpeg");
    }
  }, []);

  const stats: any[] = [];

  return (
    <section
      id="genesis"
      className="relative overflow-hidden"
      style={{
        height: "100vh",
        minHeight: "100svh",
        backgroundColor: "#FBFBFB",
      }}
    >
      {/* ── Original Background Canvases ── */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <TopoBackground />
        <canvas id="fluidCanvas" className="absolute inset-0 w-full h-full pointer-events-none" />
      </div>

      {/* ── Fluid Portrait ── */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <FluidPortrait nameContainerRef={nameContainerRef} />
      </div>

      {/* ── Plasma glow orbs ── */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 900, height: 900,
          top: "-30%", right: "-15%",
          background: "radial-gradient(circle, rgba(0,245,255,0.06) 0%, rgba(124,58,237,0.03) 55%, transparent 72%)",
          animation: "plasma-pulse-slow 8s ease-in-out infinite",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          width: 600, height: 600,
          bottom: "-10%", left: "-8%",
          background: "radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)",
          animation: "uv-drift 12s ease-in-out infinite",
        }}
      />

      {/* ── Data streams ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <DataStream x="4%"  delay={0} />
        <DataStream x="88%" delay={2.5} />
        <DataStream x="94%" delay={1} />
      </div>

      {/* ── Corner bracket marks ── */}
      {[
        { top: 80, left: 24,  borderTop: 1, borderLeft: 1   },
        { top: 80, right: 24, borderTop: 1, borderRight: 1  },
        { bottom: 80, left: 24,  borderBottom: 1, borderLeft: 1  },
        { bottom: 80, right: 24, borderBottom: 1, borderRight: 1 },
      ].map((s, i) => (
        <div
          key={i}
          className="absolute w-8 h-8 pointer-events-none"
          style={{ ...s, borderColor: "rgba(0,245,255,0.15)", borderStyle: "solid" }}
        />
      ))}

      {/* ════════════════════════════════════════════════
          GIANT NAME — vertically centered, edge-to-edge
          Same as galekto's .name-display
          ════════════════════════════════════════════════ */}
      <div
        ref={nameContainerRef}
        className="absolute select-none flex flex-col items-center justify-end"
        style={{
          bottom: "2%",
          left: 0,
          right: 0,
          opacity: nameVisible ? 1 : 0,
          transition: "opacity 0.9s cubic-bezier(0.16,1,0.3,1)",
          zIndex: 50,
        }}
      >
        <SlotMachineName name={currentName} animate={nameAnimate} />

        {/* Typewriter role — sits directly under the name, like galekto subtitle */}
        <div
          className="flex items-center mt-4"
          style={{ height: 24, paddingBottom: "24px" }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "clamp(11px, 1.2vw, 15px)",
              fontWeight: "bold",
              color: "#ff003c",
              textShadow: "0 0 10px rgba(255,0,60,0.8)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            {displayed}
            {!done && (
              <span
                style={{
                  display: "inline-block",
                  width: "2px", height: "0.9em",
                  background: "#111",
                  verticalAlign: "middle",
                  marginLeft: "3px",
                  animation: "blink-cursor 0.8s step-end infinite",
                }}
              />
            )}
          </span>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          TOP-LEFT LABEL REMOVED TO PREVENT COLLISION
          ════════════════════════════════════════════════ */}

      {/* ════════════════════════════════════════════════
          BOTTOM STRIP — stats + CTAs + scroll hint
          ════════════════════════════════════════════════ */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 flex items-end justify-between flex-wrap gap-4"
        style={{
          padding: "0 clamp(32px, 4vw, 80px) clamp(32px, 5vh, 60px)",
          opacity: 0,
          animation: "decode 1s 2s forwards",
        }}
      ></div>

      {/* Bottom-right metadata */}
      <div
        className="absolute bottom-12 right-12 md:bottom-20 md:right-24 hidden lg:block text-right pointer-events-none z-10"
        style={{ opacity: 0, animation: "decode 1s 2.5s forwards" }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "8px",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(0,245,255,0.1)",
            lineHeight: 2.2,
          }}
        >
          <p>{PROFILE.email}</p>
          <p style={{ color: "rgba(124,58,237,0.2)" }}>SHIVAM_OS_V3.0</p>
        </div>
      </div>
    </section>
  );
};
