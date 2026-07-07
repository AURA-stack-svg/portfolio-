import { useEffect, useRef, useState } from "react";
import { PROJECTS, PROFILE } from "@/data/resume";
import { ArrowUpRight, Github } from "lucide-react";
import { GlitchHeading } from "@/components/dom/GlitchHeading";

/* ── Neon border project card ── */
const ProjectCard = ({ project, index }: { project: any; index: number }) => {
  const cardRef  = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  // Auto-play video when in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (videoRef.current) {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            videoRef.current.play().catch(() => {});
          } else {
            videoRef.current.pause();
          }
        }
      },
      { threshold: [0, 0.5, 1.0] },
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const CATEGORY_COLORS: Record<string, string> = {
    "ML & Computer Vision":     "#00f5ff",
    "AI & Agents":              "#7c3aed",
    "AI & Web Development":     "#a78bfa",
    "Robotics & AI":            "#ff2d6b",
    "Web Development":          "#00c4cc",
    "Developer Tools":          "#6366f1",
    "AI & Developer Tools":     "#7c3aed",
  };
  const catColor = CATEGORY_COLORS[project.category] ?? "#00f5ff";

  return (
    <div
      ref={cardRef}
      className="flex-none snap-center"
      style={{
        width: "clamp(320px, 80vw, 700px)",
        cursor: "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Neon border wrapper */}
      <div
        className="relative rounded-sm overflow-hidden transition-all duration-500"
        style={{
          background: "var(--bg-card)",
          border: "1px solid",
          borderColor: hovered ? catColor + "55" : "rgba(0,245,255,0.08)",
          boxShadow: hovered
            ? `0 0 30px ${catColor}22, 0 0 60px ${catColor}11, inset 0 0 30px ${catColor}05`
            : "none",
        }}
      >
        {/* Animated top border */}
        <div
          className="absolute top-0 left-0 right-0 h-px transition-all duration-500"
          style={{
            background: hovered
              ? `linear-gradient(90deg, transparent, ${catColor}, transparent)`
              : "transparent",
            boxShadow: hovered ? `0 0 8px ${catColor}` : "none",
          }}
        />

        <div className="p-6 md:p-8 space-y-6">
          {/* Header row */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "9px",
                  letterSpacing: "0.35em",
                  textTransform: "uppercase",
                  color: catColor,
                  opacity: 0.8,
                }}
              >
                P_0{String(index + 1).padStart(2, "0")} // {project.category}
              </span>
              <h3
                className="text-2xl md:text-3xl font-bold uppercase leading-tight"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  letterSpacing: "-0.03em",
                  color: hovered ? catColor : "#eef2ff",
                  textShadow: hovered ? `0 0 20px ${catColor}66` : "none",
                  transition: "all 0.3s ease",
                }}
              >
                {project.title}
              </h3>
            </div>
            {/* Metric badge */}
            <span
              className="flex-shrink-0 mt-1"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "8px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "4px 10px",
                background: `${catColor}10`,
                border: `1px solid ${catColor}30`,
                color: catColor,
                whiteSpace: "nowrap",
              }}
            >
              {project.metric}
            </span>
          </div>

          {/* Media */}
          <div
            className="relative aspect-video overflow-hidden"
            style={{
              border: "1px solid rgba(0,245,255,0.08)",
              background: "rgba(0,0,0,0.5)",
            }}
          >
            {/* Scanline overlay on hover */}
            {hovered && (
              <div
                className="absolute inset-0 pointer-events-none z-10"
                style={{
                  background: `repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 3px,
                    rgba(0,245,255,0.025) 3px,
                    rgba(0,245,255,0.025) 6px
                  )`,
                }}
              />
            )}

            {project.media ? (
              project.media.type === "video" ? (
                <video
                  ref={videoRef}
                  src={project.media.url}
                  loop autoPlay playsInline muted
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <img
                  src={project.media.url}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
                  style={{ transform: hovered ? "scale(1.04)" : "scale(1)" }}
                />
              )
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-mono-label" style={{ color: "rgba(0,245,255,0.2)" }}>
                  [ NO_MEDIA_SIGNAL ]
                </span>
              </div>
            )}

            {/* Corner bracket decorations */}
            {hovered && (
              <>
                {[
                  { top: 6, left: 6,   borderTop: 1, borderLeft: 1  },
                  { top: 6, right: 6,  borderTop: 1, borderRight: 1 },
                  { bottom: 6, left: 6,   borderBottom: 1, borderLeft: 1  },
                  { bottom: 6, right: 6,  borderBottom: 1, borderRight: 1 },
                ].map((s, i) => (
                  <div
                    key={i}
                    className="absolute w-4 h-4 pointer-events-none z-20"
                    style={{ ...s, borderColor: catColor, borderStyle: "solid", opacity: 0.7 }}
                  />
                ))}
              </>
            )}
          </div>

          {/* Description */}
          <p
            className="text-sm font-light leading-relaxed"
            style={{ color: "rgba(238,242,255,0.45)" }}
          >
            {project.blurb}
          </p>

          {/* Stack */}
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s: string) => (
              <span key={s} className="token-tag">{s}</span>
            ))}
          </div>

          {/* CTA */}
          <div className="pt-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 group/btn transition-all duration-200"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10px",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: catColor,
                padding: "10px 20px",
                border: `1px solid ${catColor}33`,
                background: `${catColor}07`,
                cursor: "none",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = catColor + "18";
                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 16px ${catColor}33`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = catColor + "07";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <Github className="w-3.5 h-3.5" />
              [ DEPLOY_REPO ]
              <ArrowUpRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Main Section ── */
export const LatentGallery = () => {
  const ref       = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Drag-to-scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let isDown = false, startX = 0, scrollLeft = 0;
    const down  = (e: MouseEvent) => { isDown = true;  el.classList.add("grabbing"); startX = e.pageX - el.offsetLeft; scrollLeft = el.scrollLeft; };
    const up    = () => { isDown = false; el.classList.remove("grabbing"); };
    const move  = (e: MouseEvent) => { if (!isDown) return; e.preventDefault(); const x = e.pageX - el.offsetLeft; el.scrollLeft = scrollLeft - (x - startX) * 1.2; };
    el.addEventListener("mousedown", down);
    el.addEventListener("mouseleave", up);
    el.addEventListener("mouseup", up);
    el.addEventListener("mousemove", move);
    return () => { el.removeEventListener("mousedown", down); el.removeEventListener("mouseleave", up); el.removeEventListener("mouseup", up); el.removeEventListener("mousemove", move); };
  }, []);

  return (
    <section
      id="latent"
      ref={ref}
      className="relative py-24 overflow-hidden"
      style={{ background: "var(--bg-deep)", borderTop: "1px solid rgba(0,245,255,0.06)" }}
    >
      {/* ── Magenta orb ── */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 400, height: 400,
          bottom: "0%", right: "-5%",
          background: "radial-gradient(circle, rgba(255,45,107,0.07) 0%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(60px)",
          animation: "plasma-pulse-slow 9s ease-in-out infinite",
        }}
      />

      {/* ── Section header ── */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20 mb-12">
        <div
          className="flex flex-wrap items-end justify-between gap-6 pb-8"
          style={{ borderBottom: "1px solid rgba(0,245,255,0.06)" }}
        >
          <div className="space-y-4 max-w-2xl">
            <span className="section-label">04 // PROJECTS_&_ABOUT // ARCHIVE</span>
            <GlitchHeading text="Projects & About." />
            <p 
              className="text-lg md:text-xl font-light leading-relaxed mt-4" 
              style={{ color: "rgba(238,242,255,0.7)", fontFamily: "'Inter', sans-serif" }}
            >
              {PROFILE.summary}
            </p>
          </div>
          <div className="flex flex-col gap-3 items-end pb-2">
            <a
              href="https://github.com/AURA-stack-svg?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#00f5ff",
                border: "1px solid rgba(0,245,255,0.2)",
                padding: "8px 16px",
                background: "rgba(0,245,255,0.04)",
                cursor: "none",
                transition: "all 0.2s",
              }}
            >
              Explore All Repos <ArrowUpRight className="w-3 h-3" />
            </a>
            <span className="text-mono-label" style={{ color: "rgba(0,245,255,0.3)" }}>
              ← Drag or scroll →
            </span>
          </div>
        </div>
      </div>

      {/* ── Scrollable cards ── */}
      <div
        ref={scrollRef}
        className="flex gap-6 px-6 md:px-12 lg:px-20 pb-8 no-scrollbar overflow-x-auto snap-x snap-mandatory"
        style={{ overscrollBehaviorX: "contain" }}
      >
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}

        {/* End card */}
        <div
          className="flex-none snap-center flex items-center"
          style={{ width: "clamp(280px, 40vw, 400px)" }}
        >
          <div
            className="w-full p-10 space-y-6"
            style={{
              background: "rgba(0,245,255,0.03)",
              border: "1px solid rgba(0,245,255,0.1)",
            }}
          >
            <h4
              className="text-3xl font-bold uppercase leading-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.03em", color: "#eef2ff" }}
            >
              Full Archive.
            </h4>
            <p className="text-sm font-light leading-relaxed" style={{ color: "rgba(238,242,255,0.35)" }}>
              Explore the complete collection of research, experiments, and open-source work.
            </p>
            <a
              href="https://github.com/AURA-stack-svg?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="btn-plasma mt-2">
                <span className="flex items-center gap-2">
                  Launch Archive <ArrowUpRight className="w-3 h-3" />
                </span>
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
