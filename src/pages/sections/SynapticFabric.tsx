import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCES } from "@/data/resume";
import { GlitchHeading } from "@/components/dom/GlitchHeading";

gsap.registerPlugin(ScrollTrigger);

const STATUS_BADGE: Record<string, { label: string; color: string; glow: string }> = {
  Internship: {
    label:  "// PROCESS_COMPLETED",
    color:  "rgba(0,245,255,0.15)",
    glow:   "#00f5ff",
  },
};

export const SynapticFabric = () => {
  const ref    = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      // Animated timeline line
      gsap.from(lineRef.current, {
        scaleY: 0,
        transformOrigin: "top",
        duration: 1.2,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 75%",
          end:   "bottom 60%",
          scrub: 1,
        },
      });

      gsap.from(".exp-card", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 75%",
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="synaptic"
      ref={ref}
      className="relative min-h-[60vh] px-6 md:px-12 lg:px-20 py-24 overflow-hidden"
      style={{ background: "var(--bg-deep)", borderTop: "1px solid rgba(0,245,255,0.06)" }}
    >
      {/* ── Background hex grid ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,245,255,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,245,255,1) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* ── UV orb ── */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 500, height: 500,
          top: "-10%", right: "-5%",
          background: "radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(60px)",
          animation: "uv-drift 14s ease-in-out infinite",
        }}
      />

      <div className="max-w-[1200px] mx-auto relative">

        {/* ── Animated left vertical line ── */}
        <div
          ref={lineRef}
          className="absolute hidden lg:block"
          style={{
            left: 0,
            top: 90,
            bottom: 0,
            width: "1px",
            background: "linear-gradient(to bottom, #00f5ff, #7c3aed, transparent)",
            boxShadow: "0 0 12px rgba(0,245,255,0.4)",
          }}
        />

        {/* ── Section header ── */}
        <div className="flex flex-col mb-20 exp-card lg:pl-16">
          <span className="section-label mb-3">02 // CHRONOLOGY // WORK_LOG</span>
          <GlitchHeading text="Experience." />
        </div>

        {/* ── Experience entries ── */}
        <div className="space-y-20 lg:pl-16">
          {EXPERIENCES.map((e, idx) => {
            const badge = STATUS_BADGE[e.type] ?? STATUS_BADGE["Internship"];
            return (
              <div key={idx} className="exp-card group relative">

                {/* Timeline node */}
                <div className="absolute -left-[54px] top-2 hidden lg:flex items-center justify-center">
                  <div
                    style={{
                      width: 10, height: 10,
                      borderRadius: "50%",
                      background: "#00f5ff",
                      boxShadow: "0 0 12px #00f5ff, 0 0 24px rgba(0,245,255,0.4)",
                    }}
                  />
                </div>

                {/* Year + status */}
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "11px",
                      letterSpacing: "0.35em",
                      textTransform: "uppercase",
                      color: "#00f5ff",
                    }}
                  >
                    {e.year}
                  </span>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "9px",
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                      padding: "3px 10px",
                      background: badge.color,
                      border: `1px solid ${badge.glow}33`,
                      color: badge.glow,
                      boxShadow: `0 0 10px ${badge.glow}22`,
                    }}
                  >
                    {badge.label}
                  </span>
                </div>

                {/* Content grid */}
                <div className="grid lg:grid-cols-[1.2fr_1.8fr] gap-x-16 gap-y-8">

                  {/* Left — role info + stack */}
                  <div className="space-y-5">
                    <div>
                      <h3
                        className="text-2xl md:text-3xl font-bold uppercase leading-tight mb-2 transition-colors duration-300 group-hover:text-plasma"
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          letterSpacing: "-0.03em",
                          color: "#eef2ff",
                        }}
                      >
                        {e.role}
                      </h3>
                      <p
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "9px",
                          letterSpacing: "0.3em",
                          textTransform: "uppercase",
                          color: "rgba(238,242,255,0.3)",
                        }}
                      >
                        {e.company} &nbsp;/&nbsp; {e.type}
                      </p>
                    </div>

                    {/* Stack tokens */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {e.stack.map(s => (
                        <span key={s} className="token-tag">&gt; {s}</span>
                      ))}
                    </div>
                  </div>

                  {/* Right — bullet points */}
                  <div
                    style={{
                      borderLeft: "1px solid rgba(0,245,255,0.08)",
                      paddingLeft: "2.5rem",
                    }}
                    className="lg:border-l-0 lg:pl-0 lg:border-l lg:pl-10"
                  >
                    <ul className="space-y-5">
                      {(e as any).points.map((point: string, i: number) => (
                        <li key={i} className="flex gap-4 group/point items-start">
                          <span
                            style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: "10px",
                              color: "#00f5ff",
                              opacity: 0.4,
                              marginTop: "2px",
                              transition: "opacity 0.2s",
                              flexShrink: 0,
                            }}
                            className="group-hover/point:opacity-100"
                          >
                            0{i + 1}
                          </span>
                          <p
                            className="text-sm md:text-base font-light leading-relaxed transition-colors duration-200 group-hover:text-[rgba(238,242,255,0.75)]"
                            style={{ color: "rgba(238,242,255,0.4)" }}
                          >
                            {point}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Hover border bottom */}
                <div
                  className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-700"
                  style={{
                    background: "linear-gradient(90deg, #00f5ff, #7c3aed, transparent)",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
