import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCES } from "@/data/resume";

gsap.registerPlugin(ScrollTrigger);

export const SynapticFabric = () => {
  const ref = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(lineRef.current, {
        scaleY: 0,
        transformOrigin: "top",
        duration: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          end: "bottom 80%",
          scrub: true,
        },
      });

      gsap.from(".exp-card", {
        y: 20,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="synaptic"
      ref={ref}
      className="relative min-h-[60vh] bg-black px-6 md:px-12 lg:px-20 py-16 overflow-hidden border-t border-white/5"
    >
      <div className="max-w-[1200px] mx-auto relative">
        <div 
          ref={lineRef}
          className="absolute left-0 top-16 bottom-0 w-px bg-accent opacity-20 hidden lg:block" 
        />

        <div className="flex flex-col mb-16 exp-card lg:pl-16">
          <span className="text-meta mb-2 text-accent uppercase tracking-[0.4em]">02 // CHRONOLOGY</span>
          <h2 className="text-4xl md:text-6xl font-black uppercase italic leading-none">Experience.</h2>
        </div>

        <div className="space-y-20 lg:pl-16">
          {EXPERIENCES.map((e, index) => (
            <div key={index} className="exp-card group relative">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_#00eeff]" />
                <span className="font-mono text-[10px] text-accent uppercase tracking-[0.4em]">
                  {e.year}
                </span>
              </div>

              <div className="grid lg:grid-cols-[1.2fr_1.8fr] gap-x-16 gap-y-8">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight italic group-hover:text-accent transition-colors leading-[0.9]">
                      {e.role}
                    </h3>
                    <p className="font-mono text-[9px] text-white/30 uppercase tracking-[0.4em] pt-1">
                      {e.company} // {e.type}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 pt-2">
                    {e.stack.map(s => (
                      <span key={s} className="font-mono text-[8px] uppercase px-3 py-1.5 border border-white/10 bg-white/5 text-white/40">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:border-l border-white/10 lg:pl-12">
                  <ul className="space-y-4">
                    {(e as any).points.map((point: string, i: number) => (
                      <li key={i} className="flex gap-4 group/point">
                         <span className="text-accent font-mono text-[10px] mt-1.5 opacity-40 group-hover/point:opacity-100 transition-opacity">0{i+1}</span>
                         <p className="text-sm md:text-base text-white/40 font-light leading-relaxed group-hover:text-white/70 transition-colors">
                           {point}
                         </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
