import { useEffect, useState } from "react";
import { TxOut } from "@/utils/transition";
import { GalektoNavCSS } from "./NavCSS";
import { PROFILE } from "@/data/resume";

const SVGS = [
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12,2 22,12 12,22 2,12"/></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="8" y1="2" x2="8" y2="22"/><line x1="16" y1="2" x2="16" y2="22"/><line x1="2" y1="8" x2="22" y2="8"/><line x1="2" y1="16" x2="22" y2="16"/></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="1"/><rect x="7" y="7" width="10" height="10" rx="1"/></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 22h20L12 2z"/></svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/></svg>,
];

export const GalektoNav = () => {
  const pathname = typeof window !== "undefined" ? window.location.pathname : "/";
  const isAbout = pathname === "/about";
  const isProjects = pathname === "/projects";
  const isContact = pathname === "/contact";
  const [isScrolled, setIsScrolled] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Dynamic icon states
  const [iconIndices, setIconIndices] = useState([0, 1, 2]);
  const [isAnimating, setIsAnimating] = useState([false, false, false]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const scrollTarget = document.querySelector(".projects-wrap") || window;

    const handleScroll = () => {
      const sy = "scrollY" in scrollTarget 
        ? scrollTarget.scrollY 
        : (scrollTarget as HTMLElement).scrollTop;
      setIsScrolled(sy > 50);
    };

    scrollTarget.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => scrollTarget.removeEventListener("scroll", handleScroll);
  }, []);

  // Cycle through nav icons randomly every 4 seconds, one by one
  useEffect(() => {
    const interval = setInterval(() => {
      [0, 1, 2].forEach((i) => {
        // Stagger the start of each icon's animation
        setTimeout(() => {
          setIsAnimating((prev) => {
            const next = [...prev];
            next[i] = true; // animate out
            return next;
          });
          
          // Wait for fade out, then swap SVG and fade in
          setTimeout(() => {
            setIconIndices((prevIndices) => {
              const newIndices = [...prevIndices];
              let r = Math.floor(Math.random() * SVGS.length);
              while (newIndices.includes(r)) {
                r = Math.floor(Math.random() * SVGS.length);
              }
              newIndices[i] = r;
              return newIndices;
            });
            
            // Trigger fade in
            setTimeout(() => {
              setIsAnimating((prev) => {
                const next = [...prev];
                next[i] = false;
                return next;
              });
            }, 50);
          }, 150); 
        }, i * 200); // 200ms delay between each icon
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleNav = (href: string, label: string, color: string) => {
    setIsMenuOpen(false);
    if (pathname === href) return;
    TxOut(href, label, color);
  };

  return (
    <>
      <style>{GalektoNavCSS}</style>

      {/* Custom Cursor */}
      <div className="cursor" id="cursor" aria-hidden="true">
        <div className="cursor-ring" id="cursorRing" style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px`, borderColor: "#ff0000" }} />
        <div className="cursor-dot" id="cursorDot" style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px`, background: "#ff0000", boxShadow: "0 0 10px #ff0000, 0 0 20px rgba(255,0,0,0.3)" }} />
      </div>

      <nav className={`site-nav ${isScrolled ? "is-scrolled" : ""}`} aria-label="Site navigation">
        <div className="nav-left">
          <a href="/" className="nav-left-text" onClick={(e) => { e.preventDefault(); handleNav("/", "HOME", "#1c1c22"); }}>
            HOME
          </a>
        </div>

        <div className="nav-icons" id="navIcons">
          {iconIndices.map((idx, i) => (
            <span key={i} className={`nav-icon ${isAnimating[i] ? "is-out" : "is-in"}`}>
              {SVGS[idx]}
            </span>
          ))}
        </div>

        <div className="nav-links">
          <a href="/about" className={`nav-link ${isAbout ? "is-active" : ""}`} onClick={(e) => { e.preventDefault(); handleNav("/about", "ABOUT ME", "#ef4444"); }}>About Me</a>
          <a href="/projects" className={`nav-link ${isProjects ? "is-active" : ""}`} onClick={(e) => { e.preventDefault(); handleNav("/projects", "PROJECTS", "#ef4444"); }}>Projects</a>
          <a href="/contact" className={`nav-link ${isContact ? "is-active" : ""}`} onClick={(e) => { e.preventDefault(); handleNav("/contact", "CONTACT", "#1c1c22"); }}>Contact</a>
        </div>

        <button className="nav-burger" aria-label="Open menu" onClick={() => setIsMenuOpen(true)}>
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mob-menu ${isMenuOpen ? "is-open" : ""}`} aria-hidden={!isMenuOpen} role="dialog" aria-modal="true" aria-label="Navigation menu">
        <button className="mob-menu-close" aria-label="Close menu" onClick={() => setIsMenuOpen(false)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <nav className="mob-menu-links">
          <a href="/" className="mob-menu-link" onClick={(e) => { e.preventDefault(); handleNav("/", "HOME", "#1c1c22"); }}>HOME</a>
          <a href="/about" className={`mob-menu-link ${isAbout ? "is-active" : ""}`} onClick={(e) => { e.preventDefault(); handleNav("/about", "ABOUT ME", "#ef4444"); }}>ABOUT ME</a>
          <a href="/projects" className={`mob-menu-link ${isProjects ? "is-active" : ""}`} onClick={(e) => { e.preventDefault(); handleNav("/projects", "PROJECTS", "#ef4444"); }}>PROJECTS</a>
          <a href="/contact" className={`mob-menu-link ${isContact ? "is-active" : ""}`} onClick={(e) => { e.preventDefault(); handleNav("/contact", "CONTACT", "#1c1c22"); }}>CONTACT</a>
        </nav>
        <div className="mob-menu-social">
          <a href={PROFILE.linkedin} className="mob-menu-social-link" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={PROFILE.github} className="mob-menu-social-link" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </>
  );
};
