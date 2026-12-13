import { useEffect, useRef, useState } from "react";
import { TxIn } from "@/utils/transition";
import { CRTFrame } from "@/components/dom/CRTFrame";
import { GalektoNav } from "@/components/dom/GalektoNav";
import { FloatingAI } from "@/components/dom/FloatingAI";
import { PROFILE, PROJECTS } from "@/data/resume";
import { GalektoAboutCSS } from "./AboutCSS";
import { initFluidText, applyFluidTextMask } from "@/utils/fluidMask";
import { onPointerMove, IS_TOUCH } from "@/utils/perf";

const Projects = () => {
  const [bgStr] = useState("#ef4444");
  const heroTitleRef = useRef<HTMLHeadingElement>(null);

  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const hoverContainerRef = useRef<HTMLDivElement>(null);
  const prevMouseRef = useRef<{ x: number, y: number } | null>(null);
  const ringPosRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const hoverImgPosRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  const [hoveredProject, setHoveredProject] = useState<typeof PROJECTS[0] | null>(null);
  const hoveredProjectRef = useRef<boolean>(false);
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  useEffect(() => {
    TxIn();
    document.body.style.overflow = "auto";
    document.body.classList.add("page-uxui");

    // Initialize WebGL Fluid Sim
    if ((window as any).FluidSim && (window as any).FluidSim.init) {
      (window as any).BgConfig = {
        GRAY_R: 225, GRAY_G: 222, GRAY_B: 218,
        EDGE_LOW: 0.08, EDGE_HIGH: 0.09,
      };
      if ((window as any).FluidSimConfig) {
        (window as any).FluidSimConfig.SPLAT_RADIUS = 0.12;
        (window as any).FluidSimConfig.DENSITY_DISSIPATION = 0.95;
      }
      (window as any).FluidSim.setBgImage(null); // Clear any image from home page
      (window as any).FluidSim.init();
    }

    return () => {
      document.body.classList.remove("page-uxui");
      document.body.style.backgroundColor = "";
    };
  }, []);

  // Fluid splat interaction and text mask loop
  useEffect(() => {
    let rafId: number;

    if (heroTitleRef.current) initFluidText(heroTitleRef.current);

    const loop = () => {
      rafId = requestAnimationFrame(loop);

      // Update cursor ring (lerp)
      if (cursorRingRef.current && prevMouseRef.current) {
        ringPosRef.current.x += (prevMouseRef.current.x - ringPosRef.current.x) * 0.15;
        ringPosRef.current.y += (prevMouseRef.current.y - ringPosRef.current.y) * 0.15;
        cursorRingRef.current.style.left = ringPosRef.current.x + 'px';
        cursorRingRef.current.style.top = ringPosRef.current.y + 'px';
      }

      // Update hover image pos (lerp for smooth trailing)
      if (hoverContainerRef.current && prevMouseRef.current) {
        hoverImgPosRef.current.x += (prevMouseRef.current.x - hoverImgPosRef.current.x) * 0.1;
        hoverImgPosRef.current.y += (prevMouseRef.current.y - hoverImgPosRef.current.y) * 0.1;
        const isHovered = hoveredProjectRef.current;
        hoverContainerRef.current.style.transform = `translate(${hoverImgPosRef.current.x}px, ${hoverImgPosRef.current.y}px) translate(-50%, -50%) scale(${isHovered ? 1 : 0.5})`;
        hoverContainerRef.current.style.opacity = isHovered ? '1' : '0';
      }

      if (heroTitleRef.current) applyFluidTextMask(heroTitleRef.current);
    };
    loop();

    const handleMove = (cx: number, cy: number, isStart: boolean) => {
      if (isStart) { prevMouseRef.current = { x: cx, y: cy }; return; }
      // Update cursor dot
      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = cx + 'px';
        cursorDotRef.current.style.top = cy + 'px';
      }

      if ((window as any).FluidSim) {
        if (!prevMouseRef.current) {
          prevMouseRef.current = { x: cx, y: cy };
          return;
        }
        
        const dx = ((cx - prevMouseRef.current.x) / window.innerWidth) * 0.6;
        const dy = ((cy - prevMouseRef.current.y) / window.innerHeight) * 0.6;
        (window as any).FluidSim.splat(
          cx, cy, dx, dy
        );
      }
      prevMouseRef.current = { x: cx, y: cy };
    };
    const offMove = onPointerMove(handleMove);
    return () => {
      offMove();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <style>{GalektoAboutCSS}</style>
      <title>Projects — Shivam Kharat</title>

      <div ref={cursorDotRef} className="cursor-dot pointer-events-none z-[9999]" />
      <div ref={cursorRingRef} className="cursor-ring pointer-events-none z-[9998]" />

      {/* Floating Hover Image/Video Container */}
      <div
        ref={hoverContainerRef}
        className="project-hover-preview fixed top-0 left-0 w-[320px] h-[208px] pointer-events-none z-[9990] transition-opacity duration-300 rounded overflow-hidden shadow-2xl opacity-0"
        style={{ willChange: "transform, opacity" }}
      >
        {hoveredProject?.media?.type === 'video' ? (
          <video
            src={hoveredProject.media.url}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={hoveredProject?.media?.url || ""}
            alt={hoveredProject?.title || "Project preview"}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <CRTFrame />
      <GalektoNav />
      <FloatingAI />
      <div className="fixed inset-0 z-[0] transition-colors duration-1000" style={{ backgroundColor: bgStr }} />
      <canvas id="fluidCanvas" className="fixed inset-0 w-full h-full pointer-events-none z-[1]" />

      <main
        className="projects-wrap z-[2]"
        style={{ backgroundColor: "transparent" }}
      >
        <header style={{ minHeight: "30vh", display: "flex", flexDirection: "column", justifyContent: "flex-end", paddingBottom: "40px" }}>
          <div className="page-header">
            <div className="page-header-nr">02</div>
            <div className="page-header-title">PROJECTS</div>
          </div>
          <h1 className="projects-hero-title" ref={heroTitleRef}>Projects.</h1>
        </header>

        <ul className="projects-list">
          {PROJECTS.map((p, i) => {
            const isExpanded = expandedProjectId === p.id;
            return (
              <li 
                className="project-row group" 
                key={p.id}
                onMouseEnter={() => {
                  // Floating preview follows the mouse — pointless (and gets stuck) on touch screens
                  if (IS_TOUCH || document.body.classList.contains("tx-leaving")) return;
                  if (hoverContainerRef.current && prevMouseRef.current && !hoveredProjectRef.current) {
                     // Snap to position on first hover to prevent flying across screen
                     hoverImgPosRef.current = { ...prevMouseRef.current };
                  }
                  setHoveredProject(p);
                  hoveredProjectRef.current = true;
                }}
                onMouseLeave={() => {
                  setHoveredProject(null);
                  hoveredProjectRef.current = false;
                }}
              >
                <div 
                  className="project-row-link cursor-pointer"
                  onClick={() => setExpandedProjectId(isExpanded ? null : p.id)}
                >
                  <div className="project-row-head">
                    <span className="project-row-nr">{String(i + 1).padStart(2, "0")}</span>
                    <span className="project-row-title">{p.title}</span>
                    <span className="project-row-cat">{p.category || "Project"}</span>
                    <span className="project-row-year">{p.stack?.[0] || "2024"}</span>
                  </div>
                </div>

                {/* Expanded Details View */}
                <div 
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[500px] opacity-100 pb-12' : 'max-h-0 opacity-0'}`}
                >
                  <div className="pl-[2vw] md:pl-[6vw] max-w-4xl pt-4 space-y-6">
                    <p className="text-lg md:text-xl font-light text-white/80 leading-relaxed font-['Space_Grotesk']">
                      {p.blurb}
                    </p>
                    
                    {p.points && p.points.length > 0 && (
                      <ul className="list-disc pl-5 space-y-2 text-sm md:text-base font-light text-white/70 font-['Space_Grotesk'] leading-relaxed">
                        {p.points.map((pt, idx) => (
                          <li key={idx}>{pt}</li>
                        ))}
                      </ul>
                    )}
                    
                    <div className="flex flex-wrap gap-3 pt-2">
                      {p.stack?.map(tech => (
                        <span key={tech} className="px-4 py-1.5 border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest text-white/60 font-['Space_Grotesk']">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4">
                      <a 
                        href={p.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-bold uppercase tracking-widest text-sm rounded transition-all hover:bg-white/90 hover:scale-105"
                      >
                        View Repository ↗
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* View All Public Repos Link */}
        <div className="w-full flex justify-center py-20 border-t border-white/10">
          <a 
            href="https://github.com/AURA-stack-svg?tab=repositories" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-4 px-8 py-4 border-2 border-white/20 rounded-full hover:border-[#00f5ff] transition-all duration-300"
          >
            <span className="font-['Space_Grotesk'] font-bold uppercase tracking-widest text-sm text-white/80 group-hover:text-[#00f5ff] transition-colors">
              Explore All My Projects
            </span>
            <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-[#00f5ff] group-hover:shadow-[0_0_12px_#00f5ff] transition-all duration-300" />
          </a>
        </div>

        {/* ── FOOTER ── */}
        <footer className="site-footer">
          <div className="footer-inner">
            <div className="footer-main">
              <nav className="footer-nav">
                <a href="/" className="footer-nav-link">Home</a>
                <a href="/about" className="footer-nav-link">About Me</a>
                <a href="/projects" className="footer-nav-link">Projects</a>
                <a href="/contact" className="footer-nav-link">Contact</a>
                <a href="/cv.pdf" download="Shivam_Kharat_CV.pdf" className="footer-nav-link">Download CV</a>
              </nav>
              <div className="footer-right">
                <a href={PROFILE.linkedin} className="footer-nav-link" target="_blank" rel="noopener noreferrer">LinkedIn ↗&#xFE0E;</a>
                <a href={PROFILE.github} className="footer-nav-link" target="_blank" rel="noopener noreferrer">GitHub ↗&#xFE0E;</a>
                <span className="footer-location">{PROFILE.location}</span>
              </div>
            </div>
            <div className="footer-bottom">
              <span className="footer-copy">© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</span>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
};

export default Projects;
