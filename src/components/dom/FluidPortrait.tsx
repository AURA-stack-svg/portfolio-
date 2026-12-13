import { useEffect, useRef } from "react";
import { IS_TOUCH } from "@/utils/perf";

export const FluidPortrait = ({ nameContainerRef }: { nameContainerRef?: React.RefObject<HTMLDivElement> }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const baseImgRef = useRef<HTMLImageElement>(null);
  const illusImgRef = useRef<HTMLImageElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);

  // Mouse tracking for parallax and mask
  const mousePos = useRef({ x: 0.5, y: 0.5 });
  const mouseSmooth = useRef({ x: 0.5, y: 0.5 });
  const timeRef = useRef(0);
  const rafRef = useRef<number>();

  useEffect(() => {
    // Parallax follows a real mouse only. On phones a tap would make the
    // portrait jump ~900px sideways, so it stays centred there.
    if (IS_TOUCH) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mousePos.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Main render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const illus = illusImgRef.current;
    if (!canvas || !ctx || !illus) return;

    let lastTime = performance.now();
    let wasActive = true;
    let parallaxSettled = false;

    const draw = (t: number) => {
      rafRef.current = requestAnimationFrame(draw);
      if (document.hidden) return;
      const dt = (t - lastTime) / 1000;
      lastTime = t;
      timeRef.current += dt;

      // Smooth mouse
      const ddx = mousePos.current.x - mouseSmooth.current.x;
      const ddy = mousePos.current.y - mouseSmooth.current.y;
      mouseSmooth.current.x += ddx * 0.08;
      mouseSmooth.current.y += ddy * 0.08;
      const moving = Math.abs(ddx) > 0.0005 || Math.abs(ddy) > 0.0005;

      // Skip all work when nothing changes: fluid asleep + mouse settled.
      const sim = (window as any).FluidSim;
      const fluidActive = !sim || typeof sim.isActive !== "function" || sim.isActive();
      if (!fluidActive && !wasActive && !moving && parallaxSettled) return;
      wasActive = fluidActive;
      parallaxSettled = !moving;

      // Match canvas size to container (integer sizes — comparing against
      // fractional rect sizes used to reallocate the canvas EVERY frame)
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const tw = Math.round(rect.width), th = Math.round(rect.height);
      if (canvas.width !== tw || canvas.height !== th) {
        canvas.width = tw;
        canvas.height = th;
      }
      
      const cw = canvas.width;
      const ch = canvas.height;
      if (cw === 0 || ch === 0) return;
      const canAR = cw / ch;

      const bgImg = bgImgRef.current;
      // 1. Clear
      ctx.clearRect(0, 0, cw, ch);

      // 2. (Background is handled by fluidCanvas globally now)

      // 3. Draw mask FIRST
      const fluidEl = document.getElementById("fluidCanvas") as HTMLCanvasElement | null;
      if (fluidEl && fluidEl.width > 0 && rect.width > 0 && rect.height > 0) {
        try {
          ctx.globalCompositeOperation = "source-over";
          ctx.drawImage(
            fluidEl,
            rect.left, rect.top, rect.width, rect.height,
            0, 0, cw, ch
          );
        } catch (err) {
          // If mask fails, canvas remains clear
        }
      }

      // 4. Draw illustration using source-in (only keeps illustration where mask exists)
      const imgAR = illus.naturalWidth / illus.naturalHeight;
      let dw, dh, dx, dy;
      if (imgAR > canAR) {
        dw = cw; dh = cw / imgAR;
      } else {
        dh = ch; dw = ch * imgAR;
      }
      dx = (cw - dw) / 2;
      dy = ch - dh;
      if (illus.complete && illus.naturalWidth > 0) {
        ctx.globalCompositeOperation = "source-in";
        ctx.drawImage(illus, dx, dy, dw, dh);
      }

      ctx.globalCompositeOperation = "source-over";

      // 5. Parallax effect on the container itself and the name
      if (containerRef.current) {
        // Dramatic sweeping drift opposite to mouse (asymmetrical: moves further left)
        // Dramatic sweeping drift opposite to mouse
        const px = (mouseSmooth.current.x - 0.5) * -900;
        const py = (mouseSmooth.current.y - 0.5) * -150;
        containerRef.current.style.transform = `translate3d(${px}px, ${py}px, 0)`;
        
        if (nameContainerRef?.current) {
          const pxName = (mouseSmooth.current.x - 0.5) * -150;
          const pyName = (mouseSmooth.current.y - 0.5) * -30;
          nameContainerRef.current.style.transform = `translate3d(${pxName}px, ${pyName}px, 0)`;
        }
      }
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [mousePos]);

  return (
    <div
      className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden select-none"
    >
      <div 
        ref={containerRef}
        className="relative w-full h-[90vh] md:w-[50vw] md:h-[100vh] max-w-[900px] max-h-[1100px] select-none overflow-hidden"
        style={{ opacity: 0, animation: "decode 2s 0.5s forwards" }}
      >
        {/* Base Image */}
        <img
          ref={baseImgRef}
          src="/portrait_base.png"
          alt="Portrait Base"
          draggable="false"
          onContextMenu={(e) => e.preventDefault()}
          className="absolute inset-0 w-full h-full object-contain object-bottom opacity-80 pointer-events-none select-none"
          style={{ 
            filter: "grayscale(100%) contrast(1.1) brightness(0.95)", 
            WebkitUserSelect: "none",
            transform: "scale(1.35) translateY(10%)",
            transformOrigin: "bottom center"
          }}
        />
        
        {/* Illustration (hidden, used by canvas) */}
        <img
          ref={illusImgRef}
          src="/portrait_illustration.png"
          alt="Portrait Illustration"
          draggable="false"
          style={{ display: "none" }}
        />

        {/* Blue Background (hidden, used by canvas) */}
        <img
          ref={bgImgRef}
          src="/background_blue.jpeg"
          alt="Blue BG"
          draggable="false"
          style={{ display: "none" }}
        />

        {/* Liquid Mask Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none select-none"
          style={{ 
            filter: "contrast(1.1) saturate(1.2)",
            transform: "scale(1.35) translateY(10%)",
            transformOrigin: "bottom center"
          }}
        />
      </div>
    </div>
  );
};
