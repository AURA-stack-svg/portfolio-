import { useEffect, useRef } from "react";
import { IS_TOUCH } from "@/utils/perf";

/**
 * Red dot + ring cursor. Moves the elements directly (no React state), so
 * mouse movement no longer re-renders the whole nav on every pixel.
 * Not rendered at all on touch devices.
 */
export const CustomCursor = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (IS_TOUCH) return;
    let x = -100, y = -100, raf = 0, pending = false;
    const apply = () => {
      pending = false;
      if (ringRef.current) { ringRef.current.style.left = x + "px"; ringRef.current.style.top = y + "px"; }
      if (dotRef.current)  { dotRef.current.style.left  = x + "px"; dotRef.current.style.top  = y + "px"; }
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      if (!pending) { pending = true; raf = requestAnimationFrame(apply); }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);

  if (IS_TOUCH) return null;
  return (
    <div className="cursor" id="cursor" aria-hidden="true">
      <div ref={ringRef} className="cursor-ring" id="cursorRing" style={{ left: -100, top: -100, borderColor: "#ff0000" }} />
      <div ref={dotRef} className="cursor-dot" id="cursorDot" style={{ left: -100, top: -100, background: "#ff0000", boxShadow: "0 0 10px #ff0000, 0 0 20px rgba(255,0,0,0.3)" }} />
    </div>
  );
};
