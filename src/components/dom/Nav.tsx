import { useEffect, useState } from "react";
import { PROFILE } from "@/data/resume";
import { useStore } from "@/store/useStore";
import { Sparkles } from "lucide-react";
import { TxOut } from "@/utils/transition";
import { CustomCursor } from "./CustomCursor";

export const Nav = () => {
  const [activeSection, setActiveSection] = useState("genesis");
  const { viewMode } = useStore();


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
      <CustomCursor />

      {/* Top Navbar - adjusted spacing to clear TV CRT bezel */}
      <nav className="fixed top-[3vh] md:top-[5vh] left-0 w-full px-6 md:px-[5vw] py-4 md:py-6 flex items-center justify-between gap-3 z-[9000] text-white pointer-events-none">
        
        {/* Left: Handle */}
        <div className="flex items-center gap-2 md:gap-4 pointer-events-auto min-w-0">
          <div 
            className="w-2 h-2 rounded-full" 
            style={{ 
              background: activeColor, 
              boxShadow: isGenesis ? "none" : "0 0 10px #ff0000", 
              animation: "plasma-pulse 2s infinite" 
            }} 
          />
          <span className="font-mono font-bold text-[11px] md:text-sm uppercase tracking-widest hidden min-[420px]:inline" style={{ color: activeColor, textShadow: `0 0 12px ${activeColor}` }}>
            {PROFILE.handle || PROFILE.name}
          </span>
        </div>

        {/* Right: Open to work + 9-dot menu */}
        <div className="flex items-center gap-4 md:gap-6 font-mono font-bold text-[11px] md:text-xs uppercase tracking-wider md:tracking-widest pointer-events-auto whitespace-nowrap">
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
