import { useEffect, useRef, useState } from "react";
import { TxIn } from "@/utils/transition";
import { FloatingAI } from "@/components/dom/FloatingAI";
import { CRTFrame } from "@/components/dom/CRTFrame";
import { GalektoNav } from "@/components/dom/GalektoNav";
import { ContactModal } from "@/components/dom/ContactModal";
import { PROFILE } from "@/data/resume";
import { ContactCSS } from "./ContactCSS";
import { Github, Linkedin, Mail, FileText, ArrowUpRight } from "lucide-react";
import { initFluidText, applyFluidTextMask } from "@/utils/fluidMask";

// Helper hook for magnetic buttons
function useMagneticButton<T extends HTMLElement = HTMLAnchorElement>() {
  const ref = useRef<T>(null);
  
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Magnetic pull strength
      el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    };
    
    const handleMouseLeave = () => {
      el.style.transform = `translate(0px, 0px)`;
    };
    
    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);
  
  return ref;
}

const ContactPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const prevMouseRef = useRef<{ x: number, y: number } | null>(null);
  const ringPosRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const heroTitleRef = useRef<HTMLHeadingElement>(null);

  // Magnetic refs
  const emailRef = useMagneticButton<HTMLButtonElement>();
  const githubRef = useMagneticButton();
  const linkedinRef = useMagneticButton();
  const resumeRef = useMagneticButton();

  useEffect(() => {
    TxIn();
    document.body.style.overflow = "auto";
    
    // Add page-specific class for custom navbar colors
    document.body.classList.add("page-contact");
    
    // Initialize WebGL Fluid Sim with Image
    if ((window as any).FluidSim && (window as any).FluidSim.init) {
      (window as any).BgConfig = {
        GRAY_R: 200, GRAY_G: 200, GRAY_B: 200,
        EDGE_LOW: 0.1, EDGE_HIGH: 0.15,
      };
      if ((window as any).FluidSimConfig) {
        (window as any).FluidSimConfig.SPLAT_RADIUS = 0.10; // Smaller, subtler splats
        (window as any).FluidSimConfig.DENSITY_DISSIPATION = 0.99; // Splats fade faster
      }
      (window as any).FluidSim.setBgImage('/contact-bg.png');
      (window as any).FluidSim.init();
    }

    return () => {
      document.body.classList.remove("page-contact");
      document.body.style.backgroundColor = ""; // Reset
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

      if (heroTitleRef.current) applyFluidTextMask(heroTitleRef.current);
    };
    loop();

    const handleMouseMove = (e: MouseEvent) => {
      // Update cursor dot
      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = e.clientX + 'px';
        cursorDotRef.current.style.top = e.clientY + 'px';
      }

      if ((window as any).FluidSim) {
        if (!prevMouseRef.current) {
          prevMouseRef.current = { x: e.clientX, y: e.clientY };
          return;
        }

        const dx = ((e.clientX - prevMouseRef.current.x) / window.innerWidth) * 0.6;
        const dy = ((e.clientY - prevMouseRef.current.y) / window.innerHeight) * 0.6;
        
        // Subtler colors that don't overpower the cartoonish aesthetic
        const pctX = e.clientX / window.innerWidth;
        const pctY = e.clientY / window.innerHeight;
        // Blend from soft cyan to soft violet to soft amber
        const r = 0.3 + (pctX * 0.3) + (pctY * 0.3);
        const g = 0.5 - (pctX * 0.2);
        const b = 0.7 - (pctY * 0.2);
        
        const color = { r, g, b };
        
        (window as any).FluidSim.splat(
          e.clientX, e.clientY, dx, dy, color
        );
      }
      prevMouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <style>{ContactCSS}</style>
      <title>Contact — Shivam Kharat</title>

      <div ref={cursorDotRef} className="cursor-dot pointer-events-none z-[9999]" />
      <div ref={cursorRingRef} className="cursor-ring pointer-events-none z-[9998]" />
      
      <canvas id="fluidCanvas" className="fixed inset-0 w-full h-full pointer-events-none z-[1]" />

      <CRTFrame />
      <GalektoNav />
      <FloatingAI />

      <main className="contact-wrap">
        <header className="page-header">
          <h2 className="page-header-title">CONTACT</h2>
        </header>

        <h1 className="contact-hero-title fluid-text" ref={heroTitleRef}>
          <span className="contact-hero-word glow-hover">LET'S</span>
          <span className="contact-hero-word glow-hover">BUILD</span>
          <span className="contact-hero-word glow-hover">SOMETHING</span>
          <span className="contact-hero-word glow-hover">INCREDIBLE.</span>
        </h1>

        <div className="contact-grid">
          {/* Left Column: Direct Email */}
          <div className="contact-info-block">
            <div className="status-badge">
              <div className="status-dot" />
              Open to New Opportunities
            </div>
            
            <a href={`mailto:${PROFILE.email}`} className="direct-email group">
              {PROFILE.email}
            </a>
            
            <p className="text-white font-['Space_Grotesk'] font-bold text-sm tracking-widest uppercase mt-4 max-w-sm leading-relaxed bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10">
              Based in {PROFILE.location}. Always excited to discuss new projects, creative ideas, or opportunities to be part of your vision.
            </p>
          </div>

          {/* Right Column: Magnetic Social Links */}
          <div className="socials-block">
            <a ref={githubRef} href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="magnetic-button">
              <div className="magnetic-button-content">
                <Github className="magnetic-icon" />
                <span>GitHub Profile</span>
              </div>
              <ArrowUpRight className="magnetic-arrow" />
            </a>

            <a ref={linkedinRef} href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="magnetic-button">
              <div className="magnetic-button-content">
                <Linkedin className="magnetic-icon" />
                <span>LinkedIn Network</span>
              </div>
              <ArrowUpRight className="magnetic-arrow" />
            </a>

            <button ref={emailRef} onClick={() => setIsModalOpen(true)} className="magnetic-button text-left w-full">
              <div className="magnetic-button-content">
                <Mail className="magnetic-icon" />
                <span>Direct Message</span>
              </div>
              <ArrowUpRight className="magnetic-arrow" />
            </button>

            <a ref={resumeRef} href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="magnetic-button" style={{ marginTop: '20px', borderColor: 'rgba(0, 245, 255, 0.2)' }}>
              <div className="magnetic-button-content">
                <FileText className="magnetic-icon" style={{ color: '#00f5ff' }} />
                <span style={{ color: '#00f5ff' }}>View CV</span>
              </div>
              <ArrowUpRight className="magnetic-arrow" style={{ color: '#00f5ff' }} />
            </a>
          </div>
        </div>

        {/* Footer */}
        <footer className="w-full flex flex-col md:flex-row gap-4 justify-between items-center py-6 px-8 mt-20 border-t border-white/20 font-['Space_Grotesk'] text-xs text-white font-bold uppercase tracking-[0.2em] bg-black/50 backdrop-blur-md">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <a href="/cv.pdf" download="Shivam_Kharat_CV.pdf" className="hover:text-[#00f5ff] transition-colors">Download CV</a>
          <span>SYSTEM OFFLINE / READY FOR BOOT</span>
        </footer>
      </main>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default ContactPage;
