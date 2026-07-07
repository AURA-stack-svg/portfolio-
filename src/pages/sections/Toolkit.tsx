import { useEffect, useRef, useState } from "react";
import { SKILLS } from "@/data/resume";
import { GlitchHeading } from "@/components/dom/GlitchHeading";

/* ── Individual Hex Cell ── */
const HexSkill = ({ skill, delay }: { skill: string; delay: number }) => {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-center justify-center"
      style={{
        cursor: "none",
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1)" : "scale(0.5)",
        transition: "opacity 0.5s ease, transform 0.5s cubic-bezier(0.34,1.56,0.64,1)",
      }}
    >
      {/* Hex shape */}
      <div
        className="hex-cell flex items-center justify-center w-28 h-28 md:w-32 md:h-32 relative"
        style={{
          background: hovered
            ? "linear-gradient(135deg, rgba(0,245,255,0.15), rgba(124,58,237,0.1))"
            : "rgba(8,8,30,0.8)",
          border: "1px solid",
          borderColor: hovered ? "rgba(0,245,255,0.5)" : "rgba(0,245,255,0.1)",
          boxShadow: hovered
            ? "0 0 20px rgba(0,245,255,0.3), inset 0 0 20px rgba(0,245,255,0.05)"
            : "none",
          transition: "all 0.3s ease",
        }}
      >
        <span
          className="text-center leading-tight px-2"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(0.6rem, 1.5vw, 0.8rem)",
            textTransform: "uppercase",
            letterSpacing: "0.04em",
            color: hovered ? "#00f5ff" : "rgba(238,242,255,0.6)",
            textShadow: hovered ? "0 0 12px rgba(0,245,255,0.8)" : "none",
            transition: "all 0.3s ease",
          }}
        >
          {skill}
        </span>
      </div>
    </div>
  );
};

/* ── Skill Group ── */
const SkillGroup = ({
  label, items, index,
}: {
  label: string; items: string[]; index: number;
}) => {
  const COLORS = ["#00f5ff", "#7c3aed", "#ff2d6b", "#00f5ff", "#a78bfa", "#00f5ff"];
  const color  = COLORS[index % COLORS.length];

  return (
    <div className="space-y-6">
      {/* Group header */}
      <div className="flex items-center gap-4">
        <div
          className="h-px flex-1"
          style={{ background: `linear-gradient(90deg, ${color}66, transparent)` }}
        />
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "9px",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color,
            opacity: 0.8,
          }}
        >
          0{index + 1} // {label}
        </span>
        <div
          className="h-px flex-1"
          style={{ background: `linear-gradient(90deg, transparent, ${color}66)` }}
        />
      </div>

      {/* Hex grid */}
      <div className="flex flex-wrap gap-3 justify-center">
        {items.map((skill, i) => (
          <HexSkill key={skill} skill={skill} delay={index * 80 + i * 60} />
        ))}
      </div>
    </div>
  );
};

/* ── Main Section ── */
export const Toolkit = () => {
  const ref = useRef<HTMLElement>(null);

  const skillGroups: Array<{ label: string; items: string[] }> = [
    { label: "Languages",      items: SKILLS.languages },
    { label: "Mobile",         items: SKILLS.mobile    },
    { label: "Web Stack",      items: SKILLS.web       },
    { label: "Neural Networks", items: SKILLS.ml       },
    { label: "Cloud Ops",      items: SKILLS.cloud     },
    { label: "Terminal Tools", items: SKILLS.tools     },
  ];

  return (
    <section
      id="toolkit"
      ref={ref}
      className="relative min-h-[70vh] px-6 md:px-12 lg:px-20 py-24 overflow-hidden"
      style={{ background: "var(--bg-void)", borderTop: "1px solid rgba(0,245,255,0.06)" }}
    >
      {/* ── Plasma orbs ── */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 700, height: 700,
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(80px)",
          animation: "plasma-pulse-slow 10s ease-in-out infinite",
        }}
      />

      <div className="max-w-[1400px] mx-auto relative z-10">

        {/* ── Header ── */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="section-label mb-4">03 // CAPABILITIES // SKILL_MATRIX</span>
          <GlitchHeading text="Toolkit." />

        </div>

        {/* ── Skill groups ── */}
        <div className="space-y-16">
          {skillGroups.map((group, i) => (
            <SkillGroup key={group.label} label={group.label} items={group.items} index={i} />
          ))}
        </div>

        {/* ── Bottom total count ── */}
        <div className="mt-20 flex items-center justify-center gap-8">
          {[
            { label: "Technologies", value: Object.values(SKILLS).flat().length + "+" },
            { label: "Categories",   value: skillGroups.length.toString()             },
            { label: "Years Active", value: "2+"                                      },
          ].map(s => (
            <div key={s.label} className="text-center">
              <p
                className="text-3xl font-bold mb-1"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: "#00f5ff",
                  textShadow: "0 0 20px rgba(0,245,255,0.5)",
                  letterSpacing: "-0.03em",
                }}
              >
                {s.value}
              </p>
              <p className="text-mono-label" style={{ color: "rgba(238,242,255,0.25)" }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
