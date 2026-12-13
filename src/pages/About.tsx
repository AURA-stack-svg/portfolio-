import { useEffect, useRef, useState } from "react";
import { TxIn } from "@/utils/transition";
import { FloatingAI } from "@/components/dom/FloatingAI";
import { CRTFrame } from "@/components/dom/CRTFrame";
import { GalektoNav } from "@/components/dom/GalektoNav";
import { PROFILE, EDUCATION, EDUCATIONS, EXPERIENCES, SKILLS, PROJECTS, ACHIEVEMENTS } from "@/data/resume";
import { GalektoAboutCSS } from "./AboutCSS";
import { initFluidText, applyFluidTextMask } from "@/utils/fluidMask";
import { onPointerMove } from "@/utils/perf";
import { FileText, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const GALLERY_IMAGES = [
  "/achievements/odoo.png",
  "/achievements/stepone.png",
  "/achievements/fixforward.png"
];

const About = () => {
  const [bgStr] = useState("#ef4444");
  const bgRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const fluidColorRef = useRef({ r: 1, g: 1, b: 1 });
  const projectsWrapRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const introTextRef = useRef<HTMLParagraphElement>(null);
  const journeySectionRef = useRef<HTMLElement>(null);
  const journeyTitleRef = useRef<HTMLHeadingElement>(null);
  const clientsSectionRef = useRef<HTMLElement>(null);

  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const prevMouseRef = useRef<{ x: number, y: number } | null>(null);
  const ringPosRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  useEffect(() => {
    TxIn();
    document.body.style.overflow = "auto";
    
    // Add custom body class so Nav behaves correctly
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
      document.body.style.backgroundColor = ""; // Reset
    };
  }, []);

  // Fluid splat interaction and text mask loop
  useEffect(() => {
    let rafId: number;
    
    if (heroTitleRef.current) initFluidText(heroTitleRef.current);
    if (introTextRef.current) initFluidText(introTextRef.current);

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      
      // Update cursor ring (lerp)
      if (cursorRingRef.current && prevMouseRef.current) {
        ringPosRef.current.x += (prevMouseRef.current.x - ringPosRef.current.x) * 0.15;
        ringPosRef.current.y += (prevMouseRef.current.y - ringPosRef.current.y) * 0.15;
        cursorRingRef.current.style.left = ringPosRef.current.x + 'px';
        cursorRingRef.current.style.top = ringPosRef.current.y + 'px';
      }

      if (heroTitleRef.current) applyFluidTextMask(heroTitleRef.current);
      if (introTextRef.current) applyFluidTextMask(introTextRef.current);
      for (const el of fluidEls) applyFluidTextMask(el);
    };

    // Query once (was re-queried every single frame)
    const fluidEls = Array.from(document.querySelectorAll<HTMLElement>('.fluid-text'))
      .filter(el => el !== heroTitleRef.current && el !== introTextRef.current);
    fluidEls.forEach(el => initFluidText(el));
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

  // Background transition logic matching galekto.com
  useEffect(() => {
    const wrap = projectsWrapRef.current;
    const journey = journeySectionRef.current;
    if (!wrap || !journey) return;

    const FROM = { r: 239, g: 68, b: 68 };     // #ef4444 Red
    const TO   = { r: 244, g: 242, b: 238 };   // #f4f2ee Light Gray
    let lastBg = "";
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; update(); });
    };
    const update = () => {
      const rect = journey.getBoundingClientRect();
      const viewH = window.innerHeight;
      
      const triggerStart = viewH * 0.50;
      const transitionDistance = viewH * 0.35;
      
      const progress = Math.max(0, Math.min(1, (triggerStart - rect.top) / transitionDistance));

      const r = Math.round(FROM.r + (TO.r - FROM.r) * progress);
      const g = Math.round(FROM.g + (TO.g - FROM.g) * progress);
      const b = Math.round(FROM.b + (TO.b - FROM.b) * progress);
      
      const newBg = `rgb(${r},${g},${b})`;
      if (newBg === lastBg) return;
      lastBg = newBg;
      // Write straight to the DOM — calling setState here re-rendered the
      // whole page on every scroll event, which caused the scroll jank.
      if (bgRef.current) bgRef.current.style.backgroundColor = newBg;
      document.body.style.backgroundColor = newBg;

      // Update Experience title color: White (255,255,255) -> Red (239, 68, 68)
      if (journeyTitleRef.current) {
        const tr = Math.round(255 + (239 - 255) * progress);
        const tg = Math.round(255 + (68 - 255) * progress);
        const tb = Math.round(255 + (68 - 255) * progress);
        journeyTitleRef.current.style.color = `rgb(${tr},${tg},${tb})`;
      }
    };

    wrap.addEventListener("scroll", handleScroll, { passive: true });
    update(); // init

    return () => wrap.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style>{GalektoAboutCSS}</style>
      <title>About Me — Shivam Kharat</title>

      {/* Overlays */}
      <div ref={cursorDotRef} className="cursor-dot pointer-events-none z-[9999]" />
      <div ref={cursorRingRef} className="cursor-ring pointer-events-none z-[9998]" />
      <CRTFrame />
      <GalektoNav />
      <FloatingAI />
      <div ref={bgRef} className="fixed inset-0 z-[0]" style={{ backgroundColor: bgStr }} />
      <canvas id="fluidCanvas" className="fixed inset-0 w-full h-full pointer-events-none z-[1]" />

      {/* Main Wrap */}
      <main
        className="projects-wrap z-[2]"
        ref={projectsWrapRef}
        style={{ backgroundColor: "transparent" }}
      >
        <header style={{ minHeight: "70vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div className="page-header">
            <div className="page-header-nr">01</div>
            <div className="page-header-title">ABOUT<br/>ME</div>
          </div>

          <h1 className="projects-hero-title" ref={heroTitleRef}>About Me.</h1>
          <div className="page-intro">
            <p className="page-intro-text" ref={introTextRef} style={{ marginBottom: '32px' }}>{PROFILE.summary}</p>
            <div className="intro-grid">
              <div className="intro-grid-item">
                <span className="intro-label fluid-text">Location</span>
                <span className="intro-value fluid-text">{PROFILE.location.split(',')[0]}</span>
                <span className="intro-sub fluid-text">{PROFILE.location.split(',')[1]}</span>
              </div>
              <div className="intro-grid-item">
                <span className="intro-label fluid-text">Languages</span>
                <span className="intro-value fluid-text">{PROFILE.spokenLanguages[0]}, {PROFILE.spokenLanguages[1]}</span>
                <span className="intro-sub fluid-text">{PROFILE.spokenLanguages[2]}, {PROFILE.spokenLanguages[3]}</span>
              </div>
            </div>
          </div>
        </header>

        {/* ── JOURNEY (EXPERIENCE) ── */}
        {/* As this scrolls into view, background transitions to gray, and the dark text is revealed */}
        <section className="journey-section" ref={journeySectionRef}>
          <div className="journey-hero">
            <h2 className="journey-hero-title" ref={journeyTitleRef}>Experience.</h2>
            <p className="journey-hero-sub">My professional journey so far.</p>
          </div>

          <div className="journey-list">
            {EXPERIENCES.map((exp, i) => (
              <article className="journey-entry" key={i}>
                <div className="journey-entry-head">
                  <span className="journey-nr">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="journey-company">{exp.company}</h3>
                  <span className="journey-cat">{exp.type}</span>
                  <span className="journey-period">{exp.year}</span>
                </div>
                <div className="journey-entry-body">
                  <span className="journey-role">{exp.role}</span>
                  <p className="journey-desc">
                    {exp.points.join(" ")}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="journey-hero" style={{ marginTop: '80px' }}>
            <h2 className="journey-hero-title">Education.</h2>
            <p className="journey-hero-sub">My academic background.</p>
          </div>

          <div className="journey-list">
            {EDUCATIONS.map((edu, i) => (
              <article className="journey-entry" key={i}>
                <div className="journey-entry-head">
                  <span className="journey-nr">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="journey-company">{edu.school}</h3>
                  <span className="journey-cat">{edu.degree}</span>
                  <span className="journey-period">{edu.period}</span>
                </div>
                <div className="journey-entry-body">
                  <span className="journey-role">{edu.score}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="journey-skills-wrap">
            <span className="journey-skills-label">Skills</span>
            <div className="skills-grid">
              <div className="skill-category">
                <h4 className="skill-cat-title">Languages</h4>
                <div className="journey-skills">
                  {SKILLS.languages.map(s => <span className="skill-tag" key={s}>{s}</span>)}
                </div>
              </div>
              <div className="skill-category">
                <h4 className="skill-cat-title">Web & Core</h4>
                <div className="journey-skills">
                  {SKILLS.web.map(s => <span className="skill-tag" key={s}>{s}</span>)}
                </div>
              </div>
              <div className="skill-category">
                <h4 className="skill-cat-title">AI & ML</h4>
                <div className="journey-skills">
                  {SKILLS.ml.map(s => <span className="skill-tag" key={s}>{s}</span>)}
                </div>
              </div>
              <div className="skill-category">
                <h4 className="skill-cat-title">Cloud & Tools</h4>
                <div className="journey-skills">
                  {SKILLS.cloud.map(s => <span className="skill-tag" key={s}>{s}</span>)}
                </div>
              </div>
            </div>
          </div>

          <div className="journey-hero" style={{ marginTop: '120px' }}>
            <h2 className="journey-hero-title">Achievements.</h2>
            <p className="journey-hero-sub">Certificates, awards, and milestones.</p>
          </div>

          <div className="journey-list" style={{ paddingBottom: '80px' }}>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {ACHIEVEMENTS.map((ach, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
                  <div style={{ color: '#ef4444', fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.8rem', fontWeight: 900, marginTop: '2px' }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div style={{ color: 'rgba(28, 25, 23, 0.8)', fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.95rem', lineHeight: '1.6', letterSpacing: '0.02em', fontWeight: 500 }}>
                    {ach}
                  </div>
                </li>
              ))}
            </ul>

            <div className="achievements-gallery">
              <div className="achievement-card card-1" onClick={() => setSelectedIndex(0)}>
                <img src={GALLERY_IMAGES[0]} alt="Odoo Hackathon" />
              </div>
              <div className="achievement-card card-2" onClick={() => setSelectedIndex(1)}>
                <img src={GALLERY_IMAGES[1]} alt="StepOne AI Buildathon" />
              </div>
              <div className="achievement-card card-3" onClick={() => setSelectedIndex(2)}>
                <img src={GALLERY_IMAGES[2]} alt="FixForward Ideathon" />
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'center', width: '100%', marginTop: '40px' }}>
              <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', transition: 'transform 0.3s ease', display: 'inline-block' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(10px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}>
                <span style={{ 
                  color: '#000000', 
                  fontFamily: "'Barlow Condensed', sans-serif", 
                  fontSize: 'clamp(3rem, 6vw, 5rem)', 
                  fontWeight: 900, 
                  textTransform: 'uppercase',
                  letterSpacing: '-0.01em',
                  lineHeight: 0.9,
                  borderBottom: '3px solid #000000',
                  paddingBottom: '8px',
                  display: 'inline-block',
                  background: 'transparent',
                  WebkitTextFillColor: 'initial'
                }}>
                  View CV ↗
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* ── LIGHTBOX MODAL ── */}
        {selectedIndex !== null && (
          <div 
            className="fixed inset-0 z-[10000] flex items-center justify-center p-8 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedIndex(null)}
          >
            <div className="relative max-w-[60vw] max-h-[60vh] w-auto h-auto flex items-center justify-center group" onClick={(e) => e.stopPropagation()}>
              
              {/* Prev Button */}
              <button 
                className="absolute -left-20 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-all"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex((prev) => (prev! === 0 ? GALLERY_IMAGES.length - 1 : prev! - 1));
                }}
              >
                <ChevronLeft size={28} />
              </button>

              <img 
                src={GALLERY_IMAGES[selectedIndex]} 
                alt="Enlarged Certificate" 
                className="max-w-[60vw] max-h-[60vh] object-contain rounded-lg shadow-[0_0_50px_rgba(239,68,68,0.3)] border border-white/20"
              />
              
              {/* Next Button */}
              <button 
                className="absolute -right-20 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-all"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex((prev) => (prev! === GALLERY_IMAGES.length - 1 ? 0 : prev! + 1));
                }}
              >
                <ChevronRight size={28} />
              </button>

              {/* Close Button */}
              <button 
                className="absolute -top-4 -right-4 w-10 h-10 bg-[#ef4444] text-white rounded-full flex items-center justify-center font-bold text-xl hover:bg-white hover:text-black transition-colors z-10"
                onClick={(e) => { e.stopPropagation(); setSelectedIndex(null); }}
              >
                ×
              </button>
            </div>
          </div>
        )}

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

export default About;
