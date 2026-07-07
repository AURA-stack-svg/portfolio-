import { useEffect, useState } from "react";
import { PROFILE } from "@/data/resume";
import { useStore } from "@/store/useStore";
import { Sparkles } from "lucide-react";
import { TxOut } from "@/utils/transition";

export const Nav = () => {
  const [activeSection, setActiveSection] = useState("genesis");
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const { viewMode } = useStore();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );
    
    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });
    
    return () => observer.disconnect();
  }, []);

  const isGenesis = activeSection === "genesis";
  const activeColor = "#ff0000";
  const inactiveColor = "rgba(255, 0, 0, 0.45)";
  
  return (
    <>
      {/* Original Custom Cursor */}
      <div className="cursor" id="cursor" aria-hidden="true">
        <div className="cursor-ring" id="cursorRing" style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px`, borderColor: "#ff0000" }} />
        <div className="cursor-dot" id="cursorDot" style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px`, background: "#ff0000", boxShadow: "0 0 10px #ff0000, 0 0 20px rgba(255,0,0,0.3)" }} />
      </div>

      {/* Top Navbar - adjusted spacing to clear TV CRT bezel */}
      <nav className="fixed top-[5vh] left-0 w-full px-[5vw] py-6 flex items-center justify-between z-[9000] text-white pointer-events-none">
        
        {/* Left: Handle */}
        <div className="flex items-center gap-4 pointer-events-auto">
          <div 
            className="w-2 h-2 rounded-full" 
            style={{ 
              background: activeColor, 
              boxShadow: isGenesis ? "none" : "0 0 10px #ff0000", 
              animation: "plasma-pulse 2s infinite" 
            }} 
          />
          <span className="font-mono font-bold text-sm uppercase tracking-widest" style={{ color: activeColor, textShadow: `0 0 12px ${activeColor}` }}>
            {PROFILE.handle || PROFILE.name}
          </span>
        </div>

        {/* Right: Open to work + 9-dot menu */}
        <div className="flex items-center gap-6 font-mono font-bold text-xs uppercase tracking-widest pointer-events-auto">
          <div className="hidden md:flex items-center gap-3">
            <span style={{ color: "#ff4444", fontWeight: "bold", textShadow: "0 0 10px rgba(255, 0, 0, 0.8)" }}>Status:</span>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <div 
                className="w-1.5 h-1.5 rounded-full"
                style={{ 
                  background: activeColor, 
                  boxShadow: isGenesis ? "none" : "0 0 8px #ff0000", 
                  animation: "plasma-pulse 2s infinite" 
                }} 
              />
              <span style={{ color: activeColor, textShadow: `0 0 12px ${activeColor}` }}>Open to Work</span>
            </div>
          </div>

          <a 
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              TxOut("/about", "ABOUT ME", "#ff003c");
            }}
            className="hover:text-[#ff0000] transition-all duration-300 hover:scale-110"
            style={{ color: "#ff4444", textShadow: "0 0 10px rgba(255, 0, 0, 0.8)", fontWeight: "bold" }}
          >
            About Me
          </a>
          <a 
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              TxOut("/projects", "PROJECTS", "#ff003c");
            }}
            className="hover:text-[#ff0000] transition-all duration-300 hover:scale-110"
            style={{ color: "#ff4444", textShadow: "0 0 10px rgba(255, 0, 0, 0.8)", fontWeight: "bold" }}
          >
            Projects
          </a>
          <a 
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              TxOut("/contact", "CONTACT ME", "#ff003c");
            }}
            className="hover:text-[#ff0000] transition-all duration-300 hover:scale-110"
            style={{ color: "#ff4444", textShadow: "0 0 10px rgba(255, 0, 0, 0.8)", fontWeight: "bold" }}
          >
            Contact
          </a>
        </div>

      </nav>
    </>
  );
};
