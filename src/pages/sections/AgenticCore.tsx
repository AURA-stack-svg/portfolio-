import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GenUIChatbot } from "@/components/dom/GenUIChatbot";

gsap.registerPlugin(ScrollTrigger);

export const AgenticCore = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".agentic-reveal", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="agentic"
      ref={ref}
      className="relative min-h-[70vh] bg-black px-6 md:px-12 lg:px-20 py-16 overflow-hidden flex flex-col justify-center border-t border-white/5"
    >
      <div className="max-w-[1200px] mx-auto w-full">
        <div className="flex flex-col mb-10 agentic-reveal">
          <span className="text-meta mb-2 text-accent uppercase tracking-[0.4em]">05 // INTELLIGENCE_LAYER</span>
          <h2 className="text-4xl md:text-6xl font-black uppercase italic leading-none">Agentic Core.</h2>
          <p className="text-white/40 font-mono text-[9px] uppercase tracking-[0.4em] max-w-sm mt-2">
            Interact with my digital twin—a generative intelligence trained on my technical manifold.
          </p>
        </div>

        <div className="agentic-reveal max-w-4xl">
          <div className="glass-blueyard border border-white/10 overflow-hidden shadow-2xl">
             <GenUIChatbot />
          </div>
        </div>
      </div>
    </section>
  );
};
