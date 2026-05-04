import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { PROFILE, EDUCATION } from "@/data/resume";
import { ArrowDown } from "lucide-react";

export const GenesisPortal = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.1 });
    tl.from(".reveal-text", {
      opacity: 0,
      y: 20,
      duration: 1,
      ease: "power3.out",
      stagger: 0.1,
    });
  }, []);

  return (
    <section
      id="genesis"
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-20 py-10 bg-black overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-[1400px] mx-auto w-full relative z-10">
        <p className="reveal-text font-mono text-[9px] uppercase tracking-[0.4em] text-white/30 mb-6">
          01 // PORTFOLIO_V2
        </p>

        <h1 className="reveal-text text-[clamp(3.5rem,10vw,8rem)] font-black uppercase tracking-tighter leading-[0.85] italic text-white mb-6">
          {PROFILE.name}.
        </h1>

        <div className="reveal-text flex flex-wrap items-center gap-3 mb-10">
          <span className="px-3 py-1.5 border border-accent/40 font-mono text-[9px] uppercase tracking-[0.3em] text-accent">
            Software Developer
          </span>
          <span className="px-3 py-1.5 border border-white/10 font-mono text-[9px] uppercase tracking-[0.3em] text-white/20">
            {PROFILE.location}
          </span>
          <span className="px-3 py-1.5 border border-white/10 font-mono text-[9px] uppercase tracking-[0.3em] text-white/20">
            {EDUCATION.school.split(",")[0]}
          </span>
        </div>

        <p className="reveal-text text-lg md:text-xl text-white/50 font-light leading-relaxed max-w-2xl mb-12">
          {PROFILE.summary}
        </p>

        <div className="reveal-text grid grid-cols-3 gap-px border border-white/10 max-w-sm mb-12">
          {[
            { label: "Internships", value: "2+" },
            { label: "CGPA", value: EDUCATION.cgpa },
            { label: "Status", value: "Active" },
          ].map((stat) => (
            <div key={stat.label} className="px-6 py-4 bg-white/[0.02] hover:bg-white/[0.05] transition-colors text-center">
              <p className="text-xl md:text-2xl font-black uppercase italic text-white">{stat.value}</p>
              <p className="font-mono text-[8px] uppercase tracking-[0.3em] text-white/20 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="reveal-text flex items-center gap-4 text-white/20">
          <ArrowDown className="w-4 h-4 animate-bounce" />
          <span className="font-mono text-[9px] uppercase tracking-[0.4em]">Scroll to explore</span>
        </div>
      </div>

      <div className="absolute bottom-10 right-12 hidden md:block text-right opacity-30">
        <div className="font-mono text-[8px] text-white uppercase tracking-[0.3em] space-y-1">
          <p>{PROFILE.email}</p>
          <p>AURA-stack-svg // 2026</p>
        </div>
      </div>
    </section>
  );
};
